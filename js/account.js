/* Accounts: sign in with GitHub, Google or a link sent by email (Supabase Auth).
   Signed in, your starred drinks, your notes and My bar are kept in your account
   (tables in supabase/schema.sql). Signed out, everything else works as before.

   The URL and publishable key below are meant to be public: what keeps each person's
   data private is row level security in the database, not this key. */
window.Account = (() => {
  "use strict";
  const SUPABASE_URL = "https://xtyylhqigafofkrmhznm.supabase.co";
  const SUPABASE_KEY = "sb_publishable_l47PZlEkqvDhrIUoC--jlQ_bq49_Cgy";
  const RETURN_KEY = "cl.auth.return";   // the page you were on before leaving to sign in
  /* Email links: Supabase's built-in sender only mails your own team, about 2 an hour, so the live site
     offers GitHub and Google only. Once an email service is set up in Supabase (Authentication → Emails →
     SMTP Settings), change this to true. On your own computer it stays on for testing. */
  const EMAIL_SIGNIN = false || ["localhost", "127.0.0.1"].includes(location.hostname);

  const lib = window.supabase;
  // PKCE: the sign-in comes back as ?code=… in the query string, leaving the #/ routes alone.
  const client = lib && lib.createClient && !window.CL_ADMIN
    ? lib.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true } })
    : null;

  let user = null;
  let loading = !!client;
  let stars = new Set();
  let notes = new Map();
  let lastError = "";
  const listeners = new Set();
  const emit = () => listeners.forEach((f) => { try { f(); } catch (e) { console.error(e); } });
  const fail = (what, error) => { lastError = `${what}: ${error.message || error}`; console.warn(lastError); return lastError; };

  async function loadMine() {
    const [s, n] = await Promise.all([
      client.from("stars").select("recipe_id"),
      client.from("notes").select("recipe_id, body"),
    ]);
    if (s.error) fail("Couldn't load your stars", s.error); else stars = new Set(s.data.map((x) => x.recipe_id));
    if (n.error) fail("Couldn't load your notes", n.error); else notes = new Map(n.data.map((x) => [x.recipe_id, x.body]));
  }

  async function setUser(next) {
    const changed = (next && next.id) !== (user && user.id);
    user = next;
    if (!changed) { if (loading) { loading = false; emit(); } return; }
    stars = new Set(); notes = new Map();
    if (user) { loading = true; emit(); await loadMine(); }
    loading = false;
    emit();
  }

  /* Coming back from a sign-in: drop ?code=… from the address and return to the page you were on. */
  function finishReturn() {
    const q = new URLSearchParams(location.search);
    if (!q.has("code") && !q.has("error") && !q.has("error_description")) return;
    if (q.get("error_description") || q.get("error")) lastError = `Sign-in didn't finish: ${q.get("error_description") || q.get("error")}`;
    const back = sessionStorage.getItem(RETURN_KEY) || location.hash || "#/";
    sessionStorage.removeItem(RETURN_KEY);
    history.replaceState(null, "", location.pathname + back);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  }

  const ready = (async () => {
    if (!client) return;
    try {
      const { data, error } = await client.auth.getSession();   // also completes a sign-in that just came back
      if (error) fail("Sign-in didn't finish", error);
      finishReturn();
      await setUser(data && data.session ? data.session.user : null);
    } catch (e) { fail("Couldn't reach the account service", e); loading = false; emit(); }
    // Supabase warns against awaiting its calls inside this callback, so defer the work.
    client.auth.onAuthStateChange((_event, session) => setTimeout(() => setUser(session ? session.user : null)));
  })();

  /* Which sign-in methods are switched on in Supabase, so the dialog never offers one that isn't. */
  let providers = { email: EMAIL_SIGNIN, github: false, google: false };
  const providersReady = client
    ? fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_KEY } })
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => { if (j && j.external) providers = { email: EMAIL_SIGNIN && !!j.external.email, github: !!j.external.github, google: !!j.external.google }; })
        .catch(() => {})
    : Promise.resolve();

  const returnTo = () => location.origin + location.pathname;
  const remember = () => sessionStorage.setItem(RETURN_KEY, location.hash || "#/");

  return {
    available: !!client,
    ready,
    providersReady,
    providers: () => providers,
    onChange: (f) => listeners.add(f),
    user: () => user,
    loading: () => loading,
    takeError: () => { const e = lastError; lastError = ""; return e; },
    name: () => {
      if (!user) return "";
      const m = user.user_metadata || {};
      return m.full_name || m.name || m.user_name || user.email || "Your account";
    },
    email: () => (user && user.email) || "",

    async signInWith(provider) {
      remember();
      const { error } = await client.auth.signInWithOAuth({ provider, options: { redirectTo: returnTo() } });
      if (error) return fail("Couldn't start sign-in", error);
    },
    async emailLink(email) {
      remember();
      const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: returnTo() } });
      if (error) return fail("Couldn't send the email", error);
    },
    async signOut() {
      const { error } = await client.auth.signOut();
      if (error) return fail("Couldn't sign out", error);
      await setUser(null);
    },

    isStarred: (id) => stars.has(id),
    starred: () => [...stars],
    async toggleStar(id) {
      if (!user) return "Sign in first";
      const on = !stars.has(id);
      on ? stars.add(id) : stars.delete(id);
      emit();
      const q = on
        ? client.from("stars").upsert({ user_id: user.id, recipe_id: id }, { onConflict: "user_id,recipe_id", ignoreDuplicates: true })
        : client.from("stars").delete().eq("user_id", user.id).eq("recipe_id", id);
      const { error } = await q;
      if (error) { on ? stars.delete(id) : stars.add(id); emit(); return fail("Couldn't save your star", error); }
    },

    note: (id) => notes.get(id) || "",
    async saveNote(id, text) {
      if (!user) return "Sign in first";
      const body = String(text).slice(0, 5000);
      const q = body.trim()
        ? client.from("notes").upsert({ user_id: user.id, recipe_id: id, body, updated_at: new Date().toISOString() }, { onConflict: "user_id,recipe_id" })
        : client.from("notes").delete().eq("user_id", user.id).eq("recipe_id", id);
      const { error } = await q;
      if (error) return fail("Couldn't save your note", error);
      body.trim() ? notes.set(id, body) : notes.delete(id);
    },

    /* My bar: null when there is nothing saved yet (or no one is signed in). */
    async loadBar() {
      if (!user) return null;
      const { data, error } = await client.from("bars").select("bottle_ids, custom").eq("user_id", user.id).maybeSingle();
      if (error) { fail("Couldn't load your bar", error); return null; }
      return data ? { ids: data.bottle_ids || [], custom: data.custom || [] } : { ids: [], custom: [], empty: true };
    },
    async saveBar(ids, custom) {
      if (!user) return;
      const { error } = await client.from("bars").upsert({ user_id: user.id, bottle_ids: ids, custom, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
      if (error) return fail("Couldn't save your bar", error);
    },
  };
})();

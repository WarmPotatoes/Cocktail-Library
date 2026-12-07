/* Cocktail Library: recipe browser.
   Plain script; depends on js/data.js (SPIRITS, STYLES, METHODS, GLASSES, UNITS, SAMPLE_RECIPES). */
(() => {
  "use strict";

  const STORE_KEY = "cl.recipes.v1";
  const UNIT_KEY = "cl.unit";
  const AUTH_KEY = "cl.admin";
  /* admin/index.html (yoursite/admin) sets window.CL_ADMIN: same site, plus adding, editing and publishing recipes. */
  const ADMIN = !!window.CL_ADMIN;
  const signedIn = () => sessionStorage.getItem(AUTH_KEY) === "1";
  const LIVE_PAGE = ADMIN ? "../index.html" : "index.html";
  const FILE_RECIPES = typeof PUBLISHED_RECIPES !== "undefined" ? PUBLISHED_RECIPES : [];
  /* Publishing writes js/published.js in this GitHub repo; GitHub Pages then rebuilds the live site. */
  const REPO = { owner: "WarmPotatoes", name: "Cocktail-Library", branch: "main", path: "js/published.js" };
  const TOKEN_KEY = "cl.gh.token";
  const LIVE_CACHE_KEY = "cl.live.v1";
  const LIVE_CACHE_MS = 15 * 60 * 1000;
  const main = document.getElementById("main");
  const searchInput = document.getElementById("search");

  /* ---------- state ---------- */
  const state = {
    query: "",
    spirits: new Set(),
    sources: new Set(),
    styles: new Set(),
    methods: new Set(),
    ingredients: new Set(),
    easy: false,
    sort: "az",
    unit: localStorage.getItem(UNIT_KEY) === "ml" ? "ml" : "oz",
    listScroll: 0,
    barScroll: 0,
    filtersOpen: false,
  };

  // Older saves: "agave" became Tequila / Mezcal, "long" became Bubbly.
  const tidy = (r, published) => ({
    ...r,
    spirit: r.spirit === "agave" ? "tequila" : r.spirit,
    styles: (r.styles || []).map((x) => (x === "long" ? "bubbly" : x)),
    flavors: r.flavors || [],
    published,
  });
  /* live: what's on the site. Right after a publish, GitHub needs a minute to rebuild,
     so this browser shows the copy it just wrote until the site catches up. */
  const loadLive = () => {
    try {
      const c = JSON.parse(localStorage.getItem(LIVE_CACHE_KEY));
      if (c && Date.now() - c.at < LIVE_CACHE_MS) return c.list;
    } catch { /* ignore */ }
    return FILE_RECIPES;
  };
  let live = loadLive().map((r) => tidy(r, true));
  /* drafts: admin-only, kept in this browser until published. */
  let drafts = (() => {
    let list;
    try { list = JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch { list = []; }
    return list.filter((r) => !live.some((l) => l.id === r.id)).map((r) => tidy(r, false));
  })();
  const saveDrafts = () => localStorage.setItem(STORE_KEY, JSON.stringify(drafts));
  const visibleMine = () => (ADMIN ? [...drafts, ...live] : live);
  /* Book collections ship as their own read-only files, like the sample classics. */
  const BOOK_RECIPES = (typeof DEATH_AND_CO_RECIPES !== "undefined" ? DEATH_AND_CO_RECIPES : []).map((r) => ({ ...r, sample: true }));
  const allRecipes = () => [...visibleMine(), ...SAMPLE_RECIPES, ...BOOK_RECIPES];
  /* Riffs: drinks built off another drink. Hidden from the main list (still found by search),
     listed on the parent's page. House riffs come from RIFF_OF in data.js; book riffs carry riffOf. */
  let idCache = { live: null, drafts: null, ids: null };
  const recipeIds = () => {
    if (idCache.live !== live || idCache.drafts !== drafts) idCache = { live, drafts, ids: new Set(allRecipes().map((r) => r.id)) };
    return idCache.ids;
  };
  const riffParent = (r) => {
    const p = r.riffOf || (typeof RIFF_OF !== "undefined" ? RIFF_OF[r.id] : null);
    return p && p !== r.id && recipeIds().has(p) ? p : null;
  };
  const isRiff = (r) => !!riffParent(r);
  const sourceOf = (r) => (r.source === "Death & Co" ? "deathandco" : r.sample ? "classic" : "house");
  /* Recipes opened from My bar carry ?from=bar, so their back link returns to My bar. */
  const fromBar = () => /[?&]from=bar\b/.test(location.hash);
  const recipeHref = (id, bar = fromBar()) => `#/recipe/${encodeURIComponent(id)}${bar ? "?from=bar" : ""}`;
  const prepHref = (prepId) => {
    const r = currentRoute();
    return `#/prep/${prepId}${r.view === "detail" && fromBar() ? `?recipe=${encodeURIComponent(r.id)}` : ""}`;
  };
  const liveUrl = (id) => `${LIVE_PAGE}#/recipe/${encodeURIComponent(id)}`;
  const findRecipe = (id) => allRecipes().find((r) => r.id === id);

  /* Accounts live in js/account.js. The admin page doesn't load it, so there acct is null. */
  const acct = window.Account && window.Account.available ? window.Account : null;
  const signedInUser = () => (acct ? acct.user() : null);
  const starIcon = `<svg class="icon" aria-hidden="true"><use href="#i-star"/></svg>`;
  /* The star on a recipe card. It sits beside the card's link, not inside it. */
  const starBtn = (r) => {
    if (!acct) return "";
    const on = acct.isStarred(r.id);
    return `<button type="button" class="star ${on ? "is-on" : ""}" data-star="${esc(r.id)}" data-star-name="${esc(r.name)}" aria-pressed="${on}" aria-label="${on ? "Unstar" : "Star"} ${esc(r.name)}" title="${on ? "Starred" : "Star this drink"}">${starIcon}</button>`;
  };

  const label = (list, id) => (list.find((x) => x.id === id) || {}).label || id;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s).trim().toLowerCase();

  /* ---------- measures ---------- */
  const FRACTIONS = { 0: "", 0.25: "¼", 0.5: "½", 0.75: "¾" };
  function formatMeasure(ing, unit = state.unit) {
    const a = Number(ing.amount);
    if (ing.unit === "ml") {
      if (unit === "oz") {
        const oz = Math.round((a / 30) * 4) / 4;
        const whole = Math.floor(oz);
        const frac = FRACTIONS[oz - whole];
        if (oz === 0) return "a splash";
        return `${whole ? whole : ""}${frac}${!whole && !frac ? "0" : ""} oz`;
      }
      return `${+a.toFixed(1)} ml`;
    }
    const plural = { dash: "dashes", barspoon: "barspoons", drop: "drops", pinch: "pinches", piece: "", leaves: "leaves" };
    if (ing.unit === "piece") return `${a}`;
    if (ing.unit === "top") return "to top";
    if (["rinse", "rim", "splash"].includes(ing.unit)) return `a ${ing.unit}`;
    if (ing.unit === "part") return `${+a.toFixed(2)} ${a === 1 ? "part" : "parts"}`;
    if (ing.unit === "tsp") { const w = Math.floor(a), f = FRACTIONS[Math.round((a - w) * 4) / 4]; return `${w ? w : ""}${f || ""}${!w && !f ? "0" : ""} tsp`; }
    const u = a === 1 ? (ing.unit === "leaves" ? "leaf" : ing.unit) : plural[ing.unit] || ing.unit;
    return `${+a.toFixed(2)} ${u}`;
  }

  /* ---------- glass illustrations (authored SVG) ---------- */
  const GLASS_SHAPES = {
    rocks: {
      clip: "M22 46 L26 103 Q26.5 108 31 108 L69 108 Q73.5 108 74 103 L78 46 Z",
      outline: "M22 46 L26 103 Q26.5 108 31 108 L69 108 Q73.5 108 74 103 L78 46",
      level: 66, extra: '<path d="M29 104.5 H71" class="g-base"/>',
    },
    coupe: {
      clip: "M14 34 Q15 70 50 72 Q85 70 86 34 Z",
      outline: "M14 34 Q15 70 50 72 Q85 70 86 34",
      level: 42, extra: '<path d="M50 72 V106 M32 108 H68" class="g-stroke"/>',
    },
    martini: {
      clip: "M12 28 L50 72 L88 28 Z",
      outline: "M12 28 L50 72 L88 28",
      level: 36, extra: '<path d="M50 72 V106 M32 108 H68" class="g-stroke"/>',
    },
    highball: {
      clip: "M30 14 L32 104 Q32.3 108 36 108 L64 108 Q67.7 108 68 104 L70 14 Z",
      outline: "M30 14 L32 104 Q32.3 108 36 108 L64 108 Q67.7 108 68 104 L70 14",
      level: 34, extra: '<path d="M35 104.5 H65" class="g-base"/>',
    },
    wine: {
      clip: "M28 18 Q23 56 35 67 Q42 74 50 74 Q58 74 65 67 Q77 56 72 18 Z",
      outline: "M28 18 Q23 56 35 67 Q42 74 50 74 Q58 74 65 67 Q77 56 72 18",
      level: 36, extra: '<path d="M50 74 V106 M33 108 H67" class="g-stroke"/>',
    },
  };
  /* Rim geometry per glass: left x, right x, rim y; shine = a highlight inside the left wall. */
  const RIMS = {
    rocks: { l: 22, r: 78, y: 46, shine: "M25.6 52 L26.9 72" },
    coupe: { l: 14, r: 86, y: 34, shine: "M21 44 Q24 58 34 64" },
    martini: { l: 12, r: 88, y: 28, shine: "M21 36 L36 53" },
    highball: { l: 30, r: 70, y: 14, shine: "M33.7 20 L34.3 42" },
    wine: { l: 28, r: 72, y: 18, shine: "M32 28 Q30 50 37 60" },
  };
  function garnishArt(kind, g, rim) {
    const lv = g.level;
    switch (kind) {
      case "orange-peel":
        return `<path d="M${rim.r - 12} ${rim.y + 3} q7 -13 17 -6 q3 3 1 8" class="gn-peel"/>`;
      case "lime-wheel":
        return `<g transform="translate(${rim.r - 2} ${rim.y - 3})"><circle r="11" class="gn-lime"/><circle r="8" class="gn-lime-flesh"/><path d="M0 -8 V8 M-8 0 H8 M-5.7 -5.7 L5.7 5.7 M5.7 -5.7 L-5.7 5.7" class="gn-lime-seg"/></g>`;
      case "orange-wheel":
        return `<g transform="translate(${rim.r - 3} ${rim.y + 1})"><circle r="11" class="gn-orange"/><circle r="8" class="gn-orange-flesh"/><path d="M0 -8 V8 M-8 0 H8 M-5.7 -5.7 L5.7 5.7 M5.7 -5.7 L-5.7 5.7" class="gn-lime-seg"/></g>`;
      case "cherry":
        return `<path d="M52 ${lv + 14} q3 -12 10 -16" class="gn-stem"/><circle cx="51" cy="${lv + 17}" r="5.5" class="gn-cherry"/>`;
      case "olive":
        return `<path d="M66 ${lv - 18} L42 ${lv + 22}" class="gn-pick"/><ellipse cx="49" cy="${lv + 11}" rx="6.5" ry="5" transform="rotate(-58 49 ${lv + 11})" class="gn-olive"/><circle cx="47.6" cy="${lv + 13.4}" r="1.8" class="gn-pimento"/>`;
      case "mint":
        return `<path d="M50 ${rim.y + 10} V${rim.y - 10}" class="gn-stem gn-stem--mint"/>
          <ellipse cx="44" cy="${rim.y - 6}" rx="7" ry="3.6" transform="rotate(-30 44 ${rim.y - 6})" class="gn-mint"/>
          <ellipse cx="56" cy="${rim.y - 9}" rx="7" ry="3.6" transform="rotate(32 56 ${rim.y - 9})" class="gn-mint"/>
          <ellipse cx="50" cy="${rim.y - 15}" rx="3.4" ry="6" class="gn-mint"/>`;
      case "salt":
        return `<path d="M${rim.l + 0.5} ${rim.y + 1.6} H${rim.r - 0.5}" class="gn-salt"/>`;
      default:
        return "";
    }
  }
  const TOPPERS = { foam: "g-foam", crema: "g-crema" };

  /* New recipes have no hand-picked art, so the drawing comes from the Garnish field.
     Only garnishes the classics already draw are recognised; anything else is left out. */
  const GARNISH_WORDS = [
    ["salt", /\bsalt/],
    ["olive", /\bolive/],
    ["cherry", /\bcherr/],
    ["mint", /\bmint\b/],
    ["lime-wheel", /\blime (wheel|wedge|slice|round|half)/],
    ["orange-wheel", /\borange (wheel|slice|wedge|round|half)/],
    ["orange-peel", /\borange (peel|twist|zest)|\bexpressed orange/],
  ];
  const garnishArtFor = (text) => {
    const t = norm(text || "");
    return GARNISH_WORDS.filter(([, re]) => re.test(t)).map(([id]) => id);
  };

  /* Ice: the drawing follows the recipe's Ice field, so a big cube reads as one big cube
     and fresh cubes read as several small ones. Rects are [x, y, w, h, rotation]. */
  const ICE = {
    rocks: {
      large: [[32, 62, 34, 32, -6]],
      cubes: [[29, 64, 15, 14, -10], [47, 61, 15, 14, 8], [33, 80, 15, 14, 6], [51, 79, 15, 14, -8], [41, 93, 15, 13, -3]],
      sphere: [50, 84, 17],
    },
    highball: {
      large: [[37, 38, 26, 64, 0]],
      cubes: [[35, 38, 14, 13, 8], [50, 45, 14, 13, -6], [36, 57, 14, 13, -4], [51, 67, 14, 13, 10], [37, 79, 14, 13, 6], [50, 90, 14, 13, -8]],
      sphere: [50, 70, 14],
    },
    wine: {
      large: [[38, 40, 24, 22, -6]],
      cubes: [[35, 39, 12, 11, -8], [50, 42, 12, 11, 10], [42, 53, 12, 11, 4]],
      sphere: [50, 54, 13],
    },
  };
  const DEFAULT_ICE = { rocks: "cubes", highball: "cubes", wine: "cubes" };
  function iceKind(r) {
    const t = norm(r.ice || "");
    if (!t) return DEFAULT_ICE[r.glass] || "none";
    if (/none|served up|\bup\b|no ice|neat/.test(t)) return "none";
    if (/crush|pebble|cracked|shaved/.test(t)) return "crushed";
    if (/sphere|ball/.test(t)) return "sphere";
    if (/large|big|block|king|single|spear|one (large )?cube/.test(t)) return "large";
    return "cubes";
  }
  function iceArt(r, g, rim) {
    const kind = iceKind(r);
    const set = ICE[r.glass] || {};
    const rect = ([x, y, w, h, rot], cls = "g-ice") =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.max(2, w * 0.13).toFixed(1)}" transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" class="${cls}"/>`;
    if (kind === "large" && set.large) {
      return set.large.map(([x, y, w, h, rot]) => rect([x, y, w, h, rot]) +
        `<path d="M${x + 4} ${y + 5} H${x + w * 0.45} M${x + 4} ${y + 5} V${y + Math.min(h * 0.4, 14)}" transform="rotate(${rot} ${x + w / 2} ${y + h / 2})" class="g-ice-hi"/>`).join("");
    }
    if (kind === "sphere" && set.sphere) {
      const [cx, cy, rr] = set.sphere;
      return `<circle cx="${cx}" cy="${cy}" r="${rr}" class="g-ice"/><path d="M${cx - rr * 0.55} ${cy - rr * 0.25} Q${cx - rr * 0.5} ${cy - rr * 0.6} ${cx - rr * 0.15} ${cy - rr * 0.65}" class="g-ice-hi"/>`;
    }
    if (kind === "cubes" && set.cubes) return set.cubes.map((c) => rect(c)).join("");
    if (kind === "crushed" && set.cubes) {
      // Packed pebbles from the surface to the base, deterministic so cards don't flicker.
      let seed = 7, out = "";
      const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      for (let y = g.level - 3; y < 108; y += 6.5) {
        for (let x = rim.l + 2 + rnd() * 4; x < rim.r - 2; x += 7 + rnd() * 2) {
          const w = 4.5 + rnd() * 2.5;
          out += `<rect x="${x.toFixed(1)}" y="${(y + rnd() * 2).toFixed(1)}" width="${w.toFixed(1)}" height="${(w * 0.8).toFixed(1)}" rx="1.2" transform="rotate(${Math.round(rnd() * 60 - 30)} ${x.toFixed(1)} ${y.toFixed(1)})" class="g-ice g-ice--crushed"/>`;
        }
      }
      return out;
    }
    return "";
  }

  let glassUid = 0;
  function glassSVG(recipe, { title = true } = {}) {
    const g = GLASS_SHAPES[recipe.glass] || GLASS_SHAPES.rocks;
    const rim = RIMS[recipe.glass] || RIMS.rocks;
    const art = recipe.art || garnishArtFor(recipe.garnish);
    const id = `gc${++glassUid}`;
    const bubbly = (recipe.styles || []).includes("bubbly");
    const bubbles = bubbly
      ? [[44, 92, 1.6], [56, 80, 1.3], [48, 70, 1.1], [58, 98, 1.2], [40, 78, 1], [62, 66, 1.1], [52, 58, 0.9], [46, 104, 1.3], [60, 88, 0.9]]
          .filter(([, cy]) => cy > g.level + 3)
          .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" class="g-bubble"/>`).join("")
      : "";
    const topper = art.find((a) => TOPPERS[a]);
    const topLayer = topper
      ? `<rect x="0" y="${g.level}" width="100" height="7" class="${TOPPERS[topper]}"/>${topper === "crema" ? `<ellipse cx="44" cy="${g.level + 2.5}" rx="2.4" ry="1.4" class="g-bean"/><ellipse cx="50" cy="${g.level + 3.4}" rx="2.4" ry="1.4" class="g-bean"/><ellipse cx="56" cy="${g.level + 2.5}" rx="2.4" ry="1.4" class="g-bean"/>` : ""}`
      : `<rect x="0" y="${g.level}" width="100" height="2.2" class="g-surface"/>`;
    const inside = art.filter((a) => a === "cherry").map((a) => garnishArt(a, g, rim)).join("");
    const outside = art.filter((a) => !TOPPERS[a] && a !== "cherry").map((a) => garnishArt(a, g, rim)).join("");
    return `<svg class="glass" viewBox="0 0 100 120" ${title ? `role="img" aria-label="${esc(label(GLASSES, recipe.glass))} glass"` : 'aria-hidden="true"'} style="--drink:${esc(recipe.color)}">
      <defs><clipPath id="${id}"><path d="${g.clip}"/></clipPath></defs>
      <path d="${g.clip}" class="g-body"/>
      <g clip-path="url(#${id})">
        <rect x="0" y="${g.level}" width="100" height="90" class="g-liquid"/>
        ${iceArt(recipe, g, rim)}${bubbles}${inside}
        ${topLayer}
      </g>
      <path d="${rim.shine}" class="g-shine"/>
      <path d="${g.outline}" class="g-stroke"/>
      ${g.extra}
      ${outside}
    </svg>`;
  }

  /* ---------- filtering ---------- */
  const ingredientIndex = () => {
    const set = new Map();
    allRecipes().forEach((r) => r.ingredients.forEach((ing) => {
      const k = norm(ing.name);
      if (!set.has(k)) set.set(k, ing.name);
    }));
    return [...set.values()].sort((a, b) => a.localeCompare(b));
  };

  /* A typed word can be plain text (name, ingredient, garnish, spirit, style, method)
     or a flavour word: "sour" finds the Sour style and every Tart drink, "spicy" finds Spiced. */
  const flavorsFor = (w) => FLAVORS.filter((f) => f.words.some((x) => x === w || (w.length >= 4 && x.startsWith(w)))).map((f) => f.id);
  const haystack = (r) => [
    r.name, r.garnish, label(SPIRITS, r.spirit), label(METHODS, r.method),
    ...r.ingredients.map((x) => x.name), ...(r.styles || []).map((x) => label(STYLES, x)), ...(r.flavors || []).map((x) => label(FLAVORS, x)),
  ].join(" ").toLowerCase();
  /* Returns 0 (no match), 1 (loose) or 2 (strong).
     For flavour words, strong = the drink is tagged with that flavour or the word appears whole.
     Loose = the word only appears inside a longer word, e.g. "bitter" inside "Angostura bitters".
     Loose matches still show, but below the strong ones, since a dash of bitters
     doesn't make a drink bitter. */
  function queryTier(r, q) {
    const hay = haystack(r);
    let tier = 2;
    for (const w of q.split(/\s+/)) {
      const fl = flavorsFor(w);
      let t;
      if (!fl.length) t = hay.includes(w) ? 2 : 0;
      else {
        const whole = new RegExp(`(^|[^a-z])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^a-z])`);
        t = whole.test(hay) || fl.some((f) => (r.flavors || []).includes(f)) ? 2 : hay.includes(w) ? 1 : 0;
      }
      if (!t) return 0;
      tier = Math.min(tier, t);
    }
    return tier;
  }

  function clearFilters() {
    state.spirits.clear(); state.sources.clear(); state.styles.clear(); state.methods.clear(); state.ingredients.clear(); state.easy = false;
  }
  function matches(r, skip) {
    const q = norm(state.query);
    if (q && !queryTier(r, q)) return false;
    if (!q && isRiff(r)) return false;
    if (skip !== "easy" && state.easy && !isEasy(r)) return false;
    if (skip !== "spirits" && state.spirits.size && !state.spirits.has(r.spirit)) return false;
    if (skip !== "sources" && state.sources.size && !state.sources.has(sourceOf(r))) return false;
    if (skip !== "styles" && state.styles.size && !(r.styles || []).some((s) => state.styles.has(s))) return false;
    if (skip !== "methods" && state.methods.size && !state.methods.has(r.method)) return false;
    if (state.ingredients.size) {
      const names = r.ingredients.map((x) => norm(x.name));
      for (const want of state.ingredients) if (!names.some((n) => n.includes(want))) return false;
    }
    return true;
  }
  const filtered = () => {
    const q = norm(state.query);
    const tier = (r) => (q ? queryTier(r, q) : 2);
    const list = allRecipes().filter((r) => matches(r));
    const order = state.sort === "az"
      ? (a, b) => a.name.localeCompare(b.name)
      : (a, b) => (b.created || 0) - (a.created || 0) || a.name.localeCompare(b.name);
    list.sort((a, b) => tier(b) - tier(a) || order(a, b));
    return list;
  };
  const isLoose = (r) => { const q = norm(state.query); return !!q && queryTier(r, q) === 1; };
  const facetCount = (facet, test) => allRecipes().filter((r) => matches(r, facet) && test(r)).length;
  const activeFilterCount = () => state.spirits.size + state.sources.size + state.styles.size + state.methods.size + state.ingredients.size + (state.easy ? 1 : 0);
  const anyFilter = () => state.query || activeFilterCount();

  /* ---------- list view ---------- */
  function renderList() {
    document.title = "Recipes · Cocktail Library";
    const list = filtered();
    const total = state.query ? allRecipes().length : allRecipes().filter((r) => !isRiff(r)).length;
    const riffCount = state.query ? 0 : allRecipes().length - total;
    const mineCount = visibleMine().length;

    main.innerHTML = `
      <div class="browse">
        <div class="browse__body">
          <div class="scrim" data-close-filters ${state.filtersOpen ? "" : "hidden"}></div>
          <aside id="filters" class="filters ${state.filtersOpen ? "is-open" : ""}" aria-label="Filters">
            <div class="filters__head">
              <h2 class="filters__title">Filters</h2>
              <button type="button" class="icon-btn filters__close" data-close-filters aria-label="Close filters"><svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button>
            </div>
            <fieldset class="facet facet--easy">
              <legend class="facet__title">Effort</legend>
              <label class="check">
                <input type="checkbox" data-easy ${state.easy ? "checked" : ""}>
                <span>Easy drinks</span><span class="check__n">${facetCount("easy", (r) => isEasy(r))}</span>
              </label>
              <p class="facet__hint">One spirit with citrus, sugar or a mixer. Cheap bottles, four ingredients or fewer.</p>
            </fieldset>
            ${facetGroup("Spirit", "spirits", SPIRITS, (r, id) => r.spirit === id)}
            ${facetGroup("Style", "styles", STYLES, (r, id) => (r.styles || []).includes(id))}
            ${facetGroup("Method", "methods", METHODS, (r, id) => r.method === id)}
            ${facetGroup("Collection", "sources", SOURCES, (r, id) => sourceOf(r) === id)}
            <fieldset class="facet">
              <legend class="facet__title">Includes ingredient</legend>
              <form class="ing-add" data-ing-form>
                <label class="visually-hidden" for="ing-input">Ingredient name</label>
                <input id="ing-input" class="input" list="ing-list" placeholder="e.g. Campari, lime" autocomplete="off">
                <datalist id="ing-list">${ingredientIndex().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
                <button class="btn btn--quiet" type="submit">Add</button>
              </form>
              ${state.ingredients.size ? `<ul class="tokens">${[...state.ingredients].map((n) => `<li><button type="button" class="token" data-ing-remove="${esc(n)}" aria-label="Remove ${esc(n)}">${esc(n)}<svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button></li>`).join("")}</ul>` : `<p class="facet__hint">Only show drinks that use every ingredient you add.</p>`}
            </fieldset>
            <div class="filters__foot">
              <button type="button" class="btn btn--quiet" data-clear ${anyFilter() ? "" : "disabled"}>Clear all</button>
              <button type="button" class="btn btn--primary filters__done" data-close-filters>Show ${list.length} ${list.length === 1 ? "drink" : "drinks"}</button>
            </div>
          </aside>

          <section class="results" aria-labelledby="results-title">
            <div class="results__head">
              <h1 id="results-title" class="results__title">Recipes</h1>
              <p class="results__count" aria-live="polite">${countLine(list, total)}</p>
              <label class="sort">
                <span>Sort</span>
                <select class="select" data-sort>
                  <option value="az" ${state.sort === "az" ? "selected" : ""}>Name A–Z</option>
                  <option value="new" ${state.sort === "new" ? "selected" : ""}>Newest first</option>
                </select>
              </label>
              <button type="button" class="btn btn--quiet filters-toggle" data-open-filters aria-expanded="${state.filtersOpen}" aria-controls="filters">
                <svg class="icon" aria-hidden="true"><use href="#i-sliders"/></svg>Filters${activeFilterCount() ? `<span class="badge">${activeFilterCount()}</span>` : ""}
              </button>
            </div>
            ${riffCount ? `<p class="results__riffs">Plus ${riffCount} riffs on these drinks. Search finds them, and each drink’s page lists its own.</p>` : ""}
            ${ADMIN && !mineCount ? `<p class="note">These 12 classics are sample specs to get started. Add your own below, then publish it to the live site.</p>` : ""}
            ${list.length ? `
            <ul class="grid" role="list">
              ${list.map((r, n) => (isLoose(r) && (n === 0 || !isLoose(list[n - 1])) ? looseDivider() : "") + card(r)).join("")}
              ${ADMIN && !anyFilter() ? addCard() : ""}
            </ul>` : emptyState()}
          </section>
        </div>
      </div>`;
    window.scrollTo(0, state.listScroll);
  }

  /* Browsing: "414 drinks" or "33 of 414 drinks". Searching (matches include riffs): "33 of 414 drinks and 134 riffs". */
  function countLine(list, total) {
    const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
    if (state.query) {
      const allRiffs = allRecipes().filter(isRiff).length;
      const allDrinks = allRecipes().length - allRiffs;
      return `${list.length} of ${plural(allDrinks, "drink")}${allRiffs ? ` and ${plural(allRiffs, "riff")}` : ""}`;
    }
    return list.length === total ? plural(total, "drink") : `${list.length} of ${plural(total, "drink")}`;
  }

  function facetGroup(title, key, items, test) {
    return `<fieldset class="facet">
      <legend class="facet__title">${title}</legend>
      ${items.map((it) => {
        const n = facetCount(key, (r) => test(r, it.id));
        const on = state[key].has(it.id);
        return `<label class="check ${!n && !on ? "is-empty" : ""}">
          <input type="checkbox" data-facet="${key}" value="${it.id}" ${on ? "checked" : ""} ${!n && !on ? "disabled" : ""}>
          <span>${it.label}</span><span class="check__n">${n}</span>
        </label>`;
      }).join("")}
    </fieldset>`;
  }

  function card(r) {
    const ings = plainIngredients(r).join(", ");
    return `<li class="card-wrap">
      <a class="card" data-recipe-id="${esc(r.id)}" href="#/recipe/${encodeURIComponent(r.id)}" style="--drink:${esc(r.color)}">
        <div class="card__art" style="view-transition-name: glass-${esc(r.id)}">${glassSVG(r, { title: false })}${ADMIN && !r.sample ? (r.published ? '<span class="tag tag--live">Live</span>' : '<span class="tag tag--draft">Draft</span>') : ""}</div>
        <div class="card__body">
          <h3 class="card__name">${esc(r.name)}${isRiff(r) ? ` <span class="riff-pill">Riff</span>` : ""}</h3>
          <p class="card__meta">${esc(label(SPIRITS, r.spirit))} · ${esc(label(METHODS, r.method))}${r.source ? ` · ${esc(r.source)}` : ""}</p>
          <p class="card__ings">${esc(ings)}</p>
        </div>
      </a>
      ${starBtn(r)}
    </li>`;
  }
  const looseDivider = () => `<li class="grid__divider" role="presentation">
      <h2>Looser matches</h2>
      <p>These only use the word in an ingredient (like a dash of bitters). They aren’t tagged “${esc(norm(state.query))}”.</p>
    </li>`;
  const addCard = () => `<li class="card-wrap">
      <a class="card card--add" href="#/new">
        <span class="card--add__plus"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></span>
        <span class="card--add__label">Add a recipe</span>
        <span class="card--add__hint">Save a draft, then publish it</span>
      </a>
    </li>`;
  function emptyState() {
    const parts = [];
    if (state.query) parts.push(`“${esc(state.query)}”`);
    if (state.easy) parts.push("Easy");
    state.spirits.forEach((s) => parts.push(esc(label(SPIRITS, s))));
    state.styles.forEach((s) => parts.push(esc(label(STYLES, s))));
    state.methods.forEach((s) => parts.push(esc(label(METHODS, s))));
    state.sources.forEach((s) => parts.push(esc(label(SOURCES, s))));
    state.ingredients.forEach((s) => parts.push(esc(s)));
    return `<div class="empty">
      <h2 class="empty__title">No drinks match ${parts.join(" + ")}</h2>
      <p>Remove a filter to widen the search${ADMIN ? ", or add this drink yourself" : ""}.</p>
      <div class="empty__actions">
        <button type="button" class="btn btn--quiet" data-clear>Clear all filters</button>
        ${ADMIN ? `<a class="btn btn--primary" href="#/new"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg>Add a recipe</a>` : ""}
      </div>
    </div>`;
  }

  /* ---------- detail view ---------- */
  function unitToggle() {
    return `<div class="segmented" role="group" aria-label="Units">
      ${["oz", "ml"].map((u) => `<button type="button" data-unit="${u}" aria-pressed="${state.unit === u}" class="${state.unit === u ? "is-on" : ""}">${u}</button>`).join("")}
    </div>`;
  }

  /* ---------- bottles ---------- */
  // Generic bottle silhouettes (viewBox 0 0 40 100). label = [x, y, w, h].
  const BOTTLE_SHAPES = {
    tall: { body: "M16 9 H24 V22 Q24 28 31 32 V93 Q31 96 28 96 H12 Q9 96 9 93 V32 Q16 28 16 22 Z", cap: [15.5, 3, 9, 8], label: [9, 50, 22, 28], shine: "M12.5 38 V88" },
    whiskey: { body: "M16.5 12 H23.5 V20 Q23.5 24 29 25.5 Q33 26.5 33 31 V93 Q33 96 30 96 H10 Q7 96 7 93 V31 Q7 26.5 11 25.5 Q16.5 24 16.5 20 Z", cap: [15.5, 5, 9, 8], label: [7, 46, 26, 30], shine: "M10.5 34 V88" },
    wine: { body: "M17.5 9 H22.5 V24 Q22.5 36 30.5 44 V93 Q30.5 96 27.5 96 H12.5 Q9.5 96 9.5 93 V44 Q17.5 36 17.5 24 Z", cap: [17, 3, 6, 10], label: [9.5, 58, 21, 24], shine: "M13 50 V88" },
    sparkling: { body: "M17 10 H23 V24 Q23 36 31.5 45 V93 Q31.5 96 28.5 96 H11.5 Q8.5 96 8.5 93 V45 Q17 36 17 24 Z", cap: [16, 3, 8, 22], label: [8.5, 58, 23, 22], shine: "M12 51 V88" },
    squat: { body: "M17 26 H23 V36 Q23 42 31 47 Q35 50 35 57 V92 Q35 96 31 96 H9 Q5 96 5 92 V57 Q5 50 9 47 Q17 42 17 36 Z", cap: [16, 19, 8, 8], label: [5, 62, 30, 22], shine: "M9 56 V88" },
    square: { body: "M16.5 16 H23.5 V28 Q23.5 32 30 33 Q34 34 34 38 V93 Q34 96 31 96 H9 Q6 96 6 93 V38 Q6 34 10 33 Q16.5 32 16.5 28 Z", cap: [15.5, 9, 9, 8], label: [6, 52, 28, 26], shine: "M9.5 41 V88" },
    dasher: { body: "M17 36 H23 V46 Q23 50 28.5 53 V93 Q28.5 96 25.5 96 H14.5 Q11.5 96 11.5 93 V53 Q17 50 17 46 Z", cap: [16, 28, 8, 9], label: [11.5, 58, 17, 32], shine: "M14 57 V90" },
    soda: { body: "M17 12 H23 V26 Q23 32 28 38 V93 Q28 96 25 96 H15 Q12 96 12 93 V38 Q17 32 17 26 Z", cap: [16.5, 7, 7, 6], label: [12, 54, 16, 22], shine: "M14.5 42 V88" },
    // Fresh things: drawn as themselves, with no cap or label.
    fruit: { body: "M20 58 C31 58 37 66 37 77 C37 88 30 96 20 96 C10 96 3 88 3 77 C3 66 9 58 20 58 Z", leaf: "M20 58 Q22 49 30 47 Q28 55 20 58 Z", shine: "M9 72 Q10 66 14 63" },
    egg: { body: "M20 44 C29 44 34 62 34 76 C34 89 28 96 20 96 C12 96 6 89 6 76 C6 62 11 44 20 44 Z", shine: "M11 70 Q12 61 15 55" },
    herb: { body: "M20 50 Q31 58 21 74 Q10 60 20 50 Z M21 68 Q34 72 24 88 Q11 80 21 68 Z M19 66 Q6 68 9 82 Q19 78 19 66 Z", stem: "M20 52 V96", shine: "M18 58 Q17 63 19 68" },
  };
  function bottleSVG(look) {
    const s = BOTTLE_SHAPES[look.shape] || BOTTLE_SHAPES.tall;
    if (!s.label) return `<svg class="bottle" viewBox="0 0 40 100" aria-hidden="true">
      ${s.stem ? `<path d="${s.stem}" class="b-stem" style="stroke:${esc(look.label)}"/>` : ""}
      <path d="${s.body}" class="b-body" style="fill:${esc(look.fill)}"/>
      ${s.leaf ? `<path d="${s.leaf}" style="fill:${esc(look.cap)}"/>` : ""}
      <path d="${s.shine}" class="b-shine"/>
      <path d="${s.body}" class="b-stroke"/>
    </svg>`;
    const [lx, ly, lw, lh] = s.label;
    const [cx, cy, cw, ch] = s.cap;
    const wrapH = look.wrap ? lh + 8 : lh; // oversized paper label
    const wy = look.wrap ? ly - 6 : ly;
    return `<svg class="bottle" viewBox="0 0 40 100" aria-hidden="true">
      <path d="${s.body}" class="b-body" style="fill:${esc(look.fill)}"/>
      <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="1.5" style="fill:${esc(look.cap || "#3a3f44")}" class="b-cap"/>
      <rect x="${lx}" y="${wy}" width="${lw}" height="${wrapH}" style="fill:${esc(look.label)}" class="b-label"/>
      <path d="M${lx + 4} ${wy + wrapH * 0.38} H${lx + lw - 4} M${lx + 6} ${wy + wrapH * 0.58} H${lx + lw - 6}" class="b-label-ink"/>
      <path d="${s.shine}" class="b-shine"/>
      <path d="${s.body}" class="b-stroke"/>
    </svg>`;
  }
  const bottleFor = (name) => {
    let id = INGREDIENT_BOTTLE[norm(name)];
    // Any plain sugar syrup ("Cane Sugar Syrup", "Acacia Honey Syrup", "Grade B Maple Syrup") gets its sweetener's card.
    if (!id) id = (keysFor(name) || []).find((k) => SWEETENER_KEYS.has(k) && BOTTLES[k]);
    return id ? { id, ...BOTTLES[id] } : null;
  };
  /* Syrups with a recipe on the Prep page: their names link there. Flavoured variants (espresso-infused,
     curried ginger) don't, since the plain recipe isn't theirs. */
  const PREP_LINKS = [
    [/^(rich )?simple syrup|^(cane )?(sugar )?syrup$|^cane (sugar )?syrup|^gum syrup/, "simple-syrup"],
    [/^demerara syrup/, "demerara-syrup"],
    [/^(acacia )?honey syrup/, "honey-syrup"],
    [/^ginger syrup/, "ginger-syrup"],
    [/^cinnamon( bark)? syrup/, "cinnamon-syrup"],
    [/^grenadine/, "grenadine"],
    [/^orgeat/, "orgeat"],
  ];
  const prepFor = (name) => {
    const n = norm(name).replace(/\(.*?\)/g, "").replace(/\bfresh\b/g, "").replace(/\s+/g, " ").trim();
    const hit = PREP_LINKS.find(([re]) => re.test(n));
    return hit && PREP.some((g) => g.id === hit[1]) ? hit[1] : null;
  };
  /* My bar view of a recipe: "x or y" ingredients become x, with y offered as a swap,
     and each bottle can say whether it is on your shelf. */
  const orParts = (name) => {
    if (!/\bor\b/i.test(name)) return null;
    const parts = name.split(/\s*,\s*(?:or\s+)?|\s+or\s+/i).map((x) => x.trim()).filter(Boolean);
    if (parts.length < 2) return null;
    // "Plymouth, Beefeater London Dry, or Tanqueray London Dry Gin": in a list of three or more, the last word belongs to every option.
    const tail = parts[parts.length - 1].split(" ").pop();
    return parts.map((x) => (parts.length > 2 && x.split(" ").length === 1 && parts[parts.length - 1].split(" ").length > 1 && x !== tail ? `${x} ${tail}` : x))
      .map((x) => x.charAt(0).toUpperCase() + x.slice(1));
  };
  const barIngredients = (r) => r.ingredients.map((ing) => {
    const parts = orParts(ing.name);
    return parts ? { ...ing, name: parts[0], orSwaps: parts.slice(1) } : ing;
  });
  const ownedKeys = () => new Set(ownedItems().flatMap((o) => o.provides));
  const nameKey = (n) => norm(n).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  /* Do you own this named bottle or ingredient? A specific product ("Tanqueray London Dry Gin", "Carpano Antica")
     needs that exact bottle on your shelf; a general one ("Rye", "Cava") is had by anything of that kind. */
  function ownsName(name, keys = ownedKeys(), easy = false) {
    if (easy && isEasySyrup(name)) return true;   // simple or brown sugar syrup: just sugar and water
    const want = nameKey(name);
    const products = catalogAll().filter((o) => {
      const h = nameKey(o.name);
      return h.length > 3 && (want === h || want.includes(h) || (want.split(" ").length > 1 && h.includes(want)));
    });
    if (products.length) return products.some((o) => barIds.has(o.id));
    const k = keysFor(name);
    return k === null || k.some((x) => !x.startsWith("x:") && keys.has(x));
  }
  const GENERIC_LOOK = { shape: "tall", fill: "#d8cfbf", label: "#5b4b33", cap: "#2b2b2b" };
  /* The bottle entry for an ingredient. With "or" options, the other options join its swaps. */
  function bottleForIng(ing) {
    const base = bottleFor(ing.name);
    if (!ing.orSwaps) return base;
    const keysX = keysFor(ing.name) || [];
    const optionSwaps = ing.orSwaps.map((y) => {
      const keysY = keysFor(y) || [];
      const sub = keysX.flatMap((k) => SUBS[k] || []).find((x) => keysY.includes(x.key));
      return { name: y, tag: "Listed option", note: sub ? sub.note : `The recipe lists ${y} as an equal choice.` };
    });
    const b = base || { id: `opt-${norm(ing.name).replace(/[^a-z0-9]+/g, "-")}`, title: ing.name, kind: "Your choice", look: GENERIC_LOOK, about: "The recipe lets you pick: any of these works." };
    const title = / or /i.test(b.title) ? ing.name : b.title;   // "Champagne or dry sparkling wine" → "Champagne"
    return { ...b, title, swaps: [...optionSwaps, ...(b.swaps || [])] };
  }
  const recipeBottles = (r) => {
    const seen = new Set();
    return r.ingredients.map((ing) => bottleForIng(ing)).filter((b) => b && !seen.has(b.id) && seen.add(b.id));
  };
  /* have: on your shelf · swap: you own something that stands in · missing: neither. */
  function ingStatus(ing, keys = ownedKeys()) {
    const k = keysFor(ing.name);
    if (k === null || k.some((x) => keys.has(x)) || ownsName(ing.name, keys)) return "have";
    if ((ing.orSwaps || []).some((y) => ownsName(y, keys))) return "swap";
    if ((k || []).some((x) => (SUBS[x] || []).some((sub) => keys.has(sub.key)))) return "swap";
    const b = bottleForIng(ing);
    if (b && (b.swaps || []).some((sw) => ownsName(sw.name, keys, true))) return "swap";
    if ((k || []).some((x) => SWEETENER_KEYS.has(x))) return "swap";   // you can always make simple syrup
    return "missing";
  }
  const MARK = {
    have: ["have", "i-check", "You have this"],
    swap: ["swap", "i-dash", "You have a swap for this"],
    missing: ["missing", "i-x", "You don’t have this"],
  };
  const markHTML = (status) => {
    const [cls, icon, text] = MARK[status];
    return `<span class="mark mark--${cls}" title="${text}"><svg class="icon" aria-hidden="true"><use href="#${icon}"/></svg><span class="visually-hidden">${text}</span></span>`;
  };

  function specRows(r, bar = false) {
    const keys = bar ? ownedKeys() : null;
    return r.ingredients.map((ing) => {
      const b = bottleForIng(ing);
      const n = b && b.swaps ? b.swaps.length : 0;
      const prep = prepFor(ing.name);
      const label = prep ? `<a class="spec__prep" href="${prepHref(prep)}" title="How to make it">${esc(ing.name)}</a>` : esc(ing.name);
      return `<tr><th scope="row">${bar ? markHTML(ingStatus(ing, keys)) : ""}${label}${n ? ` <button type="button" class="spec__swap ${b.scarce ? "is-scarce" : ""}" data-show-bottle="${b.id}">${b.scarce ? "Hard to find · " : ""}${n} ${n === 1 ? "swap" : "swaps"}</button>` : ""}</th><td>${esc(formatMeasure(ing))}</td></tr>`;
    }).join("");
  }

  function bottlesBlock(r, bar = false) {
    const bottles = recipeBottles(r);
    const keys = bar ? ownedKeys() : null;
    if (!bottles.length) return "";
    return `<section class="block" aria-labelledby="b-h">
      <h2 id="b-h" class="block__title">Bottles &amp; swaps</h2>
      <p class="block__lede">What to reach for. Swaps are compared with the bottle they replace; changing the base spirit makes a riff instead.</p>
      ${bar && bottles.some((b) => b.swaps && b.swaps.length) ? `<ul class="swap-key" role="list" aria-label="What the swap marks mean">
        <li><span aria-hidden="true">${markHTML("have")}</span><span><strong>You have it.</strong> This swap is on your shelf, so you can use it.</span></li>
        <li><span aria-hidden="true">${markHTML("missing")}</span><span><strong>You don’t have it.</strong> It would work as a swap, but it isn’t on your shelf.</span></li>
      </ul>` : ""}
      <ul class="bottles" role="list">
        ${bottles.map((b) => `<li class="bottle-item" id="bottle-${b.id}" style="--bottle:${esc(b.look.fill)}">
          <div class="bottle-item__art">${bottleSVG(b.look)}</div>
          <div class="bottle-item__main">
            <div class="bottle-item__head">
              <h3 class="bottle-item__name">${esc(b.title)}</h3>
              ${b.scarce ? `<span class="flag">Hard to find</span>` : ""}
            </div>
            <p class="bottle-item__kind">${esc(b.kind)}</p>
            <p class="bottle-item__about">${esc(b.about)}</p>
            ${b.prep ? `<p class="bottle-item__ex"><a href="${prepHref(b.prep)}">How to make it</a></p>` : ""}
            ${b.examples ? `<p class="bottle-item__ex"><span>Good bottles</span> ${b.examples.map(esc).join(", ")}</p>` : ""}
            ${b.swaps && b.swaps.length ? `<details class="swaps" ${b.scarce ? "open" : ""}>
              <summary><span>Swaps</span><span class="swaps__n">${b.swaps.length}</span><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg></summary>
              <ul class="swaps__list" role="list">
                ${b.swaps.map((s) => `<li class="swap">
                  <div class="swap__head">${bar ? markHTML(ownsName(s.name, keys, true) ? "have" : "missing") : ""}<span class="swap__name">${esc(s.name)}</span><span class="swap__tag">${esc(s.tag)}</span></div>
                  <p class="swap__note">${esc(s.note)}</p>
                </li>`).join("")}
              </ul>
            </details>` : ""}
          </div>
        </li>`).join("")}
      </ul>
    </section>`;
  }

  function compareBlock(r) {
    const groups = COMPARE.filter((g) => g.ids.includes(r.id));
    if (!groups.length) return "";
    return `<section class="block" aria-labelledby="c-h">
      <h2 id="c-h" class="block__title">Similar drinks</h2>
      ${groups.map((g) => {
        const others = g.ids.filter((id) => id !== r.id).map(findRecipe).filter(Boolean);
        return `<div class="compare">
          <p class="compare__title">${esc(g.title)}</p>
          <ul class="compare__list" role="list">
            ${others.map((o) => `<li><a href="${recipeHref(o.id)}">${esc(o.name)}</a></li>`).join("")}
            ${(g.also || []).map((n) => `<li><span>${esc(n)}</span></li>`).join("")}
          </ul>
          <p class="compare__note">${esc(g.note)}</p>
        </div>`;
      }).join("")}
    </section>`;
  }

  function riffsBlock(r) {
    const linked = allRecipes().filter((x) => riffParent(x) === r.id)
      .sort((a, b) => (b.riffLabel ? 1 : 0) - (a.riffLabel ? 1 : 0) || a.name.localeCompare(b.name));
    const have = new Set(allRecipes().map((x) => norm(x.name).replace(/^the /, "").replace(/[^a-z0-9]/g, "")));
    const ideas = ((r.sample && RIFFS[r.id]) || []).filter((x) => !have.has(norm(x.name).replace(/^the /, "").replace(/[^a-z0-9]/g, "")));
    if (!linked.length && !ideas.length) return "";
    return `<section class="block" aria-labelledby="r-h">
      <h2 id="r-h" class="block__title">Riffs${linked.length ? ` <span class="block__count">${linked.length}</span>` : ""}</h2>
      <p class="block__lede">Drinks built off this one, often one change away. Each is its own drink with its own name.</p>
      ${linked.length ? `<ul class="riff-links" role="list">
        ${linked.map((x) => `<li><a class="riff-link" href="${recipeHref(x.id)}" style="--drink:${esc(x.color)}">
          <span class="riff-link__dot" aria-hidden="true"></span>
          <span class="riff-link__name">${esc(x.riffLabel || x.name)}</span>
          <span class="riff-link__meta">${esc([x.riffLabel ? "" : x.credit || x.source || "House recipe", x.ingredients.slice(0, 4).map((i) => i.name).join(", ")].filter(Boolean).join(" · "))}</span>
        </a></li>`).join("")}
      </ul>` : ""}
      ${ideas.length ? `<ul class="riffs" role="list">
        ${ideas.map((x) => `<li class="riff">
          <h3 class="riff__name">${esc(x.name)}</h3>
          <p class="riff__change">${x.from ? `<s>${esc(x.from)}</s><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg>` : `<span class="riff__plus">Add</span>`}<span>${esc(x.to)}</span></p>
          <p class="riff__note">${esc(x.note)}</p>
        </li>`).join("")}
      </ul>` : ""}
    </section>`;
  }

  function riffOfLine(r) {
    const p = riffParent(r) && findRecipe(riffParent(r));
    if (!p) return "";
    const link = `<a href="${recipeHref(p.id)}">${esc(p.name)}</a>`;
    return `<p class="detail__riffof">${r.riffLabel ? `${esc(r.riffLabel)} of ${link}` : `Riff on ${link}`}</p>`;
  }

  function renderDetail(id) {
    const r = findRecipe(id);
    if (!r) return renderNotFound();
    document.title = `${r.name} · Cocktail Library`;
    // Opened from My bar: split "x or y" ingredients and mark what's on your shelf.
    const barView = fromBar() ? { ...r, ingredients: barIngredients(r) } : r;
    main.innerHTML = `
      <article class="detail" style="--drink:${esc(r.color)}">
        <a class="back" href="${fromBar() ? "#/bar" : "#/"}"><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg>${fromBar() ? "My bar" : "All recipes"}</a>
        <div class="detail__grid">
          <div class="detail__art" style="view-transition-name: glass-${esc(r.id)}">${glassSVG(r)}</div>
          <div class="detail__main">
            <header class="detail__head">
              <h1 class="detail__name">${esc(r.name)}</h1>
              ${riffOfLine(r)}
              <ul class="pills" role="list">
                <li><button type="button" class="pill" data-goto-filter="spirits:${r.spirit}">${esc(label(SPIRITS, r.spirit))}</button></li>
                <li><button type="button" class="pill" data-goto-filter="methods:${r.method}">${esc(label(METHODS, r.method))}</button></li>
                ${(r.styles || []).map((s) => `<li><button type="button" class="pill" data-goto-filter="styles:${s}">${esc(label(STYLES, s))}</button></li>`).join("")}
                ${isEasy(r) ? `<li><button type="button" class="pill pill--easy" data-goto-filter="easy:1">Easy</button></li>` : ""}
              </ul>
              ${(r.flavors || []).length ? `<p class="detail__flavors"><span>Tastes</span>${r.flavors.map((f) => `<button type="button" class="flavor" data-search="${esc(label(FLAVORS, f).toLowerCase())}">${esc(label(FLAVORS, f))}</button>`).join("")}</p>` : ""}
              <p class="detail__source">${r.source ? `<button type="button" class="detail__source-link" data-goto-filter="sources:${sourceOf(r)}">${esc(r.source)}</button>${r.credit ? ` · ${esc(r.credit)}` : ""}` : r.sample ? "Classic spec" : !ADMIN ? "House recipe" : r.published ? "Published · on the live site" : "Draft · only visible here in admin"}</p>
            </header>

            <section class="block" aria-labelledby="ing-h">
              <div class="block__head">
                <h2 id="ing-h" class="block__title">Ingredients</h2>
                ${unitToggle()}
              </div>
              <table class="spec">
                <caption class="visually-hidden">Ingredients and measures</caption>
                <tbody>
                  ${specRows(barView, fromBar())}
                </tbody>
              </table>
            </section>

            ${r.steps && r.steps.length ? `<section class="block" aria-labelledby="m-h">
              <h2 id="m-h" class="block__title">Method</h2>
              <ol class="steps">${r.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
            </section>` : ""}

            <section class="block" aria-labelledby="s-h">
              <h2 id="s-h" class="block__title">Serve</h2>
              <dl class="serve">
                <div><dt>Glass</dt><dd>${esc(label(GLASSES, r.glass))}</dd></div>
                <div><dt>Ice</dt><dd>${esc(r.ice || "—")}</dd></div>
                <div><dt>Garnish</dt><dd>${esc(r.garnish || "—")}</dd></div>
              </dl>
            </section>

            ${bottlesBlock(barView, fromBar())}
            ${riffsBlock(r)}
            ${compareBlock(r)}

            ${acct ? myNotesBlock(r) : ""}

            ${r.notes || shortenedSpirits(r).length ? `<section class="block" aria-labelledby="n-h"><h2 id="n-h" class="block__title">Notes</h2>${r.notes ? `<p class="notes">${esc(r.notes)}</p>` : ""}${shortenedSpirits(r).length ? `<p class="notes">Full names: ${esc(shortenedSpirits(r).join("; "))}.</p>` : ""}</section>` : ""}

            <div class="detail__actions">
              ${acct ? (() => { const on = acct.isStarred(r.id); return `<button type="button" class="btn btn--quiet star-btn ${on ? "is-on" : ""}" data-star="${esc(r.id)}" data-star-name="${esc(r.name)}" aria-pressed="${on}">${starIcon}<span data-star-label>${on ? "Starred" : "Star"}</span></button>`; })() : ""}
              ${!ADMIN ? "" : r.sample
                ? `<a class="btn btn--quiet" href="#/new?from=${encodeURIComponent(r.id)}"><svg class="icon" aria-hidden="true"><use href="#i-copy"/></svg>Make your own version</a>`
                : `${r.published
                     ? `<a class="btn btn--quiet" href="${liveUrl(r.id)}">View on live site</a>
                        <button type="button" class="btn btn--quiet" data-unpublish="${esc(r.id)}">Unpublish</button>`
                     : `<button type="button" class="btn btn--primary" data-publish="${esc(r.id)}">Publish</button>`}
                   <a class="btn btn--quiet" href="#/edit/${encodeURIComponent(r.id)}"><svg class="icon" aria-hidden="true"><use href="#i-edit"/></svg>Edit</a>
                   <button type="button" class="btn btn--danger" data-delete="${esc(r.id)}"><svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>Delete</button>`}
              <button type="button" class="btn btn--quiet" data-copy-link><svg class="icon" aria-hidden="true"><use href="#i-link"/></svg><span>Copy link</span></button>
            </div>
          </div>
        </div>
      </article>`;
    window.scrollTo(0, 0);
  }

  /* Your own notes on a drink, kept in your account. */
  function myNotesBlock(r) {
    const u = signedInUser();
    return `<section class="block mynotes" aria-labelledby="mn-h">
      <h2 id="mn-h" class="block__title">Your notes</h2>
      ${u ? `<label class="visually-hidden" for="mn-text">Your notes on ${esc(r.name)}</label>
        <textarea id="mn-text" class="input mynotes__text" data-my-note="${esc(r.id)}" maxlength="5000" placeholder="What you changed, what you'd do next time, where you had it…">${esc(acct.note(r.id))}</textarea>
        <p class="mynotes__status" id="mn-status" aria-live="polite">Only you can see these. They save as you type.</p>`
      : acct.loading() ? `<p class="note">Loading your account…</p>`
      : `<p class="note">Sign in to keep your own notes on this drink. Only you can see them.</p>
        <button type="button" class="btn btn--quiet" data-acct-open="Sign in to keep your own notes on drinks.">Sign in</button>`}
    </section>`;
  }

  /* ---------- starred ---------- */
  function renderStarred() {
    document.title = "Starred · Cocktail Library";
    const u = signedInUser();
    const list = u ? acct.starred().map(findRecipe).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name)) : [];
    main.innerHTML = `
      <div class="browse">
        <div class="results__head">
          <h1 class="results__title">Starred</h1>
          ${u ? `<p class="results__count">${list.length} ${list.length === 1 ? "drink" : "drinks"}</p>` : ""}
        </div>
        ${!acct ? `<p class="note">Accounts aren’t available right now.</p>`
        : acct.loading() ? `<p class="note">Loading your account…</p>`
        : !u ? `<div class="empty"><h2 class="empty__title">Star the drinks you like</h2><p>Sign in, then tap the star on any drink to keep it here, on every device you use.</p><p><button type="button" class="btn btn--primary" data-acct-open>Sign in</button></p></div>`
        : list.length ? `<ul class="grid" role="list">${list.map((r) => card(r)).join("")}</ul>`
        : `<div class="empty"><h2 class="empty__title">Nothing starred yet</h2><p>Tap the star on any drink and it will be kept here.</p><p><a class="btn btn--quiet" href="#/">Browse recipes</a></p></div>`}
      </div>`;
    window.scrollTo(0, 0);
  }

  function renderNotFound() {
    document.title = "Not found · Cocktail Library";
    main.innerHTML = `<div class="empty empty--page">
      <h1 class="empty__title">That recipe isn’t here</h1>
      <p>It may have been deleted or unpublished.</p>
      <div class="empty__actions"><a class="btn btn--primary" href="#/">Back to all recipes</a></div>
    </div>`;
  }

  /* ---------- form view ---------- */
  const SWATCHES = ["#b8271f", "#ef7424", "#e5bd62", "#e9e6cf", "#d9e19c", "#cfe2b0", "#f2b49c", "#c0702a", "#8a2c1b", "#3a2316", "#9fc7d6", "#b98cc7"];

  function renderForm(editId, fromId) {
    const base = editId ? findRecipe(editId) : fromId ? findRecipe(fromId) : null;
    if (editId && (!base || base.sample)) return renderNotFound();
    const r = base
      ? JSON.parse(JSON.stringify(base))
      : { name: "", spirit: "gin", styles: [], flavors: [], method: "stirred", glass: "rocks", color: SWATCHES[0], ice: "", garnish: "", ingredients: [{ name: "", amount: "", unit: "ml" }, { name: "", amount: "", unit: "ml" }], steps: [], notes: "" };
    if (fromId && base) r.name = `${base.name} (my version)`;
    const heading = editId ? `Edit ${esc(base.name)}` : "Add a recipe";
    document.title = `${editId ? "Edit recipe" : "Add a recipe"} · Cocktail Library`;

    const ingRow = (ing, n) => `<li class="ing-row">
        <label class="visually-hidden" for="ia${n}">Amount</label>
        <input id="ia${n}" class="input input--amount" name="amount" inputmode="decimal" value="${ing.amount === "" ? "" : esc(ing.unit === "ml" && state.unit === "oz" ? +(ing.amount / 30).toFixed(2) : ing.amount)}" placeholder="${state.unit === "oz" ? "1" : "30"}">
        <label class="visually-hidden" for="iu${n}">Unit</label>
        <select id="iu${n}" class="select" name="unit">${UNITS.map((u) => `<option ${(ing.unit === "ml" ? state.unit : ing.unit) === u ? "selected" : ""}>${u}</option>`).join("")}</select>
        <label class="visually-hidden" for="in${n}">Ingredient</label>
        <input id="in${n}" class="input" name="ing" list="ing-all" value="${esc(ing.name)}" placeholder="Ingredient">
        <button type="button" class="icon-btn" data-remove-row aria-label="Remove ingredient"><svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button>
      </li>`;

    main.innerHTML = `
      <div class="editor">
        <a class="back" href="${editId ? `#/recipe/${encodeURIComponent(editId)}` : "#/"}"><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg>${editId ? "Back to recipe" : "All recipes"}</a>
        <h1 class="editor__title">${heading}</h1>
        <form class="editor__grid" novalidate data-recipe-form>
          <div class="editor__fields">
            <div class="field">
              <label class="field__label" for="f-name">Name</label>
              <input id="f-name" class="input" name="name" value="${esc(r.name)}" required autocomplete="off">
              <p class="field__error" id="e-name" hidden>Give the drink a name.</p>
            </div>

            <div class="field-row">
              <div class="field">
                <label class="field__label" for="f-spirit">Base spirit</label>
                <select id="f-spirit" class="select" name="spirit">${SPIRITS.map((s) => `<option value="${s.id}" ${r.spirit === s.id ? "selected" : ""}>${s.label}</option>`).join("")}</select>
              </div>
              <fieldset class="field">
                <legend class="field__label">Method</legend>
                <div class="segmented segmented--wide">
                  ${METHODS.map((m) => `<label><input type="radio" name="method" value="${m.id}" ${r.method === m.id ? "checked" : ""}><span>${m.label}</span></label>`).join("")}
                </div>
              </fieldset>
            </div>

            <fieldset class="field">
              <legend class="field__label">Style <span class="field__opt">pick any</span></legend>
              <div class="pick-row">
                ${STYLES.map((s) => `<label class="pick"><input type="checkbox" name="styles" value="${s.id}" ${r.styles.includes(s.id) ? "checked" : ""}><span>${s.label}</span></label>`).join("")}
              </div>
            </fieldset>

            <fieldset class="field">
              <legend class="field__label">Flavour <span class="field__opt">pick any; these make the drink findable by taste</span></legend>
              <div class="pick-row">
                ${FLAVORS.map((f) => `<label class="pick pick--sm"><input type="checkbox" name="flavors" value="${f.id}" ${(r.flavors || []).includes(f.id) ? "checked" : ""}><span>${f.label}</span></label>`).join("")}
              </div>
            </fieldset>

            <fieldset class="field">
              <legend class="field__label">Ingredients <span class="field__opt">amounts in ${state.unit}, or pick a unit</span></legend>
              <datalist id="ing-all">${ingredientIndex().map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
              <ol class="ing-rows" data-rows>${r.ingredients.map(ingRow).join("")}</ol>
              <button type="button" class="btn btn--quiet btn--sm" data-add-row><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg>Add ingredient</button>
              <p class="field__error" id="e-ings" hidden>Add at least one ingredient with a name.</p>
            </fieldset>

            <div class="field">
              <label class="field__label" for="f-steps">Method steps <span class="field__opt">one per line</span></label>
              <textarea id="f-steps" class="input textarea" name="steps" rows="4" placeholder="Add everything to a mixing glass with ice.">${esc((r.steps || []).join("\n"))}</textarea>
            </div>

            <div class="field-row">
              <div class="field">
                <label class="field__label" for="f-ice">Ice</label>
                <input id="f-ice" class="input" name="ice" value="${esc(r.ice)}" placeholder="One large cube">
              </div>
              <div class="field">
                <label class="field__label" for="f-garnish">Garnish</label>
                <input id="f-garnish" class="input" name="garnish" value="${esc(r.garnish)}" placeholder="Orange peel">
              </div>
            </div>

            <div class="field">
              <label class="field__label" for="f-notes">Notes <span class="field__opt">optional</span></label>
              <textarea id="f-notes" class="input textarea" name="notes" rows="3" placeholder="Where it came from, swaps that work, batching notes">${esc(r.notes || "")}</textarea>
            </div>
          </div>

          <div class="editor__side">
            <div class="preview" style="--drink:${esc(r.color)}" data-preview>${glassSVG(r)}</div>
            <fieldset class="field">
              <legend class="field__label">Glass</legend>
              <div class="glass-picks">
                ${GLASSES.map((g) => `<label class="glass-pick"><input type="radio" name="glass" value="${g.id}" ${r.glass === g.id ? "checked" : ""}><span>${glassSVG({ glass: g.id, color: "transparent", ice: "none" }, { title: false })}${g.label}</span></label>`).join("")}
              </div>
            </fieldset>
            <fieldset class="field">
              <legend class="field__label">Colour in the glass</legend>
              <div class="swatches">
                ${SWATCHES.map((c) => `<label class="swatch" style="--c:${c}"><input type="radio" name="color" value="${c}" ${r.color === c ? "checked" : ""}><span class="visually-hidden">${c}</span></label>`).join("")}
                <label class="swatch swatch--custom" title="Custom colour"><input type="color" name="customColor" value="${esc(SWATCHES.includes(r.color) ? "#7fa7c9" : r.color)}" aria-label="Custom colour"></label>
              </div>
            </fieldset>
          </div>

          <div class="editor__actions">
            <a class="btn btn--quiet" href="${editId ? `#/recipe/${encodeURIComponent(editId)}` : "#/"}">Cancel</a>
            ${editId && base.published
              ? `<button class="btn btn--primary" type="submit" value="publish">Save to live site</button>`
              : `<button class="btn btn--quiet" type="submit" value="draft">Save draft</button>
                 <button class="btn btn--primary" type="submit" value="publish">Publish</button>`}
          </div>
        </form>
      </div>`;

    const form = main.querySelector("[data-recipe-form]");
    const rows = form.querySelector("[data-rows]");
    let rowN = r.ingredients.length;
    const current = () => ({
      glass: form.elements.glass.value,
      color: form.querySelector('input[name="color"]:checked')?.value || form.elements.customColor.value,
      styles: [...form.querySelectorAll('input[name="styles"]:checked')].map((x) => x.value),
      ice: form.elements.ice.value,
      garnish: form.elements.garnish.value,
    });
    const refreshPreview = () => {
      const c = current();
      const p = form.querySelector("[data-preview]");
      p.style.setProperty("--drink", c.color);
      p.innerHTML = glassSVG(c);
    };
    form.addEventListener("change", (e) => {
      if (e.target.name === "customColor") form.querySelectorAll('input[name="color"]').forEach((x) => (x.checked = false));
      if (["glass", "color", "customColor", "styles"].includes(e.target.name)) refreshPreview();
    });
    form.elements.ice.addEventListener("input", refreshPreview);
    form.elements.garnish.addEventListener("input", refreshPreview);
    form.elements.customColor.addEventListener("input", () => {
      form.querySelectorAll('input[name="color"]').forEach((x) => (x.checked = false));
      refreshPreview();
    });
    form.addEventListener("click", (e) => {
      if (e.target.closest("[data-add-row]")) {
        rows.insertAdjacentHTML("beforeend", ingRow({ name: "", amount: "", unit: "ml" }, rowN++));
        rows.lastElementChild.querySelector('[name="amount"]').focus();
      }
      const rm = e.target.closest("[data-remove-row]");
      if (rm) {
        if (rows.children.length > 1) rm.closest("li").remove();
        else rm.closest("li").querySelectorAll("input").forEach((x) => (x.value = ""));
      }
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const ingredients = [...rows.children].map((li) => {
        const unit = li.querySelector('[name="unit"]').value;
        let amount = parseFloat(String(li.querySelector('[name="amount"]').value).replace(",", "."));
        if (!isFinite(amount)) amount = 0;
        const n = li.querySelector('[name="ing"]').value.trim();
        return unit === "oz" ? { name: n, amount: +(amount * 30).toFixed(1), unit: "ml" } : { name: n, amount, unit };
      }).filter((x) => x.name);
      const eName = form.querySelector("#e-name");
      const eIngs = form.querySelector("#e-ings");
      eName.hidden = !!name;
      form.elements.name.setAttribute("aria-invalid", String(!name));
      eIngs.hidden = ingredients.length > 0;
      if (!name) { form.elements.name.focus(); return; }
      if (!ingredients.length) { rows.querySelector('[name="ing"]').focus(); return; }

      const c = current();
      const data = {
        name, spirit: form.elements.spirit.value, method: form.elements.method.value, styles: c.styles,
        flavors: [...form.querySelectorAll('input[name="flavors"]:checked')].map((x) => x.value), glass: c.glass, color: c.color,
        ice: form.elements.ice.value.trim(), garnish: form.elements.garnish.value.trim(), ingredients,
        steps: form.elements.steps.value.split("\n").map((s) => s.trim()).filter(Boolean), notes: form.elements.notes.value.trim(),
      };
      const publish = e.submitter?.value === "publish";
      let id = editId;
      let rec;
      if (editId) {
        const prev = findRecipe(editId);
        rec = { ...prev, ...data, updated: Date.now() };
      } else {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "drink";
        id = slug;
        let k = 2;
        while (findRecipe(id)) id = `${slug}-${k++}`;
        rec = { id, ...data, published: false, created: Date.now() };
      }
      if (!publish) {
        // Drafts never touch GitHub.
        drafts = [{ ...rec, published: false }, ...drafts.filter((x) => x.id !== id)];
        saveDrafts();
        location.hash = `#/recipe/${encodeURIComponent(id)}`;
        return;
      }
      if (!rec.published) {
        // Keep it as a draft first, so nothing is lost if GitHub can't be reached.
        drafts = [{ ...rec, published: false }, ...drafts.filter((x) => x.id !== id)];
        saveDrafts();
      }
      publishRecipe(rec, e.submitter);
    });
    window.scrollTo(0, 0);
    if (!base) form.elements.name.focus();
  }

  /* ---------- techniques & prep guides ---------- */
  const SECTIONS = {
    techniques: {
      title: "Techniques", data: TECHNIQUES, back: "All techniques", placeholder: "Search techniques",
      lede: "Clarifying, fat washing and citrus tricks. The longer jobs behind a good menu.",
    },
    prep: {
      title: "Prep", data: PREP, back: "All prep", placeholder: "Search syrups, cordials",
      lede: "Syrups, cordials and other things you make ahead. No alcohol in any of them.",
    },
    bar: { title: "My bar", placeholder: "Search bottles to add" },
  };
  const guideHay = (g) => [g.title, g.category, g.summary, g.keywords, ...g.ingredients.filter(Array.isArray).map((x) => x[0])].join(" ").toLowerCase();
  const guideMatches = (g, q) => q.split(/\s+/).every((w) => guideHay(g).includes(w));

  function renderGuides(key) {
    const sec = SECTIONS[key];
    document.title = `${sec.title} · Cocktail Library`;
    const q = norm(state.query);
    const list = sec.data.filter((g) => !q || guideMatches(g, q));
    const cats = [...new Set(list.map((g) => g.category))];
    main.innerHTML = `
      <div class="browse guides">
        <div class="results__head">
          <h1 class="results__title">${sec.title}</h1>
          <p class="results__count" aria-live="polite">${list.length === sec.data.length ? `${list.length} guides` : `${list.length} of ${sec.data.length} guides`}</p>
        </div>
        <p class="note">${sec.lede}</p>
        ${list.length ? cats.map((c) => `
          <section class="guides__group" aria-labelledby="gc-${esc(c)}">
            <h2 class="guides__cat" id="gc-${esc(c)}">${esc(c)}</h2>
            <ul class="grid grid--guides" role="list">
              ${list.filter((g) => g.category === c).map((g) => guideCard(key, g)).join("")}
            </ul>
          </section>`).join("") : `<div class="empty"><h2 class="empty__title">No ${sec.title.toLowerCase()} match “${esc(state.query)}”</h2><p>Try a shorter word, like an ingredient.</p><div class="empty__actions"><button type="button" class="btn btn--quiet" data-clear-guide>Clear search</button></div></div>`}
      </div>`;
    window.scrollTo(0, 0);
  }

  function guideCard(key, g) {
    return `<li class="card-wrap">
      <a class="card gcard" href="#/${key}/${encodeURIComponent(g.id)}" style="--drink:${esc(g.color)}">
        <div class="gcard__top${GUIDE_ART[g.id] ? " gcard__top--art" : ""}">${guideArt(g.id)}</div>
        <div class="card__body">
          <h3 class="card__name">${esc(g.title)}</h3>
          <p class="card__meta">${esc(g.time)}</p>
          <p class="card__ings">${esc(g.summary)}</p>
        </div>
      </a>
    </li>`;
  }

  function guideExtras(key, g) {
    const x = key === "prep" && PREP_EXTRAS[g.id];
    if (!x) return "";
    return `${x.terms ? `<section class="block" aria-labelledby="gx-h">
        <h2 id="gx-h" class="block__title">About the ingredients</h2>
        <dl class="terms">${x.terms.map((t) => `<div><dt>${esc(t.term)}</dt><dd>${esc(t.text)}</dd></div>`).join("")}</dl>
      </section>` : ""}
      ${x.swaps ? `<section class="block" aria-labelledby="gw-h">
        <h2 id="gw-h" class="block__title">Swaps &amp; shortcuts</h2>
        <ul class="swaps__list swaps__list--open" role="list">
          ${x.swaps.map((s) => `<li class="swap"><div class="swap__head"><span class="swap__name">${esc(s.name)}</span><span class="swap__tag">${esc(s.tag)}</span></div><p class="swap__note">${esc(s.note)}</p></li>`).join("")}
        </ul>
      </section>` : ""}`;
  }

  function renderGuide(key, id, fromRecipe) {
    const sec = SECTIONS[key];
    const g = sec.data.find((x) => x.id === id);
    if (!g) return renderNotFound();
    document.title = `${g.title} · Cocktail Library`;
    const rows = g.ingredients.map((x) => Array.isArray(x)
      ? `<tr><th scope="row">${esc(x[0])}</th><td>${esc(x[1])}</td></tr>`
      : `<tr class="spec__group"><th colspan="2" scope="colgroup">${esc(x.heading)}</th></tr>`).join("");
    main.innerHTML = `
      <article class="detail guide" style="--drink:${esc(g.color)}">
        ${(() => {
          // Opened from a recipe in My bar: go back to that recipe, still in My bar.
          const back = fromRecipe && findRecipe(fromRecipe);
          return back
            ? `<a class="back" href="${recipeHref(back.id, true)}"><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg>${esc(back.name)}</a>`
            : `<a class="back" href="#/${key}"><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg>${sec.back}</a>`;
        })()}
        <header class="detail__head guide__head">
          ${GUIDE_ART[g.id] ? `<div class="guide__art">${guideArt(g.id)}</div>` : ""}
          <p class="guide__cat">${esc(g.category)}</p>
          <h1 class="detail__name">${esc(g.title)}</h1>
          <p class="guide__summary">${esc(g.summary)}</p>
          <dl class="serve guide__facts">
            <div><dt>Time</dt><dd>${esc(g.time)}</dd></div>
            <div><dt>Makes</dt><dd>${esc(g.yield)}</dd></div>
            <div><dt>Keeps</dt><dd>${esc(g.keeps)}</dd></div>
          </dl>
        </header>
        <section class="block" aria-labelledby="gi-h">
          <h2 id="gi-h" class="block__title">What you need</h2>
          <table class="spec"><caption class="visually-hidden">Ingredients and amounts</caption><tbody>${rows}</tbody></table>
        </section>
        <section class="block" aria-labelledby="gs-h">
          <h2 id="gs-h" class="block__title">Method</h2>
          <ol class="steps">${g.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        </section>
        ${guideExtras(key, g)}
        ${g.tips && g.tips.length ? `<section class="block" aria-labelledby="gt-h">
          <h2 id="gt-h" class="block__title">Tips</h2>
          <ul class="tips">${g.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </section>` : ""}
      </article>`;
    window.scrollTo(0, 0);
  }

  /* ---------- my bar ---------- */
  const BAR_KEY = "cl.bar.v1", BAR_CUSTOM_KEY = "cl.bar.custom.v1";
  const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  let barIds = new Set(readJSON(BAR_KEY, []));
  let barCustom = readJSON(BAR_CUSTOM_KEY, []);
  const saveBarLocal = () => { localStorage.setItem(BAR_KEY, JSON.stringify([...barIds])); localStorage.setItem(BAR_CUSTOM_KEY, JSON.stringify(barCustom)); };
  let barPush;
  const saveBar = () => {
    saveBarLocal();
    if (!signedInUser()) return;
    clearTimeout(barPush);
    barPush = setTimeout(() => acct.saveBar([...barIds], barCustom).then((err) => err && toast(err)), 600);
  };
  /* Signing in: the bar in this browser and the bar in your account become one.
     BAR_OWNER_KEY says whose account this browser's bar already mirrors. If it's yours, the account copy wins
     (so a bottle you removed on your phone stays removed); if not, the two are combined and saved back. */
  const BAR_OWNER_KEY = "cl.bar.owner";
  async function syncBar() {
    const u = signedInUser();
    if (!u) return;
    const remote = await acct.loadBar();
    if (!remote || signedInUser() !== u) return;
    const mirrors = localStorage.getItem(BAR_OWNER_KEY) === u.id;
    if (mirrors && !remote.empty) {
      barIds = new Set(remote.ids);
      barCustom = remote.custom;
    } else {
      remote.ids.forEach((id) => barIds.add(id));
      const have = new Set(barCustom.map((x) => x.id));
      remote.custom.forEach((x) => { if (x && x.id && !have.has(x.id)) barCustom.push(x); });
      const err = await acct.saveBar([...barIds], barCustom);
      if (err) return toast(err);
    }
    localStorage.setItem(BAR_OWNER_KEY, u.id);
    saveBarLocal();
    if (currentRoute().view === "bar") renderBar();
  }
  const catalogAll = () => [...BAR_CATALOG, ...barCustom];
  const ownedItems = () => catalogAll().filter((x) => barIds.has(x.id));
  const barRecipes = () => allRecipes().filter((r) => r.ingredients && r.ingredients.length);

  function shelfHTML() {
    const owned = ownedItems().sort((a, b) => BAR_GROUPS.indexOf(a.group) - BAR_GROUPS.indexOf(b.group) || a.name.localeCompare(b.name));
    if (!owned.length) return `<div class="cabinet cabinet--empty"><p>Your shelf is empty. Add bottles below and they will stand here.</p></div>`;
    const per = Math.max(3, Math.floor((main.clientWidth - 64) / 88));
    const rows = [];
    for (let i = 0; i < owned.length; i += per) rows.push(owned.slice(i, i + per));
    return `<div class="cabinet">${rows.map((row) => `<div class="shelf" role="list">${row.map((b) => `
      <button type="button" class="shelf__item" role="listitem" data-bar-toggle="${esc(b.id)}" title="Remove ${esc(b.name)}" aria-label="Remove ${esc(b.name)} from your bar">
        <span class="shelf__art">${bottleSVG(b.look)}</span>
        <span class="shelf__name">${esc(b.name)}</span>
        <span class="shelf__x" aria-hidden="true"><svg class="icon"><use href="#i-x"/></svg></span>
      </button>`).join("")}</div>`).join("")}</div>`;
  }

  function barCard(r, note) {
    return `<li class="card-wrap">
      <a class="card" href="${recipeHref(r.id, true)}" style="--drink:${esc(r.color)}">
        <div class="card__art">${glassSVG(r, { title: false })}</div>
        <div class="card__body">
          <h3 class="card__name">${esc(r.name)}${isRiff(r) ? ` <span class="riff-pill">Riff</span>` : ""}</h3>
          <p class="card__meta">${esc(label(SPIRITS, r.spirit))} · ${esc(label(METHODS, r.method))}${r.source ? ` · ${esc(r.source)}` : ""}</p>
          ${note}
        </div>
      </a>
      ${starBtn(r)}
    </li>`;
  }

  function barResultsHTML() {
    const owned = ownedItems();
    if (!owned.length) return "";
    const rows = barRecipes().map((r) => ({ r, st: barStatus(r, owned) }));
    const exact = rows.filter((x) => !x.st.missing.length && !x.st.swaps.length);
    const swapped = rows.filter((x) => !x.st.missing.length && x.st.swaps.length);
    // Only drinks that already use something you own, most-complete first.
    const near = rows.filter((x) => x.st.missing.length === 1 && x.st.have > 0).sort((a, b) => b.st.have - a.st.have || a.r.name.localeCompare(b.r.name));
    const byName = (a, b) => a.r.name.localeCompare(b.r.name);
    const swapNote = (st) => `<p class="card__note card__note--swap">${st.swaps.map((w) => `${esc(w.via)} for ${esc(w.ing.toLowerCase())}`).join(" · ")}</p>`;
    const grid = (list, noteFn) => list.length ? `<ul class="grid" role="list">${list.map((x) => barCard(x.r, noteFn(x.st))).join("")}</ul>` : "";
    const makeable = exact.length + swapped.length;
    return `
      <section class="barsec" aria-labelledby="can-h">
        <h2 id="can-h" class="barsec__title">You can make <span class="barsec__n">${makeable}</span></h2>
        <p class="note">Based on the bottles above. We assume you have ${BAR_ASSUMED}.</p>
        ${makeable ? grid(exact.sort(byName), () => "") + (swapped.length ? `<h3 class="barsec__sub">Using a swap</h3><p class="note">These work with a bottle standing in for the original. Open the recipe to see how it changes the drink.</p>${grid(swapped.sort(byName), swapNote)}` : "") : `<div class="empty"><h3 class="empty__title">Nothing yet</h3><p>Add a few more bottles, or look at the drinks below that are one ingredient away.</p></div>`}
      </section>
      <section class="barsec" aria-labelledby="near-h">
        <h2 id="near-h" class="barsec__title">One ingredient away <span class="barsec__n">${near.length}</span></h2>
        <p class="note">Each of these needs just one thing you don’t have yet.</p>
        ${near.length ? grid(near, (st) => `<p class="card__note">Needs <strong>${esc(st.missing[0])}</strong>${st.swaps.length ? " · plus a swap" : ""}</p>`) : `<p class="note">Nothing is one ingredient away.</p>`}
      </section>`;
  }

  function barPickerHTML() {
    const q = norm(state.query);
    const items = catalogAll().filter((x) => !q || [x.name, x.kind, x.group].join(" ").toLowerCase().includes(q));
    const groups = [...BAR_GROUPS, "My bottles"].map((g) => ({ g, list: items.filter((x) => (x.custom ? "My bottles" : x.group) === g) })).filter((x) => x.list.length);
    if (!groups.length) return `<div class="empty"><h3 class="empty__title">No bottles match “${esc(state.query)}”</h3><p>Add it yourself below.</p></div>`;
    return groups.map(({ g, list }) => `<details class="bpick" ${q ? "open" : ""}>
      <summary><span>${esc(g)}</span><span class="bpick__n">${list.filter((x) => barIds.has(x.id)).length}/${list.length}</span><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg></summary>
      <ul class="bpick__list" role="list">${list.map((x) => `<li><button type="button" class="bpick__item ${barIds.has(x.id) ? "is-on" : ""}" data-bar-toggle="${esc(x.id)}" aria-pressed="${barIds.has(x.id)}">
        <span class="bpick__art">${bottleSVG(x.look)}</span>
        <span class="bpick__text"><span class="bpick__name">${esc(x.name)}</span><span class="bpick__kind">${esc(x.kind)}</span></span>
        <span class="bpick__tick" aria-hidden="true"></span>
      </button></li>`).join("")}</ul>
    </details>`).join("");
  }

  function renderBar() {
    document.title = "My bar · Cocktail Library";
    const n = barIds.size;
    main.innerHTML = `
      <div class="browse mybar">
        <div class="results__head">
          <h1 class="results__title">My bar</h1>
          <p class="results__count" id="bar-count" aria-live="polite">${n} ${n === 1 ? "bottle" : "bottles"}</p>
          <button type="button" class="btn btn--quiet" data-bar-clear style="margin-left:auto" ${n ? "" : "disabled"}>Clear bar</button>
        </div>
        <p class="note">Tick off what you own and it appears on the shelf. Below it, every drink you can make with it. ${signedInUser() ? "Your bar is saved to your account, so it follows you to any device you sign in on." : `Your bar is saved in this browser${acct ? ". Sign in to keep it in your account" : ""}.`}</p>
        <div id="bar-shelf">${shelfHTML()}</div>
        <section class="barsec" aria-labelledby="add-h">
          <h2 id="add-h" class="barsec__title">Add bottles</h2>
          <div id="bar-picker">${barPickerHTML()}</div>
          <form class="bar-custom" data-bar-custom>
            <h3 class="barsec__sub">Not listed? Type your bottles</h3>
            <p class="bar-custom__help">Write everything you own, separated by commas. Anything on our list is ticked for you; anything else is added as your own bottle. If it might not be on the list, add what kind of ingredient it is after the name, like “Plymouth gin, Maker’s Mark bourbon, Suze bitter aperitif, passion fruit syrup”.</p>
            <label class="visually-hidden" for="bc-text">Bottles</label>
            <textarea id="bc-text" name="text" class="input bar-custom__text" placeholder="Beefeater gin, Aperol, Plymouth sloe gin liqueur, lime juice" required></textarea>
            <div class="bar-custom__actions">
              <button class="btn btn--primary" type="submit">Add to my bar</button>
              <p class="bar-custom__result" id="bc-result" aria-live="polite"></p>
            </div>
          </form>
        </section>
        <div id="bar-results">${barResultsHTML()}</div>
      </div>`;
    // Back from a recipe: return to where you were. Arriving from elsewhere: start at the top.
    window.scrollTo(0, lastView === "detail" ? state.barScroll : 0);
  }
  function refreshBar() {
    const n = barIds.size;
    const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    set("bar-shelf", shelfHTML()); set("bar-results", barResultsHTML());
    const c = document.getElementById("bar-count"); if (c) c.textContent = `${n} ${n === 1 ? "bottle" : "bottles"}`;
    const clr = main.querySelector("[data-bar-clear]"); if (clr) clr.disabled = !n;
    main.querySelectorAll(".bpick__item").forEach((b) => { const on = barIds.has(b.dataset.barToggle); b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    main.querySelectorAll(".bpick").forEach((d) => {
      const nn = d.querySelectorAll(".bpick__item.is-on").length; d.querySelector(".bpick__n").textContent = `${nn}/${d.querySelectorAll(".bpick__item").length}`;
    });
  }
  main.addEventListener("click", (e) => {
    const tg = e.target.closest("[data-bar-toggle]");
    if (tg) { const id = tg.dataset.barToggle; barIds.has(id) ? barIds.delete(id) : barIds.add(id); saveBar(); return refreshBar(); }
    if (e.target.closest("[data-bar-clear]")) { if (confirm("Remove every bottle from your bar?")) { barIds.clear(); saveBar(); refreshBar(); } }
  });
  main.addEventListener("submit", (e) => {
    if (!e.target.matches("[data-bar-custom]")) return;
    e.preventDefault();
    const f = e.target.elements;
    const names = f.text.value.split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);
    if (!names.length) return;
    const matched = [], created = [];
    for (const text of names) {
      const hit = matchCatalog(text, BAR_CATALOG);
      if (hit) { barIds.add(hit.id); matched.push(hit.name); continue; }
      const id = "custom-" + Date.now().toString(36) + "-" + created.length;
      barCustom.push({ id, name: text, group: "My bottles", custom: true, kind: "Added by you", provides: providesFor(text),
        look: { shape: "tall", fill: "#d9d4c4", label: "#3a4a5a", cap: "#2b2b2b" } });
      barIds.add(id); created.push(text);
    }
    saveBar(); f.text.value = "";
    document.getElementById("bar-picker").innerHTML = barPickerHTML();
    refreshBar();
    const res = document.getElementById("bc-result");
    if (res) res.innerHTML = `<strong>${matched.length + created.length} added.</strong> ${matched.length ? `Matched from the list: ${esc(matched.join(", "))}. ` : ""}${created.length ? `Added as your own: ${esc(created.join(", "))}.` : ""}`;
  });
  let barResize;
  window.addEventListener("resize", () => { clearTimeout(barResize); barResize = setTimeout(() => { if (currentRoute().view === "bar") refreshBar(); }, 200); });

  /* ---------- admin sign-in ---------- */
  /* This check runs in the browser, so it only keeps casual visitors out of the admin page.
     What actually protects the live site is the GitHub key: without it nothing can be published. */
  function renderLogin() {
    document.title = "Admin sign in · Cocktail Library";
    main.innerHTML = `
      <div class="login">
        <h1 class="login__title">Admin sign in</h1>
        <p class="login__lede">Sign in to add recipes and publish them to the live site.</p>
        <form class="login__form" data-login-form novalidate>
          <div class="field">
            <label class="field__label" for="l-user">Username</label>
            <input id="l-user" class="input" name="user" autocomplete="username" required>
          </div>
          <div class="field">
            <label class="field__label" for="l-pass">Password</label>
            <input id="l-pass" class="input" name="pass" type="password" autocomplete="current-password" required>
          </div>
          <p class="field__error" id="e-login" role="alert" hidden>That username and password don’t match.</p>
          <button class="btn btn--primary" type="submit">Sign in</button>
          <a class="login__back" href="${LIVE_PAGE}">Back to the live site</a>
        </form>
      </div>`;
    main.querySelector("#l-user").focus();
  }

  /* ---------- GitHub publishing ---------- */
  const token = () => localStorage.getItem(TOKEN_KEY) || "";
  const API = `https://api.github.com/repos/${REPO.owner}/${REPO.name}/contents/${REPO.path}`;
  const toB64 = (text) => {
    const bytes = new TextEncoder().encode(text);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  };
  const fromB64 = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));
  class GitHubError extends Error {}
  async function gh(method, body, key = token()) {
    let res;
    try {
      res = await fetch(method === "GET" ? `${API}?ref=${REPO.branch}&t=${Date.now()}` : API, {
        method,
        headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${key}`, ...(body ? { "Content-Type": "application/json" } : {}) },
        body: body ? JSON.stringify(body) : undefined,
        cache: "no-store",
      });
    } catch {
      throw new GitHubError("Couldn’t reach GitHub. Check your internet connection and try again.");
    }
    if (res.ok) return res.json();
    if (method === "GET" && res.status === 404) return null;
    if (res.status === 401) throw new GitHubError("GitHub didn’t accept the key. It may have expired: make a new one on the GitHub key page.");
    if (res.status === 403 || res.status === 404) throw new GitHubError("This key can’t change the Cocktail-Library repository. Check it has Contents: Read and write for that repository.");
    if (res.status === 409) throw Object.assign(new GitHubError("conflict"), { conflict: true });
    throw new GitHubError(`GitHub said no (error ${res.status}). Try again in a minute.`);
  }
  async function readLive(key) {
    const file = await gh("GET", null, key);
    if (!file) return { list: [], sha: undefined };
    const text = fromB64(file.content);
    const list = JSON.parse(text.slice(text.indexOf("["), text.lastIndexOf("]") + 1) || "[]");
    return { list, sha: file.sha };
  }
  const strip = ({ published, ...r }) => r;
  /* Read the newest file, apply the change, write it back. If someone else saved in between, retry once. */
  async function changeLive(change, message, tries = 2) {
    const { list, sha } = await readLive();
    const next = change(list.filter((r) => r && r.id)).map(strip);
    const text = `/* Recipes published from the admin page. The admin page rewrites this file; edit recipes there. */\nconst PUBLISHED_RECIPES = ${JSON.stringify(next, null, 2)};\n`;
    try {
      await gh("PUT", { message, content: toB64(text), branch: REPO.branch, ...(sha ? { sha } : {}) });
    } catch (err) {
      if (err.conflict && tries > 1) return changeLive(change, message, tries - 1);
      throw err.conflict ? new GitHubError("Someone else saved at the same time. Try again.") : err;
    }
    live = next.map((r) => tidy(r, true));
    localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify({ at: Date.now(), list: next }));
  }
  async function refreshLive() {
    if (!token()) return;
    try {
      const { list } = await readLive();
      live = list.map((r) => tidy(r, true));
      localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify({ at: Date.now(), list }));
      drafts = drafts.filter((d) => !live.some((l) => l.id === d.id));
      if (!["new", "edit", "github"].includes(currentRoute().view)) route();
    } catch (err) {
      showStatus(err.message, true);
    }
  }

  const statusEl = document.querySelector("[data-gh-status]");
  let statusTimer;
  function showStatus(msg, isError = false) {
    if (!statusEl) return;
    clearTimeout(statusTimer);
    statusEl.textContent = msg;
    statusEl.classList.toggle("is-error", isError);
    statusEl.hidden = !msg;
    if (msg && !isError) statusTimer = setTimeout(() => (statusEl.hidden = true), 6000);
  }
  /* Runs an action that writes to GitHub, with the button showing progress. */
  async function withGitHub(button, busyText, action) {
    if (!token()) { location.hash = "#/github"; return false; }
    const label = button?.innerHTML;
    if (button) { button.disabled = true; button.textContent = busyText; }
    try {
      await action();
      return true;
    } catch (err) {
      showStatus(err.message || "Something went wrong.", true);
      if (button && button.isConnected) { button.disabled = false; button.innerHTML = label; }
      return false;
    }
  }
  function publishRecipe(rec, button) {
    withGitHub(button, "Publishing…", async () => {
      await changeLive((list) => [strip(rec), ...list.filter((x) => x.id !== rec.id)], `Publish ${rec.name}`);
      drafts = drafts.filter((x) => x.id !== rec.id);
      saveDrafts();
      location.href = liveUrl(rec.id);
    });
  }

  function renderGitHub() {
    document.title = "Connect GitHub · Cocktail Library";
    const has = !!token();
    main.innerHTML = `
      <div class="login login--wide">
        <a class="back" href="#/"><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg>All recipes</a>
        <h1 class="login__title">${has ? "GitHub is connected" : "Connect GitHub"}</h1>
        <p class="login__lede">${has
          ? "Publishing saves straight to your Cocktail-Library repository. The live site updates about a minute later."
          : "Publishing saves to your Cocktail-Library repository on GitHub. To allow that, this browser needs a key from GitHub. You only do this once per browser."}</p>
        ${has ? "" : `<ol class="gh-steps">
          <li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub’s new key page</a> (signed in as ${esc(REPO.owner)}).</li>
          <li>Name it <strong>Cocktail Library admin</strong> and pick an expiration date.</li>
          <li>Under <strong>Repository access</strong>, choose <strong>Only select repositories</strong> and pick <strong>${esc(REPO.name)}</strong>.</li>
          <li>Under <strong>Permissions</strong>, add <strong>Contents</strong> and set it to <strong>Read and write</strong>.</li>
          <li>Click <strong>Generate token</strong>, copy it, and paste it below.</li>
        </ol>`}
        <form class="login__form" data-gh-form novalidate>
          ${has ? "" : `<div class="field">
            <label class="field__label" for="gh-token">GitHub key</label>
            <input id="gh-token" class="input" name="token" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…">
          </div>`}
          <p class="field__error" id="e-gh" role="alert" hidden></p>
          ${has
            ? `<button class="btn btn--quiet" type="button" data-gh-forget>Disconnect this browser</button>`
            : `<button class="btn btn--primary" type="submit">Connect</button>`}
        </form>
        <p class="gh-note">The key is saved only in this browser. Treat it like a password: anyone with it can change your recipes. You can delete it on GitHub at any time.</p>
      </div>`;
    window.scrollTo(0, 0);
    main.querySelector("#gh-token")?.focus();
  }

  function syncAdminBar() {
    document.querySelectorAll("[data-admin-only]").forEach((el) => (el.hidden = !signedIn()));
    const link = document.querySelector("[data-gh-link]");
    if (link) {
      link.textContent = token() ? "GitHub connected" : "Connect GitHub";
      link.classList.toggle("is-warn", !token());
    }
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-sign-out]")) { sessionStorage.removeItem(AUTH_KEY); syncAdminBar(); location.hash = "#/"; route(); }
  });

  /* ---------- events (delegated) ---------- */
  main.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-open-filters]")) { state.filtersOpen = true; rerenderList(); main.querySelector(".filters__close")?.focus(); return; }
    if (t.closest("[data-close-filters]")) { state.filtersOpen = false; rerenderList(); main.querySelector("[data-open-filters]")?.focus(); return; }
    if (t.closest("[data-clear]")) {
      clearFilters();
      state.query = ""; searchInput.value = "";
      return rerenderList();
    }
    if (t.closest("[data-clear-guide]")) { state.query = ""; searchInput.value = ""; return route(); }
    const rmIng = t.closest("[data-ing-remove]");
    if (rmIng) { state.ingredients.delete(rmIng.dataset.ingRemove); return rerenderList(); }
    const unit = t.closest("[data-unit]");
    if (unit) {
      state.unit = unit.dataset.unit;
      localStorage.setItem(UNIT_KEY, state.unit);
      const spec = main.querySelector(".spec tbody");
      const r = findRecipe(currentRoute().id);
      if (spec && r) spec.innerHTML = specRows(r);
      main.querySelectorAll("[data-unit]").forEach((b) => { const on = b.dataset.unit === state.unit; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      return;
    }
    const show = t.closest("[data-show-bottle]");
    if (show) {
      const item = document.getElementById(`bottle-${show.dataset.showBottle}`);
      if (item) {
        const d = item.querySelector("details");
        if (d) d.open = true;
        // Glide (slow in, slow out) to the bottle, stopping short of the sticky header, then flash it.
        const margin = parseFloat(getComputedStyle(item).scrollMarginTop) || 0;
        const maxTop = document.documentElement.scrollHeight - window.innerHeight;
        const top = Math.max(0, Math.min(maxTop, item.getBoundingClientRect().top + window.scrollY - margin));
        const flash = () => { item.classList.remove("is-flash"); void item.offsetWidth; item.classList.add("is-flash"); };
        animateScrollTo(top, matchMedia("(prefers-reduced-motion: reduce)").matches, flash);
      }
      return;
    }
    const flav = t.closest("[data-search]");
    if (flav) {
      clearFilters();
      state.query = flav.dataset.search; searchInput.value = state.query;
      state.listScroll = 0;
      location.hash = "#/";
      return;
    }
    const goto = t.closest("[data-goto-filter]");
    if (goto) {
      const [key, val] = goto.dataset.gotoFilter.split(":");
      clearFilters();
      state.query = ""; searchInput.value = "";
      if (key === "easy") state.easy = true; else state[key].add(val);
      state.listScroll = 0;
      location.hash = "#/";
      return;
    }
    const del = t.closest("[data-delete]");
    if (del) {
      if (del.dataset.armed !== "1") {
        del.dataset.armed = "1";
        del.lastChild.textContent = "Tap again to delete";
        del.classList.add("is-armed");
        setTimeout(() => { if (del.isConnected) { del.dataset.armed = ""; del.lastChild.textContent = "Delete"; del.classList.remove("is-armed"); } }, 4000);
        return;
      }
      const id = del.dataset.delete;
      const r = findRecipe(id);
      if (r && r.published) {
        withGitHub(del, "Deleting…", async () => {
          await changeLive((list) => list.filter((x) => x.id !== id), `Delete ${r.name}`);
          showStatus(`${r.name} was deleted. The live site updates in about a minute.`);
          location.hash = "#/";
        });
      } else {
        drafts = drafts.filter((x) => x.id !== id);
        saveDrafts();
        location.hash = "#/";
      }
      return;
    }
    const pub = t.closest("[data-publish]");
    if (pub) {
      const r = findRecipe(pub.dataset.publish);
      if (r) publishRecipe({ ...r, updated: Date.now() }, pub);
      return;
    }
    const unpub = t.closest("[data-unpublish]");
    if (unpub) {
      const r = findRecipe(unpub.dataset.unpublish);
      if (r) withGitHub(unpub, "Unpublishing…", async () => {
        await changeLive((list) => list.filter((x) => x.id !== r.id), `Unpublish ${r.name}`);
        drafts = [{ ...r, published: false }, ...drafts.filter((x) => x.id !== r.id)];
        saveDrafts();
        showStatus(`${r.name} is a draft again. It leaves the live site in about a minute.`);
        route();
      });
      return;
    }
    if (t.closest("[data-gh-forget]")) {
      localStorage.removeItem(TOKEN_KEY);
      syncAdminBar();
      renderGitHub();
      return;
    }
    const copy = t.closest("[data-copy-link]");
    if (copy) {
      const done = () => { copy.querySelector("span").textContent = "Link copied"; setTimeout(() => copy.isConnected && (copy.querySelector("span").textContent = "Copy link"), 2000); };
      // Share the public page, never the admin one.
      navigator.clipboard?.writeText(location.href.replace(/\/admin\/(index\.html)?(?=#|$)/, "/").replace(/\?from=bar\b/, "")).then(done, done);
    }
  });

  main.addEventListener("change", (e) => {
    const f = e.target.closest("[data-facet]");
    if (f) { toggle(state[f.dataset.facet], f.value); return rerenderList(f); }
    if (e.target.matches("[data-easy]")) { state.easy = e.target.checked; return rerenderList(); }
    if (e.target.matches("[data-sort]")) { state.sort = e.target.value; rerenderList(); }
  });
  main.addEventListener("submit", (e) => {
    if (e.target.matches("[data-login-form]")) {
      e.preventDefault();
      const f = e.target.elements;
      const ok = f.user.value.trim() === "admin" && f.pass.value === "admin";
      main.querySelector("#e-login").hidden = ok;
      if (!ok) { f.pass.value = ""; f.pass.focus(); return; }
      sessionStorage.setItem(AUTH_KEY, "1");
      syncAdminBar();
      if (!token()) location.hash = "#/github";
      route();
      refreshLive();
      return;
    }
    if (e.target.matches("[data-gh-form]")) {
      e.preventDefault();
      const key = e.target.elements.token.value.trim();
      const err = main.querySelector("#e-gh");
      const btn = e.target.querySelector('[type="submit"]');
      if (!key) { err.textContent = "Paste the key from GitHub first."; err.hidden = false; return; }
      btn.disabled = true; btn.textContent = "Checking…";
      readLive(key).then(() => {
        localStorage.setItem(TOKEN_KEY, key);
        syncAdminBar();
        showStatus("GitHub is connected. Publish now updates the live site.");
        location.hash = "#/";
        refreshLive();
      }, (x) => {
        err.textContent = x.message; err.hidden = false;
        btn.disabled = false; btn.textContent = "Connect";
      });
      return;
    }
    if (!e.target.matches("[data-ing-form]")) return;
    e.preventDefault();
    const v = norm(e.target.querySelector("input").value);
    if (v) state.ingredients.add(v);
    rerenderList();
    main.querySelector("#ing-input")?.focus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.filtersOpen) {
      state.filtersOpen = false; rerenderList(); main.querySelector("[data-open-filters]")?.focus();
    }
    if (e.key === "/" && document.activeElement === document.body) { e.preventDefault(); searchInput.focus(); }
  });

  /* ---------- the die: pick a random drink from the list on screen ---------- */
  const dieBtn = document.getElementById("die");
  const dieLive = Object.assign(document.createElement("p"), { className: "visually-hidden" });
  dieLive.setAttribute("aria-live", "polite");
  document.body.appendChild(dieLive);
  let lastRoll = null, glowTimer;
  /* Our own eased scroll: longer trips take longer, and it always animates (unless motion is reduced). */
  let scrollRaf;
  function animateScrollTo(target, instant, onDone) {
    cancelAnimationFrame(scrollRaf);
    const from = window.scrollY, dist = target - from;
    if (instant || Math.abs(dist) < 4) { window.scrollTo({ top: target, behavior: "instant" }); if (onDone) onDone(); return; }
    const dur = Math.min(2000, Math.max(1000, Math.abs(dist) * 1.1));
    const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);   // smootherstep: slow in, slow out
    // While gliding, drop the effects that repaint every frame (header blur, hover lifts) so the motion stays smooth.
    document.body.classList.add("is-gliding");
    document.body.appendChild(glideShield);
    let t0 = null;
    const step = (now) => {
      if (t0 === null) t0 = now;   // start on the first painted frame, so there is no jump at the start
      const t = Math.min(1, (now - t0) / dur);
      window.scrollTo({ top: Math.round(from + dist * ease(t)), behavior: "instant" });
      if (t < 1) scrollRaf = requestAnimationFrame(step);
      else { endGlide(); if (onDone) onDone(); }
    };
    scrollRaf = requestAnimationFrame(step);
  }
  const glideShield = Object.assign(document.createElement("div"), { className: "glide-shield" });
  glideShield.setAttribute("aria-hidden", "true");
  const endGlide = () => { document.body.classList.remove("is-gliding"); glideShield.remove(); };
  // Grabbing the page (wheel, touch, keys) stops the glide so it never fights you.
  const stopGlide = () => { cancelAnimationFrame(scrollRaf); endGlide(); };
  ["wheel", "touchstart", "keydown"].forEach((ev) => window.addEventListener(ev, stopGlide, { passive: true }));
  function pickFromList() {
    const list = filtered();
    if (!list.length) { dieLive.textContent = "No drinks to roll. Clear your filters first."; return; }
    const pool = list.length > 1 ? list.filter((r) => r.id !== lastRoll) : list;
    const r = pool[Math.floor(Math.random() * pool.length)];
    const el = [...main.querySelectorAll("[data-recipe-id]")].find((x) => x.dataset.recipeId === r.id);
    if (!el) return;
    lastRoll = r.id;
    main.querySelectorAll(".is-picked").forEach((x) => x.classList.remove("is-picked"));
    clearTimeout(glowTimer);
    const rect = el.getBoundingClientRect();
    const target = Math.max(0, Math.round(window.scrollY + rect.top - (window.innerHeight - rect.height) / 2));
    // The user asked for the roll to animate, and it only runs when they click the die, so it ignores reduced-motion.
    animateScrollTo(target, false);
    el.classList.add("is-picked");
    glowTimer = setTimeout(() => el.classList.remove("is-picked"), 5000);
    dieLive.textContent = `You rolled ${r.name}.`;
  }
  dieBtn.addEventListener("click", () => {
    dieBtn.classList.remove("is-rolling"); void dieBtn.offsetWidth; dieBtn.classList.add("is-rolling");
    const onList = currentRoute().view === "list" && (!ADMIN || signedIn());
    if (!onList) location.hash = "#/";
    let tries = 0;
    const go = () => {
      if (main.querySelector("[data-recipe-id]") || tries++ > 15) return pickFromList();
      setTimeout(go, 100);
    };
    setTimeout(go, onList ? 650 : 750);
  });

  let searchTimer;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchInput.value;
      const r = currentRoute();
      if (r.view === "list") rerenderList(searchInput);
      else if (r.view === "bar") { const p = document.getElementById("bar-picker"); if (p) p.innerHTML = barPickerHTML(); }
      else if (r.section === "bar") location.hash = "#/bar";   // a recipe opened from My bar: search bottles back on My bar
      else if (r.section !== "recipes") {
        // Search stays inside the section you're in: a guide goes back to its filtered list.
        if (r.view === "guide") location.hash = `#/${r.section}`; else renderGuides(r.section);
      } else { state.listScroll = 0; location.hash = "#/"; }
    }, 120);
  });

  function toggle(set, v) { set.has(v) ? set.delete(v) : set.add(v); }
  function rerenderList(focusEl) {
    state.listScroll = window.scrollY;
    const id = focusEl && focusEl.id;
    const facet = focusEl && focusEl.dataset && focusEl.dataset.facet ? `[data-facet="${focusEl.dataset.facet}"][value="${focusEl.value}"]` : null;
    renderList();
    if (facet) main.querySelector(facet)?.focus();
    else if (id && id !== "search") document.getElementById(id)?.focus();
    document.body.classList.toggle("no-scroll", state.filtersOpen);
  }

  /* ---------- account ---------- */
  const acctBtn = document.getElementById("acct-btn");
  const acctDlg = document.getElementById("acct");
  const acctBody = document.getElementById("acct-body");
  const starredTab = document.querySelector('[data-section="starred"]');
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function toast(msg) {
    if (!toastEl || !msg) return;
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastEl.hidden = true; }, 6000);
  }
  const GITHUB_MARK = `<svg class="icon icon--brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.6.6-3.2-1.2-3.2-1.2-.4-1.1-1-1.4-1-1.4-.9-.6 0-.6 0-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.3-1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.6 1 2.6 0 3.7-2.2 4.5-4.3 4.7.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5Z"/></svg>`;
  const GOOGLE_MARK = `<svg class="icon icon--brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6Z"/></svg>`;

  function acctBodyHTML(why) {
    const u = signedInUser();
    const close = `<button type="button" class="icon-btn acct__close" data-acct-close aria-label="Close"><svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button>`;
    if (u) {
      const n = acct.starred().length;
      return `${close}
        <h2 class="acct__title" id="acct-title">Your account</h2>
        <p class="acct__who">Signed in as <strong>${esc(acct.name())}</strong>${acct.email() && acct.email() !== acct.name() ? `<br><span>${esc(acct.email())}</span>` : ""}</p>
        <div class="acct__actions">
          <a class="btn btn--quiet" href="#/starred" data-acct-close>${starIcon}Starred drinks<span class="acct__n">${n}</span></a>
          <a class="btn btn--quiet" href="#/bar" data-acct-close>My bar</a>
          <button type="button" class="btn btn--quiet" data-auth-out>Sign out</button>
        </div>`;
    }
    // Only offer the sign-in methods that are switched on in Supabase.
    const on = acct.providers();
    const social = [
      on.github ? `<button type="button" class="btn btn--quiet acct__provider" data-auth="github">${GITHUB_MARK}Continue with GitHub</button>` : "",
      on.google ? `<button type="button" class="btn btn--quiet acct__provider" data-auth="google">${GOOGLE_MARK}Continue with Google</button>` : "",
    ].join("");
    return `${close}
      <h2 class="acct__title" id="acct-title">Sign in</h2>
      <p class="acct__why">${esc(why || "Star drinks, keep your own notes, and take My bar to any device.")}</p>
      ${social ? `<div class="acct__actions">${social}</div>
      ${on.email ? `<p class="acct__or"><span>or</span></p>` : ""}` : ""}
      ${on.email ? `<form class="acct__email" data-auth-email>
        <label class="field__label" for="acct-email">Email</label>
        <input id="acct-email" name="email" class="input" type="email" autocomplete="email" placeholder="you@example.com" required>
        <button class="btn btn--primary" type="submit">Email me a sign-in link</button>
      </form>` : ""}
      ${!social && !on.email ? `<p class="note">Signing in isn’t open yet. Check back soon.</p>` : ""}
      <p class="acct__status" id="acct-status" aria-live="polite"></p>`;
  }
  async function openAccount(why) {
    if (!acct) return;
    await acct.providersReady;
    acctBody.innerHTML = acctBodyHTML(why);
    if (!acctDlg.open) acctDlg.showModal();
  }
  function syncAccountUI() {
    if (!acct || !acctBtn) return;
    const u = signedInUser();
    acctBtn.hidden = false;
    if (starredTab) starredTab.hidden = !u;
    acctBtn.classList.toggle("is-in", !!u);
    acctBtn.innerHTML = u ? `<span class="acct-btn__initial" aria-hidden="true">${esc((acct.name()[0] || "?").toUpperCase())}</span>` : `<svg class="icon" aria-hidden="true"><use href="#i-user"/></svg><span class="acct-btn__label">Sign in</span>`;
    acctBtn.setAttribute("aria-label", u ? `Your account: ${acct.name()}` : "Sign in");
    acctBtn.title = u ? `Signed in as ${acct.name()}` : "Sign in";
  }
  /* Stars change in place, so a click doesn't redraw the page under you. */
  function syncStars() {
    document.querySelectorAll("[data-star]").forEach((b) => {
      const on = acct.isStarred(b.dataset.star);
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
      const lab = b.querySelector("[data-star-label]");
      if (lab) lab.textContent = on ? "Starred" : "Star";
      else { b.setAttribute("aria-label", `${on ? "Unstar" : "Star"} ${b.dataset.starName}`); b.title = on ? "Starred" : "Star this drink"; }
    });
  }
  if (acct) {
    let lastUser = null, lastLoading = acct.loading();
    acct.onChange(() => {
      const u = signedInUser();
      const who = u ? u.id : null;
      const switched = who !== lastUser || acct.loading() !== lastLoading;
      lastUser = who; lastLoading = acct.loading();
      syncAccountUI();
      syncStars();
      if (acctDlg.open && switched) acctBody.innerHTML = acctBodyHTML();
      const err = acct.takeError(); if (err) toast(err);
      if (!switched) return;
      if (u && !acct.loading()) syncBar();
      // Redraw the pages that show account things; leave the others alone.
      const v = currentRoute().view;
      if (v === "starred" || v === "detail" || v === "bar") { const y = window.scrollY; route(); window.scrollTo(0, y); }
    });
    syncAccountUI();
    acctBtn.addEventListener("click", () => openAccount());
    acctDlg.addEventListener("click", async (e) => {
      if (e.target === acctDlg || e.target.closest("[data-acct-close]")) { acctDlg.close(); return; }
      const p = e.target.closest("[data-auth]");
      if (p) {
        p.disabled = true;
        const err = await acct.signInWith(p.dataset.auth);   // on success the page leaves for GitHub or Google
        if (err) { p.disabled = false; document.getElementById("acct-status").textContent = err; }
        return;
      }
      if (e.target.closest("[data-auth-out]")) {
        const err = await acct.signOut();
        if (err) toast(err); else { localStorage.removeItem(BAR_OWNER_KEY); acctDlg.close(); toast("Signed out. Your bar stays in this browser."); }
      }
    });
    acctDlg.addEventListener("submit", async (e) => {
      if (!e.target.matches("[data-auth-email]")) return;
      e.preventDefault();
      const f = e.target, btn = f.querySelector("button"), status = document.getElementById("acct-status");
      const email = f.elements.email.value.trim();
      btn.disabled = true; status.textContent = "Sending…"; status.classList.remove("is-error");
      const err = await acct.emailLink(email);
      btn.disabled = false;
      status.textContent = err || `Check ${email} for a sign-in link, and open it in this browser.`;
      status.classList.toggle("is-error", !!err);
    });
    main.addEventListener("click", async (e) => {
      const opener = e.target.closest("[data-acct-open]");
      if (opener) return openAccount(opener.dataset.acctOpen || undefined);
      const b = e.target.closest("[data-star]");
      if (!b) return;
      e.preventDefault();
      if (!signedInUser()) return openAccount("Sign in to star drinks and find them again on any device.");
      const err = await acct.toggleStar(b.dataset.star);
      if (err) toast(err);
      else if (currentRoute().view === "starred" && !acct.isStarred(b.dataset.star)) { const y = window.scrollY; renderStarred(); window.scrollTo(0, y); }
    });
    let noteTimer;
    main.addEventListener("input", (e) => {
      const t = e.target.closest("[data-my-note]");
      if (!t) return;
      const status = document.getElementById("mn-status");
      if (status) { status.textContent = "Saving…"; status.classList.remove("is-error"); }
      clearTimeout(noteTimer);
      noteTimer = setTimeout(async () => {
        const err = await acct.saveNote(t.dataset.myNote, t.value);
        if (status) { status.textContent = err || "Saved. Only you can see these."; status.classList.toggle("is-error", !!err); }
      }, 700);
    });
  }

  /* ---------- routing ---------- */
  function currentRoute() {
    const h = location.hash.replace(/^#/, "") || "/";
    const [path, qs] = h.split("?");
    const params = new URLSearchParams(qs || "");
    let m;
    if ((m = path.match(/^\/(techniques|prep)\/(.+)$/))) return { view: "guide", section: m[1], id: decodeURIComponent(m[2]), recipe: params.get("recipe") };
    if ((m = path.match(/^\/(techniques|prep)\/?$/))) return { view: "guides", section: m[1] };
    if ((m = path.match(/^\/recipe\/(.+)$/))) return { view: "detail", section: params.get("from") === "bar" ? "bar" : "recipes", id: decodeURIComponent(m[1]) };
    if ((m = path.match(/^\/edit\/(.+)$/))) return { view: "edit", section: "recipes", id: decodeURIComponent(m[1]) };
    if (path === "/bar") return { view: "bar", section: "bar" };
    // Starred belongs with Recipes (a search from it searches recipes), but lights up its own tab.
    if (path === "/starred") return { view: "starred", section: "recipes", nav: "starred" };
    if (path === "/new") return { view: "new", section: "recipes", from: params.get("from") };
    if (path === "/github") return { view: "github", section: "recipes" };
    return { view: "list", section: "recipes" };
  }
  let lastView = null;
  let lastSection = "recipes";
  function route() {
    const r = currentRoute();
    if (r.section !== lastSection) {
      // A search belongs to the section it was typed in.
      state.query = ""; searchInput.value = "";
      lastSection = r.section;
    }
    document.querySelectorAll("[data-section]").forEach((a) => {
      if (a.dataset.section === (r.nav || r.section)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    setPlaceholder();
    const go = () => {
      state.filtersOpen = false;
      document.body.classList.remove("no-scroll");
      if (ADMIN && !signedIn()) renderLogin();
      else if (!ADMIN && ["new", "edit", "github"].includes(r.view)) renderNotFound();
      else if (r.view === "github") renderGitHub();
      else if (r.view === "bar") renderBar();
      else if (r.view === "starred") renderStarred();
      else if (r.view === "guides") renderGuides(r.section);
      else if (r.view === "guide") renderGuide(r.section, r.id, r.recipe);
      else if (r.view === "detail") renderDetail(r.id);
      else if (r.view === "edit") renderForm(r.id);
      else if (r.view === "new") renderForm(null, r.from);
      else renderList();
      document.body.dataset.view = r.view;
    };
    if (lastView === "list" && r.view !== "list") state.listScroll = window.scrollY;
    if (lastView === "bar" && r.view !== "bar") state.barScroll = window.scrollY;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animate = document.startViewTransition && !reduce && lastView !== null && (lastView === "list") !== (r.view === "list");
    if (animate) document.startViewTransition(go); else go();
    if (lastView !== null && r.view !== "list") main.focus({ preventScroll: true });
    lastView = r.view;
  }
  const narrow = matchMedia("(max-width: 560px)");
  const setPlaceholder = () => {
    const sec = SECTIONS[lastSection];
    searchInput.placeholder = sec ? sec.placeholder : narrow.matches ? "Search drinks" : "Search drinks, ingredients, flavours";
    searchInput.setAttribute("aria-label", sec ? `Search ${sec.title.toLowerCase()}` : "Search recipes");
  };
  narrow.addEventListener("change", setPlaceholder);
  setPlaceholder();
  syncAdminBar();
  window.addEventListener("hashchange", route);
  route();
  if (ADMIN && signedIn()) refreshLive();
})();

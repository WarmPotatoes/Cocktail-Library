# Setting up accounts

The site's code is ready. These steps are done once, in the Supabase, GitHub and Google
dashboards. Nothing here needs to go in the code.

Supabase project: `https://xtyylhqigafofkrmhznm.supabase.co`
Live site: `https://warmpotatoes.github.io/Cocktail-Library/`

## 1. Create the tables (2 minutes)

1. In Supabase, open **SQL Editor → New query**.
2. Paste everything from [`schema.sql`](schema.sql) and click **Run**.
3. Open **Table Editor**. You should see `stars`, `notes` and `bars`, each marked with RLS turned on.

## 2. Tell Supabase where the site lives (1 minute)

**Authentication → URL Configuration**

- **Site URL:** `https://warmpotatoes.github.io/Cocktail-Library/`
- **Redirect URLs:** add both of these:
  - `https://warmpotatoes.github.io/Cocktail-Library/`
  - `http://localhost:5173/` (so sign-in also works while testing on your computer)

Sign-in only ever sends people back to an address on this list.

## 3. Email sign-in

This already works: **Authentication → Sign In / Providers → Email** is on by default.
People type their email, get a link and click it. The link has to be opened in the same
browser they asked for it in.

Supabase's built-in email sender only sends a few emails an hour. That's fine to start with.
If lots of people sign up, add your own email service under **Authentication → Emails → SMTP Settings**.

## 4. GitHub sign-in (5 minutes)

1. Go to **github.com → Settings → Developer settings → OAuth Apps → New OAuth App**.
2. Fill in:
   - **Application name:** Cocktail Library
   - **Homepage URL:** `https://warmpotatoes.github.io/Cocktail-Library/`
   - **Authorization callback URL:** `https://xtyylhqigafofkrmhznm.supabase.co/auth/v1/callback`
3. Click **Register application**, then **Generate a new client secret**.
4. In Supabase, open **Authentication → Sign In / Providers → GitHub**, turn it on, and paste
   the **Client ID** and **Client secret**. Save.

## 5. Google sign-in (10 minutes)

1. Go to **console.cloud.google.com** and create a project (any name, e.g. Cocktail Library).
2. **APIs & Services → OAuth consent screen** (now called **Google Auth Platform**):
   choose **External**, give the app name and your support email, and save.
   Under **Audience**, click **Publish app** so anyone can sign in, not just test users.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - **Application type:** Web application
   - **Authorized JavaScript origins:** `https://warmpotatoes.github.io`
   - **Authorized redirect URIs:** `https://xtyylhqigafofkrmhznm.supabase.co/auth/v1/callback`
4. Copy the **Client ID** and **Client secret**.
5. In Supabase, open **Authentication → Sign In / Providers → Google**, turn it on, and paste
   them in. Save.

## Keep private

Never put the **secret key** (`sb_secret_…`), the database password, or the GitHub or Google
client secrets in the site's code. They only go into the Supabase dashboard.
The publishable key in `js/account.js` is meant to be public.

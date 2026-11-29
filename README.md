# Akola Hamdard (अकोला हमदर्द) – News Portal

A responsive news website where an editor logs in, writes a news post (title, subtitle, image, reporter, auto date/time, description), and publishes it for the public instantly.

## Files
| File | Purpose |
|---|---|
| `index.html` | Homepage: hero, latest news (category tabs), About, Vision, Mission, Team, Contact, Address |
| `latest.html` | Blog-style "All News" page: featured story, search, category filter, load more |
| `news.html` | Single news page (`news.html?id=...`): title, subtitle, image, reporter, date/time, details, previous news |
| `admin.html` | Editor dashboard: login, create / edit / hide / delete posts, live preview |
| `style.css` | Shared design (yellow + dark red, responsive, dark mode) |
| `app.js` | Shared header/footer, categories, loads news from the database |
| `config.js` | **You edit this**: your Supabase URL and anon key |
| `posts.json` | Empty fallback list (leave as `[]`) |
| `images/` | Optional: put news photos here and use `images/name.jpg` as the image URL |
| `SETUP.md` | Same setup in Hindi |

## Step 1. Create the database (Supabase, free)
1. Go to supabase.com, sign up, click **New project**. Name it `akola-hamdard`, set a database password, choose the nearest region, create. Wait 1–2 minutes.
2. Open **SQL Editor → New query**, paste the SQL below, click **Run**.

```sql
create table public.posts(
 id uuid primary key default gen_random_uuid(),
 dt timestamptz not null default now(),
 cat text not null default 'local',
 title text not null,
 subtitle text,
 rep text not null,
 cap text,
 body text not null,
 img text,
 published boolean not null default true
);
alter table public.posts enable row level security;
create policy "anon read published" on public.posts for select to anon using (published);
create policy "admin all" on public.posts for all to authenticated using (true) with check (true);

insert into storage.buckets (id,name,public) values ('news-images','news-images',true) on conflict do nothing;
create policy "img public read" on storage.objects for select using (bucket_id='news-images');
create policy "img admin insert" on storage.objects for insert to authenticated with check (bucket_id='news-images');
create policy "img admin delete" on storage.objects for delete to authenticated using (bucket_id='news-images');
```

## Step 2. Create the editor account (important for security)
1. **Authentication → Sign In / Providers → Email**: turn **Allow new users to sign up** OFF and save. If you skip this, anyone can create an account and post on your site.
2. **Authentication → Users → Add user → Create new user**: enter your email and a strong password, tick **Auto Confirm User**.

## Step 3. Fill in `config.js`
In Supabase open **Project Settings → API**. Copy the **Project URL** and the **anon public** key into `config.js`. Never use the `service_role` key.

## Step 4. Put the code on GitHub
1. Unzip the download. (GitHub cannot read a zip, upload the files.)
2. On github.com click **New repository**, name it `akola-hamdard`, create it.
3. Click **uploading an existing file**, drag in all files and the `images` folder. `index.html` must be at the top level of the repo, not inside a folder.
4. Click **Commit changes**.

## Step 5. Publish with Vercel (free)
1. vercel.com → **Continue with GitHub**.
2. **Add New → Project →** pick `akola-hamdard` → **Import**.
3. Framework Preset: **Other**. Leave build settings empty. Click **Deploy**.
4. You get a link like `akola-hamdard.vercel.app`. Every future GitHub commit redeploys the site automatically.

## Step 6. Publish your first news
1. Open `your-site.vercel.app/admin.html` and log in with the account from Step 2.
2. Choose category, enter reporter name, title, subtitle, add a photo (upload, or paste a URL such as `images/news1.jpg`), caption, and the description (leave a blank line for a new paragraph).
3. Keep **publish immediately** ticked and click **Publish**. Date and time are recorded automatically.
4. Open the homepage, `latest.html` and the post link. The news is public immediately.

## Daily use
- **Edit**: in the post list click **Edit**, change, save. Tick "set date-time to now" to refresh the timestamp.
- **Hide / unpublish**: click **Hide**. The post becomes a draft and disappears from the public site.
- **Delete**: click **Delete** (permanent).
- **Draft**: untick "publish immediately" while saving.

## Customize
- Name, address, phone, email, team and About text: edit `index.html` and the footer text in `app.js`.
- Categories: edit `CATS` at the top of `app.js` (keep the short keys such as `local`, `sports`).
- Colors: edit the `:root` variables at the top of `style.css`.

## Troubleshooting
- **Admin says "set up first"**: `config.js` still has placeholders, or the updated file is not on GitHub yet.
- **Cannot log in**: the user must be created with **Auto Confirm User** ticked.
- **"row-level security" error**: re-run the SQL from Step 1.
- **Photo upload fails**: check that the `news-images` bucket exists under Storage.
- **Image URL rejected**: it must start with `https://` or `images/`.
- **Post not visible**: make sure it is not a draft, then refresh.
- Without `config.js` filled, the site shows sample news so you can preview the design.

## Security notes
- The public key (`anon`) in `config.js` is meant to be public. Safety comes from the database rules in Step 1 and from signups being OFF.
- Anyone can open `admin.html`, but only the account you created can log in and change content.
- Check Supabase's current free-plan limits on supabase.com, they can change.

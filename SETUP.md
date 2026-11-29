# अकोला हमदर्द: पोस्ट तुरंत सार्वजनिक करने का सेटअप (Supabase + Vercel)

## 1. Supabase प्रोजेक्ट बनाएँ
1. supabase.com पर free account बनाएँ → **New project**।
2. **SQL Editor** खोलकर नीचे का पूरा SQL चलाएँ:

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

## 2. एडमिन यूज़र बनाएँ (ज़रूरी: सुरक्षा)
1. **Authentication → Sign In / Providers → Email** में **Allow new users to sign up** को **बंद (OFF)** करें। इसे बंद नहीं किया तो कोई भी खुद अकाउंट बनाकर आपकी साइट पर पोस्ट कर सकता है।
2. **Authentication → Users → Add user → Create new user** में अपना ईमेल और मज़बूत पासवर्ड डालें (Auto Confirm User चुनें)।

## 3. config.js भरें
**Project Settings → API** से **Project URL** और **anon public** key कॉपी करके `config.js` में डालें।
`service_role` key कभी यहाँ न डालें।

## 4. GitHub और Vercel
सारी फ़ाइलें GitHub repo में डालें (index.html repo के ऊपरी स्तर पर हो) और Vercel से जोड़ें, फिर Deploy करें।

## 5. रोज़ का काम
`आपकी-साइट/admin.html` खोलें → लॉगिन करें → पोस्ट भरें → **प्रकाशित करें**।
पोस्ट उसी पल होमपेज, श्रेणी टैब और `news.html` पर सार्वजनिक दिखेगी, GitHub या Vercel में कुछ बदलने की ज़रूरत नहीं।
ड्राफ़्ट के लिए "तुरंत सार्वजनिक प्रकाशित करें" का टिक हटाएँ।

// Vercel Function: /share/<id>  ->  social preview (WhatsApp, Facebook, Telegram) for a news post.
// Crawlers do not run JavaScript, so this returns real Open Graph tags; people are redirected to news.html.
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function getConfig(origin) {
  let url = process.env.SUPABASE_URL, key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    try {
      const t = await (await fetch(origin + '/config.js')).text();
      url = url || (t.match(/url\s*:\s*['"]([^'"]+)['"]/) || [])[1];
      key = key || (t.match(/key\s*:\s*['"]([^'"]+)['"]/) || [])[1];
    } catch (e) {}
  }
  return { url, key };
}

module.exports = async (req, res) => {
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const origin = 'https://' + host;
  const id = String((req.query && req.query.id) || '');
  const page = origin + '/news.html?id=' + encodeURIComponent(id);
  const share = origin + '/share/' + encodeURIComponent(id);
  let title = 'अकोला हमदर्द', desc = 'अकोला और आसपास की ताज़ा खबरें', img = origin + '/images/og-default.png';

  if (/^[0-9a-f-]{36}$/.test(id)) {
    try {
      const { url, key } = await getConfig(origin);
      if (url && key) {
        const r = await fetch(url + '/rest/v1/posts?select=title,subtitle,body,img&published=eq.true&limit=1&id=eq.' + id, { headers: { apikey: key, Authorization: 'Bearer ' + key } });
        const p = r.ok ? (await r.json())[0] : null;
        if (p) {
          title = p.title + ' | अकोला हमदर्द';
          const txt = ((p.subtitle ? p.subtitle + '। ' : '') + String(p.body || '')).replace(/\s+/g, ' ').trim();
          desc = txt.length > 180 ? txt.slice(0, 177) + '…' : txt;
          if (p.img) img = /^https:\/\//.test(p.img) ? p.img : (/^images\//.test(p.img) ? origin + '/' + p.img : img);
        }
      }
    } catch (e) {}
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  res.status(200).send(`<!DOCTYPE html>
<html lang="hi"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="अकोला हमदर्द">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:url" content="${esc(share)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:image" content="${esc(img)}">
<script>location.replace(${JSON.stringify(page)})</script>
<noscript><meta http-equiv="refresh" content="0;url=${esc(page)}"></noscript>
</head><body><p><a href="${esc(page)}">खबर पढ़ने के लिए यहाँ क्लिक करें</a></p></body></html>`);
};

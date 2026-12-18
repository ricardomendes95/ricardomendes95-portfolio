// Envia as URLs do sitemap ao IndexNow (Bing, Yandex, Seznam, Naver...) depois de um deploy.
// Uso: node scripts/indexnow.mjs [https://ricardomendes95-portfolio.vercel.app]
const KEY = "99e08daf46836a07a9cfd6e3645740c5"; // o mesmo valor está em public/99e08daf46836a07a9cfd6e3645740c5.txt
const site = (process.argv[2] || process.env.SITE_URL || "https://ricardomendes95-portfolio.vercel.app").replace(/\/$/, "");
const host = new URL(site).host;

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urlList.length) {
  console.error("Nenhuma URL encontrada no sitemap.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} (${urlList.length} URLs)`);
if (!res.ok && res.status !== 202) process.exit(1);

/**
 * Pings IndexNow (Bing, Yandex, Naver, Seznam, Yep) with every live URL from
 * the production sitemap right after deploying updates.
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs
 */

const HOST = "westlinksolution.com";
const KEY = "bd1aaad3bc25b51fbe77acd1b62d9e71";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function main() {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${SITEMAP_URL}: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1].trim()).filter(Boolean);
  if (urls.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  const submitRes = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${submitRes.status} ${submitRes.statusText}`);
  const body = await submitRes.text();
  if (body) console.log(body);
  if (!submitRes.ok && submitRes.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

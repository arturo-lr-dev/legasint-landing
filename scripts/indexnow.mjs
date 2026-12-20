#!/usr/bin/env node
/**
 * Notifica a IndexNow (Bing, Yandex, Seznam, Naver…) las URLs nuevas o cambiadas.
 * Ejecutar a mano DESPUÉS de que el despliegue de producción esté activo:
 *
 *   node scripts/indexnow.mjs                 # todas las URLs del sitemap
 *   node scripts/indexnow.mjs /desarrollo-saas /blog/en/eu-ai-act-2026
 *
 * La clave es pública por diseño: public/784f3b5a48c07a71534f68eb7e0c903f.txt
 */
const HOST = 'legasint.com';
const ORIGIN = `https://${HOST}`;
const KEY = '784f3b5a48c07a71534f68eb7e0c903f';
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const keyRes = await fetch(KEY_LOCATION);
  const served = keyRes.ok ? (await keyRes.text()).trim() : '';
  if (served !== KEY) {
    throw new Error(`La clave no se sirve en ${KEY_LOCATION} (HTTP ${keyRes.status}). ¿Está desplegado?`);
  }

  const args = process.argv.slice(2);
  const urls = args.length
    ? args.map((u) => (u.startsWith('http') ? u : `${ORIGIN}${u.startsWith('/') ? '' : '/'}${u}`))
    : await sitemapUrls();
  const urlList = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
  if (!urlList.length) throw new Error('Sin URLs que enviar');

  for (let i = 0; i < urlList.length; i += 10000) {
    const batch = urlList.slice(i, i + 10000);
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch }),
    });
    console.log(`IndexNow: ${batch.length} URLs → HTTP ${res.status} ${res.statusText}`);
    if (res.status >= 400) process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

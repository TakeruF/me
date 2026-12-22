import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { prepareImages } from './prepare-images.mjs';
import { secureExport } from './secure-export.mjs';
await prepareImages();
const locales = ['en', 'ja', 'zh', 'ko'];
// One route tree and one set of JS chunks for all four languages.
execFileSync(process.execPath, ['node_modules/next/dist/bin/next', 'build', '--webpack'], {
 stdio: 'inherit', env: { ...process.env, EDGEONE_STATIC_EXPORT: '1' },
});
for (const locale of locales) {
 cpSync(`out/${locale}.html`, `out/${locale}/index.html`);
 cpSync('out/llms.txt', `out/${locale}/llms.txt`);
 // Preserve existing public image URLs for callers with cached HTML.
 cpSync('out/projects', `out/${locale}/projects`, { recursive:true, filter: file => !file.endsWith('.html') });
 cpSync('out/_responsive', `out/${locale}/_responsive`, { recursive: true });
}
// F1 is independent HTML without the Next runtime. Bundle the same menu for it.
await build({
 entryPoints: ['src/components/countries/standalone.tsx'],
 outfile: 'out/country-menu.js', bundle: true, minify: true, jsx: 'automatic',
});
const f1 = readFileSync('public/projects/f1-harmony.html', 'utf8');
const imageManifest = JSON.parse(readFileSync('src/lib/responsive-images.json', 'utf8'));
const translations = JSON.parse(readFileSync('src/lib/i18n/f1.json', 'utf8'));
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const paths = ['/', '/work', '/projects/f1-harmony', ...readdirSync('out/ja/projects').filter(x => x.endsWith('.html') && x !== 'hanlu.html').map(x => `/projects/${x.slice(0, -5)}`),
 // Product documents are indexable public pages with localized canonical URLs.
 '/projects/token-meter/releases', '/projects/token-meter/privacy', '/projects/token-meter/claude-sign-in',
 '/projects/furigana-keyboard/privacy', '/projects/furigana-keyboard/terms',
 '/projects/per-app-language/privacy', '/projects/androp/privacy', '/nagi/privacy'];
for (const locale of locales) {
 let html = f1;
 // Translate text and accessible metadata only. The original CSS and scripts stay intact.
 if (locale !== 'zh') {
  const dictionary = translations[locale];
  html = html.replace(/(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>)|>([^<]+)</g, (all, untouched, text) => {
   if (untouched) return untouched;
   const key = text.trim();
   return dictionary[key] ? `>${text.replace(key, escape(dictionary[key]))}<` : all;
  });
  html = html.replace(/(content|alt|aria-label|title)="([^"]*)"/g, (all, attr, value) => dictionary[value] ? `${attr}="${escape(dictionary[value])}"` : all);
 }
 html = html.replace(/<html lang="[^"]*"/, `<html lang="${locale === 'zh' ? 'zh-CN' : locale}"`)
 .replaceAll('/__SITE_LOCALE__', `/${locale}`)
 .replace('content="assets/shots/schedule.jpg"', `content="https://takeruf.com/projects/f1-harmony/assets/shots/schedule.jpg"`)
 .replace('https://takeruf.com/projects/f1-harmony', `https://takeruf.com/${locale}/projects/f1-harmony`);
 const languageNames = { en: 'English', ja: '日本語', zh: '中文', ko: '한국어' };
 const languageLabel = { en: 'Language', ja: '言語', zh: '语言', ko: '언어' }[locale];
 const switches = locales.map(l => `<a lang="${l === 'zh' ? 'zh-CN' : l}" hreflang="${l === 'zh' ? 'zh-CN' : l}" href="/${l}/projects/f1-harmony" ${l === locale ? 'aria-current="true"' : ''}>${languageNames[l]}</a>`).join('');
 html = html.replace('</head>', `${locales.map(l => `<link rel="alternate" hreflang="${l === 'zh' ? 'zh-CN' : l}" href="https://takeruf.com/${l}/projects/f1-harmony">`).join('')}<link rel="alternate" hreflang="x-default" href="https://takeruf.com/en/projects/f1-harmony"><style>
 :root[data-theme=light]{${f1.match(/:root\{([^}]+)/)[1]};color-scheme:light}
 :root[data-theme=dark]{${f1.match(/prefers-color-scheme:dark\)\{:root\{([^}]+)/)[1]};color-scheme:dark}
 .locale-nav{--subtle:color-mix(in srgb,var(--text) 6%,var(--solid));--hover:color-mix(in srgb,var(--text) 10%,var(--solid));font:14px system-ui;color:var(--text);flex:none}
 .locale-nav details{position:relative}.locale-nav summary{list-style:none;cursor:pointer}
 .locale-nav summary::-webkit-details-marker{display:none}
 .locale-nav .language-menu{position:absolute;right:0;display:grid;min-width:130px;padding:12px;gap:12px;background:var(--solid);border-radius:16px}
 .nav-links{margin-left:auto}.nav-inner{gap:16px}.nav-inner .brand{min-width:0}.brand span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
 @media(max-width:600px){.nav-links a:first-child{display:none}.nav-links{flex:none}}
 </style></head>`)
 .replace('</div></div></nav>', `</div><div class="locale-nav"><details><summary aria-label="${languageNames[locale]}: ${languageLabel}">${languageNames[locale]}</summary><div class="language-menu">${switches}</div></details></div></div></nav>`)
 .replace('</head>', `<link rel="stylesheet" href="/country-menu.css"><script>try{const mode=localStorage.getItem("takeru-theme");if(mode)document.documentElement.dataset.theme=mode}catch{}</script><script src="/country-menu.js" defer></script><script src="/site-disclosures.js" defer></script></head>`);
 // Keep the standalone page's layout while reserving image space and serving real size variants.
 html = html.replace(/<img\b([^>]*?)\bsrc="([^"]+)"([^>]*)>/g, (tag, before, src, after) => {
  const image = imageManifest[src.replace(/^\/(en|ja|zh|ko)(?=\/)/, '')];
  if (!image) return tag;
  const variants = image.variants.map(v => `${v.src} ${v.width}w`).join(', ');
  const sizes = /class="hero-mark"/.test(tag) ? '(max-width: 560px) 66px, 78px'
   : /class="device /.test(tag) ? '(max-width: 560px) 210px, (max-width: 860px) 36vw, 288px'
   : /assets\/app-icon/.test(src) ? '30px' : '(max-width: 860px) 42vw, 285px';
  return `<img${before}src="${image.variants.at(-1).src}"${after} width="${image.width}" height="${image.height}" srcset="${variants}" sizes="${sizes}" decoding="async">`;
 });
 writeFileSync(`out/${locale}/projects/f1-harmony.html`, html);
}
function redirect(target) {
 const canonical = new URL(target, "https://takeruf.com").href;
 const localeScript = `(()=>{const supported=new Set(['en','ja','zh','ko']);const languages=Array.isArray(navigator.languages)&&navigator.languages.length?navigator.languages:[navigator.language];const locale=languages.map(language=>String(language||'').toLowerCase().split('-')[0]).find(language=>supported.has(language))||'en';const destination=${JSON.stringify(target)}.replace(/^\\/en(?=\\/|$)/,'/'+locale);location.replace(destination+location.search+location.hash)})()`;
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="${canonical}"><title>Takeru</title><script>${localeScript}</script></head><body><a href="${target}">English · Continue</a> · <a href="/ja">日本語</a> · <a href="/zh">中文</a> · <a href="/ko">한국어</a></body></html>`;
}
for (const route of [...paths, '/projects/hanlu']) {
 const file = route === '/' ? 'out/index.html' : `out${route}.html`;mkdirSync(path.dirname(file), { recursive: true });writeFileSync(file, redirect(`/en${route === '/' ? '' : route}`));
}
// Preserve previously linked detail URLs for projects that currently have no detail page.
const staleProjectRedirects = {
 '/projects/flight-market': 'https://flight-market.vercel.app',
 '/projects/japan-rail-mcp': 'https://github.com/TakeruF/japan-rail-mcp',
};
for (const locale of locales) {
 for (const [route, target] of Object.entries(staleProjectRedirects)) {
  const file = `out/${locale}${route}.html`;
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, redirect(target));
 }
}
const urls = paths.flatMap(route => locales.map(locale => `<url><loc>https://takeruf.com/${locale}${route === '/' ? '' : route}</loc>${locales.map(l => `<xhtml:link rel="alternate" hreflang="${l === 'zh' ? 'zh-CN' : l}" href="https://takeruf.com/${l}${route === '/' ? '' : route}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="https://takeruf.com/en${route === '/' ? '' : route}"/></url>`));
writeFileSync('out/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`);
// Preserve shared download URLs and route the former landing page by language.
writeFileSync('out/nagi.html', redirect('/en/projects/nagi'));
writeFileSync('out/androp.html', redirect('/en/projects/androp'));
cpSync('out/ja/404.html', 'out/404.html');
writeFileSync('out/robots.txt', 'User-agent: *\nAllow: /\nSitemap: https://takeruf.com/sitemap.xml\n');
secureExport();

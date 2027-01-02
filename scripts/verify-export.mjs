import { readFileSync, existsSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const read = path => readFileSync(path, 'utf8');
const locales = ['en', 'ja', 'zh', 'ko'];
for (const image of ['ja/track', 'ja/n700s', 'zh/cr400af', 'ko/namsan', 'ko/gate', 'ko/leaf']) {
 assert.ok(existsSync(`out/media/countries/${image}.webp`), `Missing language menu image: ${image}`);
}
const llms = read('out/llms.txt');
assert.ok(llms.startsWith('# Takeru — Developer & Product Builder\n'), 'llms.txt: Markdown index');
assert.ok(!llms.includes('<html'), 'llms.txt: plain text response');
assert.equal(read('out/en/llms.txt'), llms, 'llms.txt: root uses the English export');
for (const locale of locales) {
 assert.ok(read(`out/${locale}/llms.txt`).startsWith('# Takeru — Developer & Product Builder\n'), `${locale}: agent index`);
 assert.ok(llms.includes(`https://takeruf.com/${locale})`), `${locale}: agent language entry point`);
}
for (const [, href] of llms.matchAll(/\]\((https?:\/\/[^\s)]+)\)/g)) {
 const url = new URL(href);
 if (url.origin !== 'https://takeruf.com') continue;
 const file = `out${url.pathname}`;
 const htmlFile = url.pathname.match(/^\/(en|ja|zh|ko)$/) ? `${file}/index.html` : `${file}.html`;
 assert.ok(existsSync(htmlFile), `llms.txt: missing destination ${href}`);
 assert.ok(read(htmlFile).includes(`rel="canonical" href="${href}"`), `llms.txt: canonical destination ${href}`);
}
const homeVersions = html => ['2.0.0', '1.0.4', '1.0.6', '1.1.0', '1.4.3', '1.7.1', '1.4.0'].every(version => html.includes(version));

// Check the deployable files, including scripts added by Next and standalone pages.
function verifyScriptPolicies(directory) {
 for (const entry of readdirSync(directory, { withFileTypes: true })) {
  const file = `${directory}/${entry.name}`;
  if (entry.isDirectory()) { verifyScriptPolicies(file); continue; }
  if (!entry.name.endsWith('.html')) continue;
  const html = read(file);
  const policy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/i)?.[1];
  assert.ok(policy?.includes("'strict-dynamic'"), `${file}: static script policy`);
  assert.ok(html.indexOf('Content-Security-Policy') < html.indexOf('<script'), `${file}: CSP precedes scripts`);
  for (const [,attributes,content] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
   const src = attributes.match(/\bsrc="([^"]+)"/i)?.[1];
   const bytes = src ? readFileSync('out' + decodeURIComponent(new URL(src, 'https://takeruf.com').pathname)) : content;
   const hash = 'sha256-' + createHash('sha256').update(bytes).digest('base64');
   assert.ok(policy.includes(`'${hash}'`), `${file}: authorized script hash`);
   if (src) assert.ok(attributes.includes(`integrity="${hash}"`), `${file}: script integrity`);
  }
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
   if (!/\bas="script"/i.test(tag) && !/\brel="modulepreload"/i.test(tag)) continue;
   const src = tag.match(/\bhref="([^"]+)"/i)[1];
   const hash = 'sha256-' + createHash('sha256').update(readFileSync('out' + decodeURIComponent(new URL(src, 'https://takeruf.com').pathname))).digest('base64');
   assert.ok(tag.includes(`integrity="${hash}"`) && policy.includes(`'${hash}'`), `${file}: authorized script preload`);
  }
 }
}
verifyScriptPolicies('out');
const imageManifest = JSON.parse(read('src/lib/responsive-images.json'));
for (const locale of locales) {
 for (const image of Object.values(imageManifest)) {
  for (const variant of image.variants) {
   assert.ok(existsSync(`out/${locale}${variant.src}`), `${locale}: responsive asset ${variant.src}`);
  }
 }
 const home = read(`out/${locale}/index.html`);
 assert.ok(home.includes('srcSet=') || home.includes('srcset='), `${locale}: responsive HTML`);
 assert.ok(!home.includes('role="menuitem"'), `${locale}: navigation uses native links`);
 const racing = read(`out/${locale}/projects/f1-harmony.html`);
 for (const [tag] of racing.matchAll(/<img\b[^>]*>/g)) {
  assert.ok(/\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag), `${locale}: F1 reserved image dimensions`);
 }
}
const policyIntro = {
 en: 'Per-App Language is developed by TakeruF.',
 ja: 'Per-App Language は TakeruF が開発しています。',
 zh: 'Per-App Language 由 TakeruF 开发。',
 ko: 'Per-App Language는 TakeruF가 개발합니다.',
};
const andropPolicyIntro = {
 en: 'anDrop is developed and provided by',
 ja: 'anDrop は',
 zh: 'anDrop 由',
 ko: 'anDrop는',
};
const f1 = read('public/projects/f1-harmony.html');
const originalStyle = f1.match(/<style>([\s\S]*?)<\/style>/)[1];
const originalScript = f1.match(/<script>([\s\S]*?)<\/script>/)[1];
let checked = 0;
for (const locale of locales) {
 const pages = ['index.html', 'work.html', ...readdirSync(`out/${locale}/projects`).filter(p=>p.endsWith('.html')&&p!=='hanlu.html'&&!['flight-market.html','japan-rail-mcp.html'].includes(p)).map(p=>`projects/${p}`)];
 assert.equal(pages.length, 16);
 for (const page of pages) {
  const html = read(`out/${locale}/${page}`);
  assert.ok(html.includes(`<html lang="${locale==='zh'?'zh-CN':locale}"`), `${locale}/${page} document language`);
  assert.ok(html.includes('href="mailto:me@takeruf.com"'), `${locale}/${page} footer contact`);
  const stickers = html.match(/class="tokyo-sticker"/g) ?? [];
  assert.equal(stickers.length, page === 'index.html' ? 1 : 0, `${locale}/${page}: Tokyo sticker only on home`);
  assert.ok(!html.includes('class="section-index"'), `${locale}/${page}: no decorative section numbers`);
  const route = page === 'index.html' ? '' : '/'+page.replace(/\.html$/, '');
  if (route !== '/projects/f1-harmony') {
   assert.ok(existsSync(`out/${locale}${route}.txt`), `${locale}/${page}: client navigation payload`);
  }
  assert.ok(html.includes(`href="https://takeruf.com/${locale}${route}"`), `${locale}/${page} canonical`);
  for (const language of locales) assert.ok(html.includes(`href="/${language}${route}"`), `${page} switch to ${language}`);
  for (const [,url] of html.matchAll(/(?:href|src)="(\/[^" ]*)"/g)) {
   if(url.startsWith('//'))continue;
   const file='out'+decodeURIComponent(url.split(/[?#]/)[0]);
   assert.ok(existsSync(file)||existsSync(file+'.html'),`${page}: missing ${url}`);
  }
  checked++;
 }
 const androp = read(`out/${locale}/projects/androp.html`);
 assert.ok(androp.includes(`href="/${locale}/projects/androp/privacy"`), `${locale} anDrop privacy link`);
 assert.ok(androp.includes('https://github.com/TakeruF/androp/releases/latest'), `${locale} anDrop download`);
 assert.ok(read(`out/${locale}/work.html`).match(/<section[^>]*id="everyday"[\s\S]*?androp[\s\S]*?<\/section>/), `${locale} anDrop everyday category`);
 assert.ok(read('out/sitemap.xml').includes(`https://takeruf.com/${locale}/projects/androp`));
 assert.equal((androp.match(/class="screen-slide /g)||[]).length, 4, `${locale} anDrop demo gallery`);
 assert.equal((androp.match(/class="story-section /g)||[]).length, 8, `${locale} anDrop shared story layout`);
 assert.ok(androp.includes('OPPO Find X9 Pro') && androp.includes('OPPO Pad 4 Pro'), `${locale} tested anDrop devices`);
 assert.ok(androp.includes('1.4.0') && androp.includes('Pura 70') && androp.includes('Redmi K90 Pro Max'), `${locale} anDrop release coverage`);
 assert.ok(androp.includes('https://github.com/TakeruF/androp/releases/tag/v1.4.0'), `${locale} anDrop release notes`);
 assert.ok(androp.includes(locale === 'zh' ? '通过 anDrop 发送原始文件' : 'Send Originals with anDrop'), `${locale} anDrop original-file sending`);
 assert.ok(!androp.includes('最大16ファイル') && !androp.includes('maximum of 16 files'), `${locale} retired Huawei caps absent`);
 assert.ok(!androp.includes('TakeruF/cn-android-share'), `${locale} current anDrop repository`);
 assert.ok(androp.includes('App Sandbox') && androp.includes('4 MiB'), `${locale} anDrop sandbox and physical test scope`);
 const andropCopy = {
  en: ['Up and running in three steps.', 'Receive automatically from trusted devices.', 'Share Live Photos as files, too.'],
  ja: ['3ステップで、はじめる。', '信頼した相手からは、自動で受信。', 'Live Photoも、ファイルとして共有。'],
  zh: ['三步就能用起来。', '来自信任的设备，自动接收。', '实况照片，也能作为文件共享。'],
  ko: ['세 단계로 시작하세요.', '신뢰하는 기기에서 자동으로 수신하세요.', 'Live Photo도 파일로 공유하세요.'],
 };
 for (const copy of andropCopy[locale]) assert.ok(androp.includes(copy), `${locale} anDrop current features: ${copy}`);
 for (const scene of ['140-recipients', '140-sending', '140-receiving', '141-settings']) {
  assert.ok(androp.includes(`androp-${scene}-${locale === 'zh' ? 'zh' : 'en'}.webp`), `${locale} localized anDrop ${scene}`);
 }
 const inapp = read(`out/${locale}/projects/inapp-alt-tab.html`);
 assert.ok(inapp.includes('https://github.com/TakeruF/inapp-alt-tab/releases/latest'), `${locale} InApp download`);
 assert.ok(read(`out/${locale}/work.html`).match(/<section[^>]*id="everyday"[\s\S]*?inapp-alt-tab[\s\S]*?<\/section>/), `${locale} InApp everyday category`);
 assert.ok(read('out/sitemap.xml').includes(`https://takeruf.com/${locale}/projects/inapp-alt-tab`));
 const publishedVersions = {
  'androp': '1.4.0', 'nagi': '1.7.1', 'token-meter': '1.4.3',
  'inapp-alt-tab': '1.3.0', 'per-app-language': '1.1.0',
  'furigana-keyboard': '1.0.0-rc.5', 'ai-dict': '0.4.0',
 };
 for (const [slug, version] of Object.entries(publishedVersions)) {
  const html = read(`out/${locale}/projects/${slug}.html`);
  assert.ok(html.includes(version), `${locale}/${slug} published version ${version}`);
 }
 assert.ok(inapp.includes(`inapp-130-${locale}-`), `${locale} InApp setup image`);
 const updateCopy = { ja: '1日1回', en: 'checks daily', zh: '每天检查一次', ko: '하루에 한 번' };
 assert.ok(inapp.includes(updateCopy[locale]), `${locale} InApp update frequency`);
 assert.ok(inapp.includes('Developer ID'), `${locale} InApp signed distribution`);
 const home = read(`out/${locale}/index.html`);
 assert.ok(homeVersions(home), `${locale} homepage app versions`);
 const perApp = read(`out/${locale}/projects/per-app-language.html`);
 assert.ok(perApp.includes('https://shizustore.com/apps/android-perapp-language-selector'), `${locale} ShizuStore distribution`);
 const perAppLanguage = locale === 'zh' ? 'zh' : 'en';
 assert.ok(home.match(/<img [^>]*?src="[^"]*?per-app-110-list-(en|zh)\b/)?.[1] === perAppLanguage,
  `${locale} Per-App Language homepage image`);
 const shots = [...perApp.matchAll(/<img [^>]*?src="[^"]*?per-app-110-([a-z]+)-(en|zh)\b/g)];
 assert.deepEqual(shots.map(([, scene, lang]) => [scene, lang]),
  ['list', 'picker', 'filter', 'backup', 'setup', 'help'].map(scene => [scene, perAppLanguage]),
  `${locale} Per-App Language gallery`);
 const languageCount = { ja: '25言語', en: '25 languages', zh: '25 种语言', ko: '25개 언어' };
 assert.ok(perApp.includes('JSON') && perApp.includes(languageCount[locale]), `${locale} backup and interface languages`);
 const token = read(`out/${locale}/projects/token-meter.html`);
 assert.equal((token.match(/class="screen-slide /g)||[]).length,3);
 assert.equal((token.match(/class="story-section /g)||[]).length,6);
 const racing=read(`out/${locale}/projects/f1-harmony.html`);
 assert.ok(racing.includes(originalStyle),'F1 original design');
 assert.ok(racing.includes(originalScript),'F1 original motion');
 assert.ok(racing.includes(`href="/${locale}/work"`), `${locale} F1 back-to-work link`);
 assert.equal((racing.match(/<section\b/g)||[]).length,7);
 assert.ok(read(`out/${locale}/index.html`).includes('https://hanlu.app/about'));
 const work = read(`out/${locale}/work.html`);
 assert.ok(!/Markdown Docs|mddocs-five|markdown-docs/.test(work), `${locale} retired Markdown Docs absent`);
 assert.ok(!existsSync(`out/${locale}/projects/markdown-docs.html`), `${locale} retired Markdown Docs route absent`);
 const renderedWork = work.match(/<body[^>]*>([\s\S]*?)<script/)[1];
 const everyday = renderedWork.match(/<section[^>]*id="everyday"[^>]*>([\s\S]*?)<\/section>/)[1];
 const notificationName = { zh: '自动折叠通知', ja: '通知をたたむ', en: 'Collapse Notifications', ko: '알림 자동 접기' };
 assert.ok(everyday.includes(`<h3>${notificationName[locale]}</h3>`), `${locale}: notification tool listing`);
 assert.ok(everyday.includes('href="https://github.com/TakeruF/oppo-collapse-notifications"'), `${locale}: notification tool link`);
 assert.ok(!work.includes('waseda-portal-mcp'));
 assert.ok(!existsSync(`out/${locale}/projects/waseda-portal-mcp.html`));
 assert.ok(!work.includes('MAGcup'));
 assert.ok(work.includes(locale === 'ja' ? '英単語マスター' : 'Eitango Master'));
 assert.ok(read(`out/${locale}/404.html`).includes(`href="/${locale}/work"`), `${locale} 404 work link`);
 assert.ok(!work.includes('keyboard.hanlu.app'));
 assert.ok(read(`out/${locale}/projects/furigana-keyboard.html`).includes('https://downloads.takeruf.com/furigana-keyboard/1.0.0-rc.5.apk'));
 for (const [slug, target] of Object.entries({
  'flight-market': 'https://flight-market.vercel.app',
  'japan-rail-mcp': 'https://github.com/TakeruF/japan-rail-mcp',
 })) {
  assert.ok(existsSync(`out/${locale}/projects/${slug}.html`));
  assert.ok(read(`out/${locale}/projects/${slug}.html`).includes(target), `${locale}/${slug} legacy route target`);
  assert.ok(read(`out/${locale}/projects/${slug}.html`).includes(`rel="canonical" href="${new URL(target).href}"`), `${locale}/${slug} legacy canonical`);
  assert.ok(!work.includes(`href="/${locale}/projects/${slug}"`));
 }
 assert.equal((renderedWork.match(new RegExp(locale === 'zh' ? '开发中' : 'UNDER DEVELOPMENT','g'))||[]).length,2);
}
for (const locale of locales) {
 {
  const route = '/projects/androp/privacy';
  const html = read(`out/${locale}${route}.html`);
  assert.ok(html.includes(`<html lang="${locale==='zh'?'zh-CN':locale}"`), `${locale}${route} document language`);
  assert.ok(html.includes(`href="https://takeruf.com/${locale}${route}"`), `${locale}${route} canonical`);
  for (const language of locales) assert.ok(html.includes(`href="/${language}${route}"`), `${route} switch to ${language}`);
  assert.ok(html.includes(`href="/${locale}/projects/androp"`), `${route} product link`);
  assert.ok(html.includes(andropPolicyIntro[locale]), `${locale}${route} localized policy body`);
  assert.ok(html.includes('Mac App Store') && html.includes('Sparkle'), `${locale}${route} both distribution channels`);
  assert.ok(html.includes('href="mailto:support@takeruf.com"'), `${locale}${route} privacy contact`);
  assert.ok(read('out/sitemap.xml').includes(`https://takeruf.com/${locale}${route}`), `${locale}${route} sitemap`);
 }
 for (const doc of ['releases', 'privacy', 'claude-sign-in']) {
  const route = `/projects/token-meter/${doc}`;
  const html = read(`out/${locale}${route}.html`);
  assert.ok(html.includes(`<html lang="${locale==='zh'?'zh-CN':locale}"`), `${locale}${route} document language`);
  assert.ok(html.includes(`href="https://takeruf.com/${locale}${route}"`), `${locale}${route} canonical`);
  for (const language of locales) assert.ok(html.includes(`href="/${language}${route}"`), `${route} switch to ${language}`);
  assert.ok(html.includes(`href="/${locale}/projects/token-meter"`), `${route} links back to the product page`);
  assert.ok(html.includes('href="mailto:me@takeruf.com"'), `${locale}${route} footer contact`);
 }
 for (const doc of ['privacy', 'terms']) {
  const route = `/projects/furigana-keyboard/${doc}`;
  const html = read(`out/${locale}${route}.html`);
  assert.ok(html.includes(`<html lang="${locale==='zh'?'zh-CN':locale}"`), `${locale}${route} document language`);
  assert.ok(html.includes(`href="https://takeruf.com/${locale}${route}"`), `${locale}${route} canonical`);
  for (const language of locales) assert.ok(html.includes(`href="/${language}${route}"`), `${route} switch to ${language}`);
  assert.ok(html.includes('support@takeruf.com'), `${route} support contact`);
  assert.ok(html.includes('href="mailto:me@takeruf.com"'), `${locale}${route} footer contact`);
 }
 {
  const route = '/projects/per-app-language/privacy';
  const html = read(`out/${locale}${route}.html`);
  assert.ok(html.includes(`<html lang="${locale==='zh'?'zh-CN':locale}"`), `${locale}${route} document language`);
  assert.ok(html.includes(`href="https://takeruf.com/${locale}${route}"`), `${locale}${route} canonical`);
  for (const language of locales) assert.ok(html.includes(`href="/${language}${route}"`), `${route} switch to ${language}`);
  assert.ok(html.includes(`href="/${locale}/projects/per-app-language"`), `${route} links back to the product page`);
  assert.ok(html.includes('JSON') && html.includes('mailto:support@takeruf.com'), `${locale} backup policy and support`);
  assert.ok(html.includes(policyIntro[locale]), `${locale}${route} localized app policy content`);
  assert.ok(html.includes('href="mailto:me@takeruf.com"'), `${locale}${route} footer contact`);
 }
 const notes = read(`out/${locale}/projects/token-meter/releases.html`);
 assert.equal((notes.match(/class="release-card"/g)||[]).length, 32, `${locale} release notes`);
 assert.ok(notes.includes('1.4.3'), `${locale} current Token Meter release`);
 const tokenPrivacy = read(`out/${locale}/projects/token-meter/privacy.html`);
 assert.ok(!/TokenMeterSetup|USERPROFILE|credentials\.json/.test(tokenPrivacy), `${locale} macOS-only Token Meter privacy policy`);
 assert.ok(!read(`out/${locale}/projects/token-meter.html`).includes('takeruf.github.io/token_meter'));
}
assert.equal((read('out/sitemap.xml').match(/<url>/g)||[]).length,96);
assert.ok(read('out/projects/androp/privacy.html').includes('/en/projects/androp/privacy'));
assert.ok(read('out/nagi.html').includes('0;url=/en/projects/nagi'));
assert.ok(read('out/nagi.html').includes('navigator.languages'));
assert.ok(read('out/androp.html').includes('0;url=/en/projects/androp'));
// The short beta link always lands in Chinese, including for non-Chinese browsers.
const beta = JSON.parse(read('src/lib/androp-beta.json'));
const rules = JSON.parse(read('edgeone.json')).redirects;
for (const source of ['/androp/beta', '/androp/beta/']) {
 const redirect = rules.find(rule => rule.source === source);
 assert.equal(redirect?.destination, '/zh/projects/androp/beta');
 assert.equal(redirect?.statusCode, 302);
}
assert.deepEqual(beta.packages.map(item => item.arch).sort(), ['arm64', 'x86_64']);
const downloadSource = read('edge-functions/downloads/androp/[[default]].js');
assert.ok(downloadSource.includes('https://github.com/TakeruF/me/releases/download/androp-beta-'));
// Issued links must keep working, including both DMGs for builds before source distribution began.
const issued = [...downloadSource.matchAll(/\["(anDrop(?:Mi)?-[\d.]+-(\d+)-[^"]+)", \d+\]/g)];
for (const build of new Set([...issued.map(item => item[2]), '14149', '14150', '14151', '14152', '14153', '14154'])) {
 const files = issued.filter(item => item[2] === build).map(item => item[1]);
 const required = ['arm64.dmg', 'x86_64.dmg'];
 if (Number(build) >= 14155) required.push('source.zip');
 for (const suffix of required) {
  assert.ok(files.some(file => file.startsWith('anDrop-') && file.endsWith(`-${build}-${suffix}`)), `Missing ${suffix} for beta ${build}`);
 }
}
assert.equal(beta.sources[0].file, `anDrop-${beta.version}-${beta.build}-source.zip`);
for (const item of beta.sources) {
 assert.ok(item.file.includes(`-${beta.version}-${beta.build}-`) && downloadSource.includes(`["${item.file}", ${item.bytes}]`), `Missing edge download for ${item.file}`);
}
for (const pkg of beta.packages) {
 const file = `anDrop-${beta.version}-${beta.build}-${pkg.arch}.dmg`;
 assert.ok(downloadSource.includes(`["${file}", ${pkg.bytes}]`), `Missing edge download for ${file}`);
}
assert.ok(!read('out/sitemap.xml').includes('/projects/androp/beta'));
for (const locale of locales) {
 const page = read(`out/${locale}/projects/androp/beta.html`);
 assert.ok(page.includes(`href="mailto:support@takeruf.com?subject=anDrop%20Beta%20${beta.build}"`));
 assert.ok(page.includes('>takeruf</span>'));
 assert.ok(page.includes('name="robots" content="noindex, nofollow"'));
 assert.ok(page.includes(`rel="canonical" href="https://takeruf.com/${locale}/projects/androp/beta"`));
 for (const pkg of beta.packages) {
  const file = `anDrop-${beta.version}-${beta.build}-${pkg.arch}.dmg`;
  assert.ok(page.includes(`href="/downloads/androp/${file}"`) && page.includes(`download="${file}"`));
  assert.match(pkg.sha256, /^[a-f0-9]{64}$/);
  assert.ok(page.includes(pkg.sha256));
 }
 for (const item of beta.sources) {
  assert.ok(page.includes(`href="/downloads/androp/${item.file}"`) && page.includes(item.sha256) && page.includes(item.license), `${locale} source ${item.file}`);
 }
 assert.ok(page.includes(`href="https://github.com/TakeruF/me/releases/tag/androp-beta-${beta.build}"`), `${locale} beta release link`);
 assert.ok(page.includes(beta.third_party_source.url) && page.includes(beta.third_party_source.sha256));
 for (const brand of ['HONOR', 'OPPO', 'OneHop', 'vivo', 'iQOO', 'MacBook']) assert.ok(page.includes(brand), brand);
 assert.ok(page.includes('https://github.com/TakeruF/androp/blob/main/NOTICE'), `${locale} beta licenses`);
}
assert.ok(read('out/androp.html').includes('navigator.languages'));
for (const locale of locales) {
 const html = read(`out/${locale}/projects/nagi.html`);
 assert.ok(html.includes('https://play.google.com/store/apps/details?id=com.takeruf.nagi'));
 assert.ok(!/android-tab-browser\/releases\/download\//.test(html), `${locale} no Nagi APK download`);
 assert.ok(html.includes('Google Play') && !html.includes('84.3 MB'));
 assert.ok(html.includes({en:'Official installs and updates: Google Play',ja:'公式配布・更新：Google Play',zh:'官方安装与更新：Google Play',ko:'공식 설치 및 업데이트: Google Play'}[locale]));
 assert.ok(html.includes({en:'Fits the size of your screen.',ja:'画面の広さに合わせて。',zh:'随屏幕大小而变。',ko:'화면 크기에 맞춰서.'}[locale]));
 assert.equal((html.match(/class="product-story wrap"/g)||[]).length, 1, `${locale} single Nagi story`);
 assert.ok(!html.includes('befa7d79d107dbedae664ad6ef54332c3ffea67972bac40b4cbc5e9d427ed253'));
 assert.ok(!html.includes('0.2.1 · 5.2 MB'), `${locale} stale Nagi story metadata`);
 assert.ok(read(`out/${locale}/work.html`).includes(`/${locale}/projects/nagi`));
 assert.ok(read(`out/${locale}/index.html`).includes(`/${locale}/projects/nagi`));
 assert.ok(read(`out/${locale}/index.html`).includes('https://play.google.com/store/apps/details?id=com.takeruf.nagi'), `${locale} homepage Play link`);
 assert.ok(!/android-tab-browser\/releases\/download\//.test(read(`out/${locale}/index.html`)), `${locale} no homepage Nagi APK`);
 assert.ok(!read(`out/${locale}/index.html`).includes('nagi-1.0.0.apk'), `${locale} no stale homepage APK`);
 assert.ok(read('out/sitemap.xml').includes(`https://takeruf.com/${locale}/projects/nagi`));
}
for (const version of ['0.1.0', '0.1.1', '0.1.2', '0.1.3', '0.2.0', '0.2.1', '0.3.0', '1.0.0']) {
 assert.ok(existsSync(`out/nagi/nagi-${version}.apk`));
}
assert.equal(createHash('sha256').update(readFileSync('out/nagi/nagi-1.0.0.apk')).digest('hex'),
 '82580f438c047e735761b1ab2b45b52e03f9da4082e0ddb4bb36a819f529c525');
assert.ok(read('out/index.html').includes('0;url=/en'));
assert.ok(read('out/index.html').includes('<html lang="en">'));
assert.ok(read('out/index.html').includes("navigator.languages"));
assert.ok(read('out/index.html').includes("['en','ja','zh','ko']"));
assert.ok(read('out/sitemap.xml').includes('hreflang="x-default" href="https://takeruf.com/en"'));
console.log(`Verified ${checked} localized pages, links/assets, language alternates, original galleries and F1 design.`);

// Nagi legal pages must contain translated policy bodies and canonical routes.
for (const [locale, phrase] of Object.entries({ en: 'Data stored on your device', ja: '端末に保存する情報', zh: '保存在设备上的信息', ko: '기기에 저장하는 정보' })) {
 const html = readFileSync(`out/${locale}/nagi/privacy.html`, 'utf8');
 assert.ok(html.includes(phrase), `Nagi policy body missing for ${locale}`);
 assert.ok(html.includes(`https://takeruf.com/${locale}/nagi/privacy`));
 assert.ok(html.includes('support@takeruf.com'));
 assert.ok(html.includes('easylist.to') && html.includes('filters.adtidy.org'));
}
assert.ok(readFileSync('out/nagi/privacy.html', 'utf8').includes('/en/nagi/privacy'));

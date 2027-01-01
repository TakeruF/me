// Update the beta page and its download allowlist from the release metadata
// that TakeruF/androp writes (scripts/package-corresponding-source.py).
//
//   node scripts/update-androp-beta.mjs <source-BUILD.json> [folder with the two DMGs]
//
// Without the folder, only the source archives change. Use that form for the
// current build, or to offer the source of an earlier beta.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const metadataPath = 'src/lib/androp-beta.json';
const functionPath = 'edge-functions/downloads/androp/[[default]].js';
const [input, folder] = process.argv.slice(2);
assert.ok(input, 'Usage: node scripts/update-androp-beta.mjs <source-BUILD.json> [DMG folder]');

const release = JSON.parse(readFileSync(input, 'utf8'));
const { version, build, sources } = release;
assert.match(version, /^\d+\.\d+\.\d+$/);
assert.ok(Number.isInteger(build));
assert.ok(sources.length);
for (const { file, bytes, sha256, license } of sources) {
  assert.match(file, new RegExp(`^anDrop(Mi)?-${version.replaceAll('.', '\\.')}-${build}-source\\.zip$`));
  assert.ok(Number.isInteger(bytes) && bytes > 0);
  assert.match(sha256, /^[0-9a-f]{64}$/);
  assert.equal(license, file.startsWith('anDropMi-') ? 'AGPL-3.0-only' : 'GPL-3.0-only');
}

const page = JSON.parse(readFileSync(metadataPath, 'utf8'));
const files = sources.map(({ file, bytes }) => [file, bytes]);
if (folder) {
  assert.ok(build >= page.build, 'The download page must not go back to an earlier build.');
  page.version = version;
  page.build = build;
  page.packages = [['Apple Silicon', 'arm64'], ['Intel', 'x86_64']].map(([name, arch]) => {
    const file = `anDrop-${version}-${build}-${arch}.dmg`;
    const data = readFileSync(join(folder, file));
    files.push([file, data.length]);
    return { name, arch, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') };
  });
}
if (build === page.build) {
  const { url, sha256 } = release.third_party_source;
  assert.ok(url.startsWith('https://github.com/TakeruF/me/releases/download/androp-beta-'));
  assert.match(sha256, /^[a-f0-9]{64}$/);
  page.third_party_source = { url, sha256 };
  page.sources = sources.map(({ file, license, bytes, sha256 }) => ({ file, license, bytes, sha256 }));
  writeFileSync(metadataPath, JSON.stringify(page, null, 2) + '\n');
}

// Published links stay valid: entries are added, and an issued size never changes.
let code = readFileSync(functionPath, 'utf8');
const rows = new Map([...code.matchAll(/^ {2}\["([^"]+)", (\d+)\],$/gm)].map(([, file, bytes]) => [file, Number(bytes)]));
for (const [file, bytes] of files) {
  assert.ok(!rows.has(file) || rows.get(file) === bytes, `${file} was already published with a different size.`);
  rows.set(file, bytes);
}
const key = file => [-Number(file.split('-')[2]), file.endsWith('.zip') ? 1 : 0, file];
const sorted = [...rows].sort(([a], [b]) => {
  const [x, y] = [key(a), key(b)];
  return x[0] - y[0] || x[1] - y[1] || (x[2] < y[2] ? -1 : 1);
});
code = code.replace(/(const packages = new Map\(\[\n)[\s\S]*?(\]\);)/,
  (_, start, end) => start + sorted.map(([file, bytes]) => `  ["${file}", ${bytes}],\n`).join('') + end);
writeFileSync(functionPath, code);
console.log(`Updated ${files.length} files for ${version} (${build}).`);

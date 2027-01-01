# Takeru — Portfolio

A product-focused portfolio based on [TakeruF's GitHub profile](https://github.com/TakeruF/TakeruF).
Complete English, Japanese, Simplified Chinese and Korean introductions, expressive typography, original product screenshots, and a responsive layout.

## Content

- **Products:** anDrop, Nagi, InApp Alt Tab, Hanlu, Hanlu Dict, Token Meter, Furigana Keyboard, Per-App Language and more
- **Open source:** China Rail MCP, Japan Rail MCP, MCP Mail Core, Silkroad MCP
- **About:** introduction and technology stack
- **All work:** `/work` groups the public catalog by category, including clearly marked projects under development
- **Product introductions:** `/projects/<slug>` explains features, supported platforms and requirements, then links to the existing app, documentation or download destination

App versions, distribution links and changed product descriptions were checked against public stores and upstream release documentation on 2026-12-06. See [content sources and verification scope](docs/content-freshness.md). Screenshots in `public/projects/` come from the corresponding product assets; version-specific demo captures remain labeled with their original version. Token Meter is supported on macOS only.

This domain is for product introductions. Application hosting, local browser data, OAuth settings, release feeds and privacy-policy URLs are preserved. See [migration decisions](docs/domain-migration.md).

## Development

```bash
npm ci
npm run dev
```

```bash
npm run lint
npm run build
npm start
```

Built with Next.js, React, TypeScript, Lucide and local DM Sans and Noto Sans JP fonts.
Server Components render the pages. The shared header and galleries support client navigation and reduced motion.

- `src/app/[lang]/page.tsx` renders the localized homepage.
- `src/components/countries/` contains the language menu and its animations. The artwork lives in `public/media/countries/`.
- `src/lib/products.ts`: product introduction catalog
- `src/app/[lang]/work/page.tsx` renders the product directory.
- `src/app/[lang]/projects/[slug]/page.tsx` renders the product introductions.
- `src/app/globals.css`: visual system and responsive layouts
- `src/app/layout.tsx`: fonts, document language, and metadata
- `public/projects/`: optimized WebP versions of the original product screenshots

Development and production use separate build directories so running a build does not corrupt a live preview.

## EdgeOne deployment

Production domain: **https://takeruf.com**

EdgeOne Makers project `takeruf` is connected to `TakeruF/me`, production branch `main`.

- Framework preset: Next SSG
- Root directory: `./`
- Install command: `npm ci`
- Build command: `npm run build:edgeone`
- Output directory: `out`
- Acceleration region: Global (Chinese mainland excluded)

The EdgeOne build exports static HTML, CSS, JavaScript, fonts, and optimized images.
It does not require a running Node.js server, API keys, or runtime environment variables.
Every push to `main` automatically triggers a new production deployment.

The old Vercel portfolio uses `vercel.json` to permanently redirect to the matching path on takeruf.com. It uses the same static build and does not host another application.

## Languages

- `/en`, `/ja`, `/zh`, `/ko`: localized homepages, collections and product introductions.
- The header keeps the menu open while switching the current page to another language. The URL, browser history and gallery selection follow the switch.
- The theme follows the system by default. Light and dark overrides persist across visits. Selecting the monitor icon clears the override.
- Original product names, screenshot contents and signature copy such as “Curiosity, made useful.” remain in their original language.
- `src/lib/i18n/` provides translations for visible copy, accessible labels and metadata. Server-rendered content and language links work before JavaScript loads.
- `scripts/build-locales.mjs` exports all four languages together, preserves legacy URLs and creates the sitemap with language alternates.
- F1 Harmony uses the complete original standalone page with translated text and a matching language selector. Its original CSS, animation script and screenshots are preserved.
- Hanlu continues to link directly to `hanlu.app/about`. Product applications and lightweight tools keep their original hosting.

Run `npm run dev` and open `/ja`, `/en`, `/zh` or `/ko` to preview the site. Run `npm run build:edgeone` then `npm run verify:export` to check the assembled static site, including localized F1 Harmony pages and legacy redirects.

## Agent index

`/llms.txt` provides a concise English index of products, site languages, documentation, policies and source repositories. `src/app/llms.txt/route.ts` generates it from the public product catalog and existing English translations; hidden products are excluded and projects under development are labeled separately. Current versions and download requirements remain on the linked product pages.

The build places the English index at `out/llms.txt` and under each locale. `npm run verify:export` checks the root export and locale entry points and verifies that site-owned links lead to exported canonical pages. When adding a site-owned document that is not in a product's resource links, add it to the route's documentation list.

## Nagi

Nagi uses the shared product catalog, homepage and localized detail pages at `/{en,ja,zh,ko}/projects/nagi`. The legacy `/nagi` URL redirects using the browser language, with English as the fallback, like other legacy project routes. APKs stay at `/nagi/` so existing download URLs continue to work.

## anDrop

The privacy policy is published at `/{en,ja,zh,ko}/projects/androp/privacy`, linked from the app and product page. English and Chinese policy files mirror `TakeruF/androp`'s `docs/privacy.en.md` and `docs/privacy.md`; update those copies and the Japanese/Korean translations together when data handling changes. The policy distinguishes GitHub/Sparkle updates from the Mac App Store build configuration and does not imply App Store availability.

anDrop is listed under Everyday tools and at `/{en,ja,zh,ko}/projects/androp`, with GitHub Releases as its download destination. The short URL `/androp` redirects to the product page using the browser language, with English as the fallback, while retaining the query string and fragment. It uses the shared story layout (`product-stories.json`) like Token Meter and Nagi. Copy covers 1.4.0, including Xiaomi Share, optional Photos import and removal of successfully imported received copies, and original-file sending. Physical-test scope remains dated to the tested build: the Redmi K90 Pro Max result comes from a contributor's development build, not a 1.4.0 release retest. The four app views use fictional data and remain labeled as 1.2.0 captures. Chinese pages use the Simplified Chinese app captures; English, Japanese and Korean pages use the English captures. See [image sources and rights](docs/androp-assets.md).

### anDrop beta

`/androp/beta` redirects to `/zh/projects/androp/beta` in every browser language. The four localized pages are excluded from indexing and the sitemap. The download buttons use `/downloads/androp/` and the EdgeOne function streams the DMGs and source archives from the [site prerelease](https://github.com/TakeruF/me/releases/tag/androp-beta-14155). This leaves the stable anDrop release and Sparkle feed unchanged.

For a new beta, first publish the versioned DMGs, the source archives and the source section of the release notes. `scripts/package-corresponding-source.py` in `TakeruF/androp` creates the archives and `source-<build>.json`. Then run the following command, which updates `src/lib/androp-beta.json` and the download allowlist in `edge-functions/downloads/androp/[[default]].js` together and keeps all earlier links:

```sh
node scripts/update-androp-beta.mjs source-<build>.json <folder with both DMGs>
```

After deployment, run `scripts/check-license-compliance.py --online` in `TakeruF/androp` and check both DMGs against the SHA-256 values. GitHub’s automatic “Source code” files on these prereleases contain this website, not anDrop.

## Static image and security pipeline

`npm run dev`, `npm run build`, and `npm run build:edgeone` prepare responsive WebP variants from the original assets with Sharp. `src/lib/responsive-images.json` records the generated sizes; `public/_responsive/` is generated and ignored. Keep the original images, regenerate the manifest when replacing them, and deploy the complete export. The shared image component emits native `srcset`/`sizes` without an image server.

The locale build hashes the scripts in each trusted static HTML page, adds integrity attributes to local script files, and emits a per-page CSP in the document head. EdgeOne's root `edgeone.json` supplies frame restrictions and response headers; HSTS starts at 300 seconds for this hostname only. `npm run verify:export` validates script hashes, integrity attributes, responsive assets, and localized routes before deployment. Check browser console errors and gallery/theme/navigation behavior whenever the script pipeline changes.

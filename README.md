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

Built with Next.js, React, TypeScript, and Lucide. Typography uses DM Sans and Noto Sans JP through `next/font`.
The page is rendered as a Server Component. Motion uses CSS and respects reduced-motion preferences.

- `src/app/page.tsx`: product content, links, and page sections
- `src/lib/products.ts`: product introduction catalog
- `src/app/work/page.tsx`: product directory
- `src/app/projects/[slug]/page.tsx`: statically generated product introductions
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
- The header and footer switch language while retaining the current product.
- Original product names, screenshot contents and signature copy such as “Curiosity, made useful.” remain in their original language.
- `src/lib/i18n/`: authored translations for visible copy, accessible labels and metadata. Server-rendered translation keeps content readable before JavaScript loads; only the gallery controls hydrate.
- `scripts/build-locales.mjs`: builds four isolated static exports, assembles them under their locale prefixes, preserves legacy URLs, and creates the sitemap with language alternates.
- F1 Harmony uses the complete original standalone page with translated text and a matching language selector. Its original CSS, animation script and screenshots are preserved.
- Hanlu continues to link directly to `hanlu.app/about`. Product applications and lightweight tools keep their original hosting.

Run `npm run build:edgeone` then `npm run verify:export` to check the deployable artifact. A single-language development preview uses `SITE_LOCALE=zh SITE_BASE_PATH=/zh npm run dev` (replace `zh` as needed); use the assembled static output to test all four languages together.

## Agent index

`/llms.txt` provides a concise English index of products, site languages, documentation, policies and source repositories. `src/app/llms.txt/route.ts` generates it from the public product catalog and existing English translations; hidden products are excluded and projects under development are labeled separately. Current versions and download requirements remain on the linked product pages.

The locale build also places the English export at `out/llms.txt`. Each locale retains an English index, with upstream documentation links following that locale's catalog. `npm run verify:export` checks the root export and locale entry points and verifies that site-owned links lead to exported canonical pages. When adding a site-owned document that is not in a product's resource links, add it to the route's documentation list.

## Nagi

Nagi uses the shared product catalog, homepage and localized detail pages at `/{en,ja,zh,ko}/projects/nagi`. The legacy `/nagi` URL redirects using the browser language, with English as the fallback, like other legacy project routes. APKs stay at `/nagi/` so existing download URLs continue to work.

## anDrop

The privacy policy is published at `/{en,ja,zh,ko}/projects/androp/privacy`, linked from the app and product page. English and Chinese policy files mirror `TakeruF/androp`'s `docs/privacy.en.md` and `docs/privacy.md`; update those copies and the Japanese/Korean translations together when data handling changes. The policy distinguishes GitHub/Sparkle updates from the Mac App Store build configuration and does not imply App Store availability.

anDrop is listed under Everyday tools and at `/{en,ja,zh,ko}/projects/androp`, with GitHub Releases as its download destination. The short URL `/androp` redirects to the product page using the browser language, with English as the fallback, while retaining the query string and fragment. Copy covers 1.3.8, including optional Photos import and removal of successfully imported received copies, original-file sending, and the Huawei product-limit removal in 1.3.2. Historical physical-test scope remains dated to the tested build; it is not a new 1.3.8 device test. The four app views use fictional data and remain labeled as 1.2.0 captures. Chinese pages use the Simplified Chinese app captures; English, Japanese and Korean pages use the English captures. See [image sources and rights](docs/androp-assets.md).

## Static image and security pipeline

`npm run dev`, `npm run build`, and `npm run build:edgeone` prepare responsive WebP variants from the original assets with Sharp. `src/lib/responsive-images.json` records the generated sizes; `public/_responsive/` is generated and ignored. Keep the original images, regenerate the manifest when replacing them, and deploy the complete export. The shared image component emits native `srcset`/`sizes` without an image server.

The locale build hashes the scripts in each trusted static HTML page, adds integrity attributes to local script files, and emits a per-page CSP in the document head. EdgeOne's root `edgeone.json` supplies frame restrictions and response headers; HSTS starts at 300 seconds for this hostname only. `npm run verify:export` validates script hashes, integrity attributes, responsive assets, and localized routes before deployment. Check browser console errors and gallery/theme/navigation behavior whenever the script pipeline changes.

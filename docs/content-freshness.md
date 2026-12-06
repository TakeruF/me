# Product content sources

Checked on **2026-12-06 (JST)**. These are public distribution observations, not local source version numbers or fresh device tests. Keep homepage badges, `products.ts`, story facts, translations and export checks in step when refreshing versions.

| Product | Observed public version | Source |
| --- | --- | --- |
| anDrop | 1.3.8 | [Published release](https://github.com/TakeruF/androp/releases/tag/v1.3.8), [tagged manual](https://github.com/TakeruF/androp/blob/v1.3.8/README.en.md) |
| Nagi | Android 1.7.1 | [Google Play](https://play.google.com/store/apps/details?id=com.takeruf.nagi&hl=en) |
| Token Meter | 1.3.1 | [Published release](https://github.com/TakeruF/token_meter/releases/tag/v1.3.1) |
| InApp Alt Tab | 1.2.1 | [Published release](https://github.com/TakeruF/inapp-alt-tab/releases/tag/v1.2.1) |
| Per-App Language | Android 1.0.6 | [Google Play](https://play.google.com/store/apps/details?id=com.takeruf.perapplocale&hl=en), [release](https://github.com/TakeruF/android-perapp-language-selector/releases/tag/v1.0.6%2B10), [distribution policy](https://github.com/TakeruF/android-perapp-language-selector#download) |
| Hanlu | iOS / Android 2.0.0 | [App Store](https://apps.apple.com/jp/app/hanlu/id6760371605), [Google Play](https://play.google.com/store/apps/details?id=com.hanlu.app&hl=en), [current features](https://hanlu.app/about) |
| Hanlu Dict | iOS 1.0.4 / Android 1.0.6 | [App Store](https://apps.apple.com/jp/app/hanlu-dict/id6776096856), [Google Play](https://play.google.com/store/apps/details?id=com.hanlu.dict&hl=en), [official links](https://dict.hanlu.app/about) |
| Furigana Keyboard | Android 1.0.0-rc.5 (prerelease) | [Published release candidate](https://github.com/TakeruF/furigana_keyboard/releases/tag/v1.0.0-rc.5) |
| AI Dict | Android 0.4.0 (Beta) | [Published release](https://github.com/TakeruF/ai_dict/releases/tag/v0.4.0) |

Google Play's public page payload supplied the Android version strings and visible update notes. Apple's public lookup API for IDs `6760371605,6776096856` with `country=jp` supplied the iOS version strings. Store availability can vary by country and device.

Nagi's GitHub draft still described 1.7.1 as in review, while the public Play page listed 1.7.1 and “Reduced stuttering during scrolling.” The site follows the public store observation. The [1.7.0 feature notes](https://github.com/TakeruF/android-tab-browser/blob/v1.7.0/docs/releases/1.7.0.md) document clipboard suggestions and phone shortcuts; current upstream README documents Space-specific history. Draft/submission status alone is insufficient to call an update public.

For anDrop Photos import, the 1.3.8 release notes and [tagged privacy policy](https://github.com/TakeruF/androp/blob/v1.3.8/docs/privacy.en.md) agree that successfully imported received copies are removed from the save folder. The tagged README's older “all originals stay” sentence conflicts with them; do not copy that sentence. Existing localized site policies already contain the correct behavior.

No new distribution or feature claims were inferred for hidden/development projects. Original screenshot and physical-compatibility qualifications are retained.

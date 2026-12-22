export const LANGS = ["en", "ja", "zh", "ko"] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES = { en: "English", ja: "日本語", zh: "中文", ko: "한국어" };
export const LANG_TAGS = { en: "en", ja: "ja", zh: "zh-CN", ko: "ko" };
export const lettersOf = (word: string) => Array.from(word);
export const WORDS = {
  skip: { en: "Skip to content", ja: "本文へ移動", zh: "跳至正文", ko: "본문으로 이동" },
  menu: { en: "Menu", ja: "メニュー", zh: "菜单", ko: "메뉴" },
  code: { en: "Open source", ja: "オープンソース", zh: "开源", ko: "오픈 소스" },
  contact: { en: "Contact", ja: "お問い合わせ", zh: "联系我", ko: "연락하기" },
  work: { en: "Work", ja: "プロダクト", zh: "作品", ko: "프로덕트" },
  about: { en: "About", ja: "私について", zh: "关于我", ko: "소개" },
  theme: { en: "Theme", ja: "テーマ", zh: "主题", ko: "테마" },
  system: { en: "Use system setting", ja: "システムに合わせる", zh: "跟随系统", ko: "시스템 설정 따르기" },
  light: { en: "Light", ja: "ライト", zh: "浅色", ko: "라이트" },
  dark: { en: "Dark", ja: "ダーク", zh: "深色", ko: "다크" },
  language: { en: "Language", ja: "言語", zh: "语言", ko: "언어" },
} satisfies Record<string, Record<Lang, string>>;

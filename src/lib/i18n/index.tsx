import { Children, cloneElement, isValidElement, type ReactNode, type ReactElement } from "react";
import en from "./en.json";
import ja from "./ja.json";
import zh from "./zh.json";
import ko from "./ko.json";

export const locales = ["en", "ja", "zh", "ko"] as const;
export type Locale = (typeof locales)[number];
export const localeNames = { en: "English", ja: "日本語", zh: "中文", ko: "한국어" };
export type LocaleProps = { params: Promise<{ lang: Locale }> };
const dictionaries: Record<Locale, Record<string, string>> = { en, ja, zh, ko };
export function t(source: string, locale: Locale): string {
  const key = source.trim().replace(/\s+/g, " ");
  const translated = dictionaries[locale][key];
  if (translated !== undefined) return source.replace(source.trim(), translated);
  return source;
}
export function localizedHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (/^\/(en|ja|zh|ko)(\/|$|#|\?)/.test(href)) return href;
  return `/${locale}${href === "/" ? "" : href}`;
}
export function alternateLanguages(path: string) {
  return Object.fromEntries(
    locales.map((locale) => [
      locale === "zh" ? "zh-CN" : locale,
      `https://takeruf.com/${locale}${path === "/" ? "" : path}`,
    ]),
  );
}
export function localizedMetadata(locale: Locale, title: string, description: string, path: string) {
  const url = `https://takeruf.com${localizedHref(path, locale)}`;
  return {
    title: t(title, locale),
    description: t(description, locale),
    alternates: {
      canonical: localizedHref(path, locale),
      languages: {
        ...alternateLanguages(path),
        "x-default": `https://takeruf.com/en${path === "/" ? "" : path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "Takeru",
      title: t(title, locale),
      description: t(description, locale),
      url,
      locale: { en: "en_US", ja: "ja_JP", zh: "zh_CN", ko: "ko_KR" }[locale],
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => ({ en: "en_US", ja: "ja_JP", zh: "zh_CN", ko: "ko_KR" })[l]),
    },
    twitter: {
      card: "summary_large_image",
      title: t(title, locale),
      description: t(description, locale),
    },
  };
}

/** Translate server-rendered copy and accessible labels together. No DOM rewriting. */
export function localize(locale: Locale, node: ReactNode): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string") return t(child, locale);
    if (!isValidElement(child)) return child;
    const element = child as ReactElement<Record<string, unknown>>;
    const props = element.props;
    if (props["data-preserve-language"]) return child;
    const next: Record<string, unknown> = {};
    for (const key of ["alt", "title", "aria-label", "aria-roledescription"]) {
      if (typeof props[key] === "string") next[key] = t(props[key], locale);
    }
    if (typeof props.href === "string") next.href = localizedHref(props.href, locale);
    if (props.children !== undefined) next.children = localize(locale, props.children as ReactNode);
    return cloneElement(element, next);
  });
}

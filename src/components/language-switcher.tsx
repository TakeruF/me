"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type ReactNode, useTransition, useOptimistic } from "react";
import { CountryMenu, Word } from "./countries/country-menu";
import { LANGS, LANG_TAGS, WORDS, type Lang } from "./countries/words";

// This shell lives above [lang]. Only the server-rendered page and footer
// are replaced on a locale transition, so the open menu keeps its DOM.
export function SiteDocument({ head, children }: { head: ReactNode; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const part = pathname.split("/")[1] as Lang;
  const localized = LANGS.includes(part);
  const locale = localized ? part : "en";
  const [pending, startTransition] = useTransition();
  const [lang, choose] = useOptimistic(locale);
  const path = localized ? pathname.slice(3).replace(/\/$/, "") : "";
  const destination = (next: Lang) => "/" + next + path;
  function change(next: Lang) {
    startTransition(() => {
      choose(next);
      router.push(destination(next) + location.search + location.hash, { scroll: false });
    });
  }

  return (
    <html suppressHydrationWarning lang={LANG_TAGS[locale]}>
      {head}
      <body id="top">
        <a className="skip-link" href="#main">
          {WORDS.skip[lang]}
        </a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link className="wordmark" href={`/${lang}`} aria-label="Takeru">
              takeru<span>.</span>
            </Link>
            <Link
              className="work-link"
              href={`/${lang}/work`}
              aria-current={path === "/work" ? "page" : undefined}
            >
              <Word text={WORDS.work[lang]} lang={lang} fit late={150} />
            </Link>
            <a href="mailto:me@takeruf.com" className="contact-link">
              <Word text={WORDS.contact[lang]} lang={lang} fit late={170} />
            </a>
            <CountryMenu
              LinkComponent={Link}
              key={path}
              current={lang}
              path={path}
              onPick={change}
              onPreview={(next) => router.prefetch(destination(next))}
            />
          </div>
        </header>
        <div className="site-content" aria-busy={pending}>
          {children}
        </div>
      </body>
    </html>
  );
}

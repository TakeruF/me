import { type Locale, localize } from "@/lib/i18n";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Long-form layout for Token Meter's own documents (release notes, privacy
 * policy, setup guides). Body HTML is rendered from the app repository's
 * Markdown at build time, so it stays outside the phrase dictionaries.
 */
export function DocPage({
  locale,
  title,
  lead,
  backPath = "/projects/token-meter",
  backLabel = "Token Meterに戻る",
  children,
}: {
  locale: Locale;
  title: string;
  lead?: string;
  backPath?: string;
  backLabel?: string;
  children: React.ReactNode;
}) {
  return localize(
    locale,
    <>
      <main id="main">
        <section className="doc-hero wrap">
          <Link className="back-to-work" href={backPath}>
            <ArrowLeft size={15} aria-hidden="true" /> {backLabel}
          </Link>
          <h1>{title}</h1>
          {lead && <p className="doc-lead">{lead}</p>}
        </section>
        {children}
      </main>
    </>,
  );
}

/** Rendered Markdown. Content is authored in this repo, not user input. */
export function DocBody({ html }: { html: string }) {
  return <div className="doc-body" dangerouslySetInnerHTML={{ __html: html }} />;
}

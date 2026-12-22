import type { Metadata } from "next";
import { localizedMetadata, type LocaleProps } from "@/lib/i18n";
import { DocPage, DocBody } from "@/components/doc-page";
import { releaseNotes } from "@/lib/token-meter-docs";

const path = "/projects/token-meter/releases";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang: locale } = await params;
  return localizedMetadata(
    locale,
    "リリースノート — Token Meter",
    "Token Meterの全バージョンの変更点、動作環境、インストール方法。",
    path,
  );
}

export default async function TokenMeterReleases({ params }: LocaleProps) {
  const { lang: locale } = await params;
  return (
    <DocPage
      locale={locale}
      title="リリースノート"
      lead="Token Meterの全バージョンの変更点、動作環境、インストール方法。"
    >
      <div className="doc-wrap wrap">
        {releaseNotes(locale).map(({ version, html }) => (
          <article className="release-card" key={version}>
            <h2>Token Meter {version}</h2>
            <DocBody html={html} />
          </article>
        ))}
      </div>
    </DocPage>
  );
}

import type { Metadata } from "next";
import { DocBody, DocPage } from "@/components/doc-page";
import { localizedMetadata, type LocaleProps } from "@/lib/i18n";
import { privacyPolicyHtml } from "@/lib/per-app-language-docs";

const path = "/projects/per-app-language/privacy";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang: locale } = await params;
  return localizedMetadata(
    locale,
    "プライバシーポリシー — Per-App Language",
    "Per-App Languageが端末上でアクセス、利用、保存、保護する情報について。",
    path,
  );
}

export default async function PerAppLanguagePrivacy({ params }: LocaleProps) {
  const { lang: locale } = await params;
  return (
    <DocPage
      locale={locale}
      title="Per-App Languageのプライバシーポリシー"
      backPath="/projects/per-app-language"
      backLabel="Per-App Languageに戻る"
    >
      <div className="doc-wrap wrap">
        <article className="doc-card">
          <DocBody html={privacyPolicyHtml(locale)} />
        </article>
      </div>
    </DocPage>
  );
}

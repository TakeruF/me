import type { Metadata } from "next";
import { DocBody, DocPage } from "@/components/doc-page";
import { localizedMetadata, type LocaleProps } from "@/lib/i18n";
import { privacyPolicyHtml } from "@/lib/androp-docs";

const path = "/projects/androp/privacy";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang: locale } = await params;
  return localizedMetadata(
    locale,
    "プライバシーポリシー — anDrop",
    "anDropのファイル転送、ローカル保存、診断と配布経路別の更新通信について。",
    path,
  );
}

export default async function AndropPrivacy({ params }: LocaleProps) {
  const { lang: locale } = await params;
  return (
    <DocPage
      locale={locale}
      title="anDropのプライバシーポリシー"
      backPath="/projects/androp"
      backLabel="anDropに戻る"
    >
      <div className="doc-wrap wrap">
        <article className="doc-card">
          <DocBody html={privacyPolicyHtml(locale)} />
        </article>
      </div>
    </DocPage>
  );
}

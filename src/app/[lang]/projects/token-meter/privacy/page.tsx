import type { Metadata } from "next";
import { localizedMetadata, type LocaleProps } from "@/lib/i18n";
import { DocPage, DocBody } from "@/components/doc-page";
import { localizedDoc } from "@/lib/token-meter-docs";

const path = "/projects/token-meter/privacy";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang: locale } = await params;
  return localizedMetadata(
    locale,
    "プライバシーポリシー — Token Meter",
    "Token Meterが扱うデータ、外部送信、ローカル保存、ユーザーによる制御について。",
    path,
  );
}

export default async function TokenMeterPrivacy({ params }: LocaleProps) {
  const { lang: locale } = await params;
  return (
    <DocPage locale={locale} title="プライバシーポリシー">
      <div className="doc-wrap wrap">
        <article className="doc-card">
          <DocBody html={localizedDoc("privacy", locale)} />
        </article>
      </div>
    </DocPage>
  );
}

import type { Metadata } from "next";
import { localizedMetadata, type LocaleProps } from "@/lib/i18n";
import { DocPage, DocBody } from "@/components/doc-page";
import { sectionedDoc } from "@/lib/token-meter-docs";

const path = "/projects/token-meter/claude-sign-in";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang: locale } = await params;
  return localizedMetadata(
    locale,
    "Claude Codeのサインイン — Token Meter",
    "Token MeterのClaude連携で使う、サインインとキーチェーン許可の手順。",
    path,
  );
}

export default async function TokenMeterClaudeSignIn({ params }: LocaleProps) {
  const { lang: locale } = await params;
  return (
    <DocPage
      locale={locale}
      title="Claude Codeのサインインとキーチェーン許可"
      lead="Token MeterのClaude連携で使う、サインインとキーチェーン許可の手順。"
    >
      <div className="doc-wrap wrap">
        <article className="doc-card">
          <DocBody html={sectionedDoc("claude-sign-in", locale)} />
        </article>
      </div>
    </DocPage>
  );
}

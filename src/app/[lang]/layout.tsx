import { locales } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-chrome";
import { Snowfall } from "@/components/snowfall";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const locale = locales.find((value) => value === lang);
  if (!locale) notFound();
  return (
    <>
      {children}
      <SiteFooter locale={locale} />
      <Snowfall locale={locale} />
    </>
  );
}

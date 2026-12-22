import type { LocaleProps } from "@/lib/i18n";
import { MissingPage } from "../../not-found";

export const metadata = { robots: { index: false } };

export default async function NotFound({ params }: LocaleProps) {
  return <MissingPage locale={(await params).lang} />;
}

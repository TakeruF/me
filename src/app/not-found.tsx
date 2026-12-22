import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { localize, type Locale } from "@/lib/i18n";

export function MissingPage({ locale }: { locale: Locale }) {
  return localize(
    locale,
    <div className="not-found-page">
      <main id="main" className="not-found-main wrap">
        <section className="not-found-content" aria-labelledby="not-found-title">
          <div className="not-found-copy">
            <p className="not-found-kicker">404 / PAGE NOT FOUND</p>
            <h1 id="not-found-title">
              Wrong turn.
              <br />
              <em>Good taste.</em>
            </h1>
            <p className="not-found-description">
              The page you were looking for has moved, changed, or never made it into the build. The good
              stuff is still close by.
            </p>
            <div className="not-found-actions">
              <Link className="not-found-primary" href="/work">
                Explore the work <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link className="not-found-secondary" href="/">
                Return home
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>,
  );
}

export default function NotFound() {
  return <MissingPage locale="en" />;
}

import { type Locale, localize } from "@/lib/i18n";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export function SiteFooter({ locale }: { locale: Locale }) {
  return localize(
    locale,
    <footer className="site-footer wrap">
      <div className="footer-top">
        <p>
          See what’s <em>next.</em>
        </p>
        <a href="mailto:me@takeruf.com" className="footer-contact-link">
          me@takeruf.com <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="footer-bottom">
        <Link href="/" className="wordmark">
          takeru<span>.</span>
        </Link>
        <span>Made with curiosity in Tokyo.</span>
        <a href="#top">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>,
  );
}

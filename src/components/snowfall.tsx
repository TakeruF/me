import type { Locale } from "@/lib/i18n";
import { SeasonalEvent } from "./seasonal-event";
import styles from "./snowfall.module.css";

// Distribute even the first few flakes across the viewport on small screens.
const flakes = Array.from({ length: 180 }, (_, i) => ({
  left: `${(i * 61.803 + 3) % 100}%`,
  width: 2 + (i % 4),
  animationDuration: `${12 + (i * 7) % 15}s`,
  animationDelay: `-${(i * 7.73) % 26}s`,
}));

export function Snowfall({ locale }: { locale: Locale }) {
  return (
    <div className={styles.scene}>
      {flakes.map((style, i) => (
        <span className={styles.flake} key={i} style={style} />
      ))}
      <SeasonalEvent locale={locale}>
        <svg aria-hidden="true" className={styles.snowman} viewBox="0 0 40 48" fill="#f9fcff">
          <g stroke="#a8bfd2">
            <ellipse cx="21" cy="35" rx="14" ry="12" />
            <circle cx="20" cy="17" r="10" />
          </g>
          <g fill="#293746">
            <circle cx="15" cy="16" r="1.1" />
            <circle cx="22" cy="16" r="1.1" />
            <circle cx="19" cy="32" r="1.3" />
            <circle cx="19" cy="38" r="1.3" />
            <path d="M11 11Q12 -3 27 5L30 11Z" />
          </g>
          <path fill="#ed934b" d="M18 18L9 20L18 21Z" />
          <path stroke="#b94c40" strokeWidth="4" strokeLinecap="round" fill="none"
            d="M12 25Q20 28 29 24M26 26Q26 33 32 34" />
          <path stroke="#42576c" strokeWidth="4" strokeLinecap="round" d="M10 10L30 12" />
        </svg>
      </SeasonalEvent>
      <svg aria-hidden="true" className={styles.drift} viewBox="0 0 1000 20" preserveAspectRatio="none">
        <path fill="var(--ridge)" d="M0 2Q50 0 116 9T260 8T420 10T590 9T780 8T920 6Q965 0 1000 3V20H0Z" />
        <path fill="var(--snow)" d="M0 6Q54 4 107 12T245 13T385 12T575 13T740 12T910 10Q960 4 1000 7V20H0Z" />
      </svg>
    </div>
  );
}

"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { type ReactNode, Suspense, useEffect, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";
import { Fireworks } from "./fireworks";
import styles from "./snowfall.module.css";

const events = [
  { name: "santa", start: Date.parse("2026-12-01T00:00:00+09:00"), end: Date.parse("2026-12-25T06:00:00+09:00") },
  { name: "eve", start: Date.parse("2026-12-31T00:00:00+09:00"), end: Date.parse("2027-01-01T00:00:00+09:00") },
  { name: "newYear", start: Date.parse("2027-01-01T00:00:00+09:00"), end: Date.parse("2027-01-04T00:00:00+09:00") },
] as const;

function currentEvent(now = Date.now()) {
  return events.find(({ start, end }) => start <= now && now < end)?.name;
}

function subscribe(refresh: () => void) {
  let timer: number;
  function sync() {
    window.clearTimeout(timer);
    refresh();
    const now = Date.now();
    const next = events.flatMap(({ start, end }) => [start, end]).find(time => time > now);
    // Long gaps between holidays exceed the browser's signed 32-bit timer limit.
    if (next) timer = window.setTimeout(sync, Math.min(next - now, 2_000_000_000));
  }
  sync();
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pageshow", sync);
  };
}

const labels = {
  ja: ["雪だるまを押してサンタを呼ぶ", "花火を打ち上げる"],
  en: ["Tap the snowman to call Santa", "Launch fireworks"],
  ko: ["눈사람을 눌러 산타 부르기", "불꽃놀이 시작"],
  zh: ["点击雪人召唤圣诞老人", "燃放烟花"],
};

type Props = { locale: Locale; children: ReactNode };
type Holiday = NonNullable<ReturnType<typeof currentEvent>>;

export function SeasonalEvent(props: Props) {
  const holiday = useSyncExternalStore(subscribe, currentEvent, () => undefined);
  if (process.env.NODE_ENV === "development") {
    return (
      <Suspense fallback={props.children}>
        <Preview {...props} live={holiday} />
      </Suspense>
    );
  }
  return holiday ? <Celebration key={holiday} holiday={holiday} {...props} /> : props.children;
}

const previews = [
  ["santa", "12/24 サンタ", "2026-12-24T20:00:00+09:00"],
  ["snow", "12/25 朝6時〜 雪景色", "2026-12-25T06:00:00+09:00"],
  ["eve", "12/31 大みそか", "2026-12-31T20:00:00+09:00"],
  ["newYear", "1/1〜3 お正月", "2027-01-01T00:00:00+09:00"],
  ["winter", "1/4〜 雪景色", "2027-01-04T00:00:00+09:00"],
];

function Preview({ live, ...props }: Props & { live?: Holiday }) {
  const pathname = usePathname();
  const id = useSearchParams().get("season");
  const [replay, setReplay] = useState(0);
  const selected = previews.find(([key]) => key === id);
  if (!selected) return live ? <Celebration key={live} holiday={live} {...props} /> : props.children;

  const holiday = currentEvent(Date.parse(selected[2]));
  return (
    <>
      {holiday ? <Celebration key={selected[0] + replay} holiday={holiday} preview {...props} /> : props.children}
      <div className={styles.preview} lang="ja">
        <select aria-label="季節のプレビュー" value={selected[0]} onChange={e => {
          const url = new URL(location.href);
          url.searchParams.set("season", e.target.value);
          history.replaceState(null, "", url);
        }}>
          {previews.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
        {holiday && <button onClick={() => setReplay(n => n + 1)}>再生</button>}
        <a href={pathname}>終了</a>
      </div>
    </>
  );
}

function Celebration({ locale, children, holiday, preview }: Props & { holiday: Holiday; preview?: boolean }) {
  const santa = holiday === "santa";
  const [playing, setPlaying] = useState(!santa || !!preview);

  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setPlaying(false), reduced ? 2500 : 6000);
    return () => window.clearTimeout(timer);
  }, [playing]);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-label={labels[locale][santa ? 0 : 1]}
        onClick={() => (preview || currentEvent() === holiday) && setPlaying(true)}
      >
        {children}
      </button>
      {playing && (santa ? <div aria-hidden="true" className={styles.sleigh} /> : <Fireworks />)}
    </>
  );
}

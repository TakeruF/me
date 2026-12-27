"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type Link from "next/link";
import { useTheme } from "../theme-switcher";
import { Globe, moveIcons } from "./icons";
import { Land } from "./land";
import { LANGS, LANG_NAMES, LANG_TAGS, lettersOf, WORDS, type Lang } from "./words";
import styles from "./country-menu.module.css";

const stroke = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;
/** Tells `tell` how wide a thing is, now and whenever that changes: in a popup still shut everything is 0 wide at first. */
function measure(node: HTMLElement | null | undefined, tell: (width: number) => void) {
  if (!node) return;
  const read = () => {
      if (node.offsetWidth) tell(node.offsetWidth);
    },
    watch = new ResizeObserver(read);
  read();
  watch.observe(node);
  return () => watch.disconnect();
}

/**
 * A word that changes letter by letter: the old letters lift away in a blur while the new ones rise in under them, one
 * after another. `late` holds a row back so the change runs through the menu from the Language row. With `fit` the
 * word's box takes the new width smoothly; without it nothing around it moves.
 */
export function Word({
  text,
  lang,
  late = 0,
  fit = false,
}: {
  text: string;
  lang: Lang;
  late?: number;
  fit?: boolean;
}) {
  const [words, setWords] = useState([{ id: 0, text, lang }]),
    last = words[words.length - 1];
  if (last.text !== text) setWords([...words, { id: last.id + 1, text, lang }]);
  const box = useRef<HTMLSpanElement>(null),
    [width, setWidth] = useState<number>();
  useEffect(() => {
    if (words.length < 2) return;
    const timer = setTimeout(() => setWords((all) => all.filter((word) => word.id >= last.id)), 900);
    return () => clearTimeout(timer);
  }, [words.length, last.id]);
  useLayoutEffect(
    () => (fit ? measure(box.current?.lastElementChild as HTMLElement | null, setWidth) : undefined),
    [fit, last.id],
  );
  return (
    <span ref={box} className={styles.word} style={{ width, "--late": `${late}ms` } as CSSProperties}>
      <span className={styles.said}>{text}</span>
      {words.map((word) => (
        <span
          key={word.id}
          className={styles.letters}
          lang={LANG_TAGS[word.lang]}
          data-out={word !== last || undefined}
          data-new={word.id > 0 || undefined}
          aria-hidden="true"
        >
          {lettersOf(word.text).map((letter, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/**
 * The language in use as a small gray pill that is also the list it opens: pressed, the same pill grows over the menu
 * and the other names come into view round its own; choosing one shuts it round that name. It is never more than seven
 * rows high: a longer list scrolls inside it, fading out at an edge that has more behind it.
 */
const ROW = 32,
  PAD = 4,
  ROWS = 7;
function LangReel({
  langs,
  lang,
  label,
  turn,
  onOver,
  onPick,
}: {
  langs: readonly Lang[];
  lang: Lang;
  label: string;
  turn: number;
  onOver: (lang: Lang | null) => void;
  onPick: (lang: Lang) => void;
}) {
  const rows = Math.min(langs.length, ROWS),
    end = (langs.length - rows) * ROW,
    tall = rows * ROW + PAD * 2;
  const [open, setOpen] = useState(false),
    at = langs.indexOf(lang),
    [over, setOver] = useState(at),
    [wide, setWide] = useState(66);
  const id = useId(),
    root = useRef<HTMLSpanElement>(null),
    names = useRef<(HTMLSpanElement | null)[]>([]),
    list = useRef<HTMLSpanElement>(null);
  // How far the list is scrolled: as it stood when it was last shut, or far enough to have the first name in it.
  const [top, setTop] = useState(() => Math.min(end, Math.max(0, (at - rows + 1) * ROW)));
  const reveal = (index: number) => {
    const box = list.current;
    if (box) box.scrollTop = Math.min(index * ROW, Math.max(box.scrollTop, (index - rows + 1) * ROW));
  };
  useLayoutEffect(() => {
    if (list.current) list.current.scrollTop = top; /* once: from then on the list scrolls itself */
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => measure(names.current[at], (width) => setWide(width + 40)), [at]);
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  const eyed = open && over !== at ? langs[over] : null;
  useEffect(() => {
    onOver(eyed);
  }, [eyed, onOver]);
  const pick = (index: number) => {
    setOpen(false);
    setOver(index);
    if (index !== at) onPick(langs[index]);
    root.current?.focus({ preventScroll: true });
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOver(at);
        setOpen(true);
      } else {
        const next = (over + (event.key === "ArrowDown" ? 1 : -1) + langs.length) % langs.length;
        setOver(next);
        reveal(next);
      }
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) pick(over);
      else {
        setOver(at);
        setOpen(true);
      }
    } else if (event.key === "Tab") setOpen(false);
  };
  const shift = open ? "none" : `translateY(${14 - (at * ROW - top + ROW / 2 + PAD)}px)`;
  return (
    <span
      ref={root}
      className={styles.reel}
      data-open={open || undefined}
      style={{ width: open ? 148 : wide, height: open ? tall : 28 }}
      role="combobox"
      tabIndex={0}
      aria-label={label}
      aria-expanded={open}
      aria-haspopup="listbox"
      aria-controls={id}
      aria-activedescendant={open ? `${id}-${langs[over]}` : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={onKeyDown}
      onClick={() => {
        if (!open) {
          setOver(at);
          setOpen(true);
        }
      }}
    >
      <span
        id={id}
        role="listbox"
        aria-label={label}
        ref={list}
        tabIndex={-1}
        className={styles.names}
        style={{ transform: shift, height: tall }}
        data-above={(open && top > 1) || undefined}
        data-below={(open && top < end - 1) || undefined}
        onScroll={(event) => setTop(event.currentTarget.scrollTop)}
      >
        <span
          className={styles.over}
          aria-hidden="true"
          style={{ transform: `translateY(${over * ROW}px)` }}
        />
        {langs.map((code, i) => (
          <span
            key={code}
            id={`${id}-${code}`}
            data-lang={code}
            role="option"
            aria-selected={i === at}
            lang={LANG_TAGS[code]}
            className={styles.name}
            data-on={i === at || undefined}
            onPointerDown={() => {
              if (open) setOver(i);
            }}
            onPointerMove={() => {
              if (open && over !== i) setOver(i);
            }}
            onClick={(event) => {
              if (open) {
                event.stopPropagation();
                pick(i);
              }
            }}
          >
            <span
              ref={(node) => {
                names.current[i] = node;
              }}
            >
              {LANG_NAMES[code]}
            </span>
            <svg {...stroke} width="16" height="16" strokeWidth={2}>
              <path d="m5 12.5 4.5 4.500L19 7.500" />
            </svg>
          </span>
        ))}
      </span>
      <Globe turn={turn} className={styles.globe} />
    </span>
  );
}

type MenuProps = {
  current: Lang;
  path: string;
  LinkComponent?: typeof Link;
  onPick: (lang: Lang) => void;
  onPreview?: (lang: Lang) => void;
};

export function CountryMenu(props: MenuProps) {
  const { current, path } = props;
  const appearance = useTheme();
  // Keep the static links only until React takes over. The browser can paint
  // an open <details> before it dispatches toggle, including before hydration.
  const [visible, setVisible] = useState<boolean | null>(null);
  const readInitialOpen = useCallback((details: HTMLDetailsElement | null) => {
    if (details) setVisible(details.open);
  }, []);
  return (
    <details
      ref={readInitialOpen}
      className={`language-switcher ${styles.switcher}`}
      onToggle={(event) => setVisible(event.currentTarget.open)}
    >
      <summary
        aria-label={`${WORDS.menu[current]} · ${WORDS.language[current]} · ${LANG_NAMES[current]}`}
      >
        <svg {...stroke} width="21" height="21">
          <path d="M4 9h16M4 15h16" />
        </svg>
      </summary>
      {visible && <Panel {...props} appearance={appearance} />}
      {visible === null && (
        <nav className={styles.fallback} aria-label={WORDS.menu[current]}>
          <a href={`/${current}#open-source`}>{WORDS.code[current]}</a>
          <a href={`/${current}#about`}>{WORDS.about[current]}</a>
          <a href="https://github.com/TakeruF">GitHub</a>
          {LANGS.map((code) => (
            <a
              key={code}
              href={`/${code}${path}`}
              hrefLang={LANG_TAGS[code]}
              lang={LANG_TAGS[code]}
              aria-current={code === current ? "true" : undefined}
            >
              {LANG_NAMES[code]}
            </a>
          ))}
        </nav>
      )}
    </details>
  );
}

function Panel({
  current: lang,
  onPick,
  onPreview,
  LinkComponent,
  appearance,
}: MenuProps & { appearance: ReturnType<typeof useTheme> }) {
  const [previous, setPrevious] = useState(lang);
  const [turn, setTurn] = useState(0);
  if (previous !== lang) {
    setPrevious(lang);
    setTurn(turn + 1);
  }
  const [soon, setSoon] = useState<Lang | null>(null);
  const card = useRef<HTMLDivElement>(null),
    whole = useRef<HTMLDivElement>(null);
  const { preference, theme, select } = appearance;
  const night = theme === "dark";
  useEffect(() => {
    if (soon) onPreview?.(soon);
  }, [soon, onPreview]);

  // The card gives under the choice and springs back; its rows lift one after another, the nearest to the pill first.
  useEffect(() => {
    const menu = card.current;
    if (!turn || !menu || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const moves = [
      menu.animate(
        [
          { transform: "none" },
          { transform: "scale(.982)", offset: 0.28 },
          { transform: "scale(1.005)", offset: 0.66 },
          { transform: "none" },
        ],
        { duration: 720, easing: "ease-in-out" },
      ),
    ];
    [...menu.querySelectorAll<HTMLElement>("[data-row]")]
      .reverse()
      .forEach((row, i) =>
        moves.push(
          row.animate(
            [
              { transform: "none" },
              { transform: "translateY(-3px)", offset: 0.38 },
              { transform: "none" },
            ],
            { duration: 560, delay: 60 + i * 45, easing: "ease-in-out" },
          ),
        ),
      );
    if (whole.current) moves.push(...moveIcons(whole.current));
    return () => moves.forEach((move) => move.cancel());
  }, [turn]);
  const say = (key: keyof typeof WORDS) => WORDS[key][lang];

  const row = (href: string, icon: ReactNode, text: ReactNode) =>
    LinkComponent && href.startsWith("/") ? (
      <LinkComponent href={href} className={styles.item} data-row>
        {icon}
        {text}
      </LinkComponent>
    ) : (
      <a
        href={href}
        className={styles.item}
        data-row
        target={href.startsWith("https:") ? "_blank" : undefined}
        rel="noopener noreferrer"
      >
        {icon}
        {text}
      </a>
    );
  return (
    <div ref={whole} className={styles.set} data-dark={night || undefined} data-country-menu>
      <div className={styles.hang}>
        <div ref={card} className={styles.menu} data-dark={night || undefined}>
          <Land lang={lang} turn={turn} soon={soon} />
          {row(
            "/" + lang + "#open-source",
            <svg {...stroke}>
              <circle data-move="ring" cx="12" cy="12" r="9" strokeDasharray="57 0" />
              <path
                data-move="star"
                d="M12 7.5c.4 2.6 1.900 4.100 4.500 4.500-2.600.4-4.100 1.900-4.500 4.500-.4-2.600-1.900-4.100-4.500-4.500 2.600-.4 4.100-1.900 4.500-4.500Z"
              />
            </svg>,
            <Word text={say("code")} lang={lang} late={135} />,
          )}
          {row(
            "/" + lang + "#about",
            <svg {...stroke} data-move="bubble">
              <path d="M4 5.5h16v10H9l-5 4z" />
              {[8.4, 12, 15.6].map((x) => (
                <circle
                  key={x}
                  data-move="dot"
                  cx={x}
                  cy="10.5"
                  r="1.15"
                  fill="currentColor"
                  stroke="none"
                  opacity="0"
                />
              ))}
            </svg>,
            <Word text={say("about")} lang={lang} late={110} />,
          )}
          {row(
            "https://github.com/TakeruF",
            <span className={styles.mark} data-move="x">
              <svg {...stroke}>
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </span>,
            <span>GitHub</span>,
          )}
          <div className={styles.rule} />
          <div className={styles.setting} data-row>
            <Word text={say("theme")} lang={lang} late={60} />
            <span
              className={styles.seg}
              data-preference={preference}
              role="group"
              aria-label={say("theme")}
            >
              <span className={styles.thumb} aria-hidden="true" />
              <button
                type="button"
                aria-label={say("system")}
                title={say("system")}
                aria-pressed={preference === "system"}
                data-mode="system"
                onClick={(event) => select("system", event)}
              >
                <svg {...stroke} width="16" height="16">
                  <rect x="2" y="3.5" width="20" height="14" rx="2.5" />
                  <path d="M12 17.5v3M8 20.5h8" />
                </svg>
              </button>
              <button
                type="button"
                aria-label={say("light")}
                title={say("light")}
                aria-pressed={preference === "light"}
                data-mode="light"
                onClick={(event) => select("light", event)}
              >
                <svg {...stroke} width="16" height="16">
                  <circle cx="12" cy="12" r="4" />
                  <path
                    data-move="rays"
                    d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label={say("dark")}
                title={say("dark")}
                aria-pressed={preference === "dark"}
                data-mode="dark"
                onClick={(event) => select("dark", event)}
              >
                <svg {...stroke} width="16" height="16" data-move="moon">
                  <path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500Z" />
                </svg>
              </button>
            </span>
          </div>
          <div className={styles.setting} data-row>
            <Word text={say("language")} lang={lang} late={10} />
            <LangReel
              langs={LANGS}
              onOver={setSoon}
              lang={lang}
              turn={turn}
              label={say("language")}
              onPick={onPick}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

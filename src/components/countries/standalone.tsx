import { createRoot } from "react-dom/client";
import { useSyncExternalStore } from "react";
import { CountryMenu } from "./country-menu";
import "../header-background.css";
import { LANG_TAGS, type Lang } from "./words";
import dictionaries from "../../lib/i18n/f1.json";

// F1 is a hand-authored static document. Bind its translated text once;
// image elements and the original scroll observers stay alive throughout.
const path = "/projects/f1-harmony";
const container = document.querySelector<HTMLElement>(".locale-nav")!;
const getLanguage = () => location.pathname.split("/")[1] as Lang;
const words: Record<Lang, Record<string, string>> = { ...dictionaries, zh: {} };
const original = new Map(Object.keys(words.en).map((key) => [words[getLanguage()][key] ?? key, key]));
const updates: ((lang: Lang) => void)[] = [];

function bind(value: string, write: (text: string) => void) {
  const key = original.get(value.trim());
  if (key) updates.push((lang) => write(value.replace(value.trim(), () => words[lang][key] ?? key)));
}

const walker = document.createTreeWalker(document, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (container.contains(node) || node.parentElement?.matches("script,style")) continue;
  bind(node.textContent ?? "", (text) => {
    node.textContent = text;
  });
}
for (const el of document.querySelectorAll("[alt],[aria-label],meta[content]")) {
  if (container.contains(el)) continue;
  for (const name of ["alt", "aria-label", "content"]) {
    const value = el.getAttribute(name);
    if (value) bind(value, (text) => el.setAttribute(name, text));
  }
}
for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')) {
  if (container.contains(link)) continue;
  const target = link.getAttribute("href")!.slice(3);
  updates.push((lang) => {
    link.href = "/" + lang + target;
  });
}

function subscribe(notify: () => void) {
  function update() {
    const lang = getLanguage();
    updates.forEach((apply) => apply(lang));
    document.documentElement.lang = LANG_TAGS[lang];
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!.href =
      "https://takeruf.com/" + lang + path;
    notify();
  }
  window.addEventListener("popstate", update);
  window.addEventListener("language-selected", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("language-selected", update);
  };
}

function App() {
  const current = useSyncExternalStore(subscribe, getLanguage);
  return (
    <CountryMenu
      current={current}
      path={path}
      onPick={(lang) => {
        history.pushState(null, "", "/" + lang + path + location.search + location.hash);
        window.dispatchEvent(new Event("language-selected"));
      }}
    />
  );
}
createRoot(container).render(<App />);

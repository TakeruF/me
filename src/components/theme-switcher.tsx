"use client";

import { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";
type Preference = Theme | "system";
const storageKey = "takeru-theme";
const themeChangeEvent = "takeru-theme-change";
const normalize = (value: string | null | undefined): Preference =>
  value === "light" || value === "dark" ? value : "system";
const getPreference = () => normalize(document.documentElement.dataset.theme);
const systemColors = () => window.matchMedia("(prefers-color-scheme: dark)");
const getSystemTheme = (): Theme => (systemColors().matches ? "dark" : "light");

function subscribeToSystem(onChange: () => void) {
  const media = systemColors();
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function subscribeToPreference(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      document.documentElement.dataset.theme = normalize(event.newValue);
      onChange();
    }
  };
  window.addEventListener(themeChangeEvent, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(themeChangeEvent, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function useTheme() {
  const preference = useSyncExternalStore(
    subscribeToPreference,
    getPreference,
    (): Preference => "system",
  );
  const systemTheme = useSyncExternalStore(subscribeToSystem, getSystemTheme, (): Theme => "light");
  const theme = preference === "system" ? systemTheme : preference;
  const activeTransition = useRef<ViewTransition | null>(null);
  const themeRequest = useRef(0);
  function select(nextTheme: Preference, event: React.MouseEvent<HTMLButtonElement>) {
    if (preference === nextTheme && !activeTransition.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.detail === 0 ? rect.left + rect.width / 2 : event.clientX;
    const y = event.detail === 0 ? rect.top + rect.height / 2 : event.clientY;
    const request = ++themeRequest.current;
    activeTransition.current?.skipTransition();
    const root = document.documentElement;
    const applyTheme = () => {
      if (request !== themeRequest.current) return;
      // Commit the icon with the theme so both appear in the new snapshot.
      flushSync(() => {
        root.dataset.theme = nextTheme;
        window.dispatchEvent(new Event(themeChangeEvent));
      });
      try {
        if (nextTheme === "system") localStorage.removeItem(storageKey);
        else localStorage.setItem(storageKey, nextTheme);
      } catch {
        // Keep the toggle working when browser storage is unavailable.
      }
    };

    const nextColor = nextTheme === "system" ? systemTheme : nextTheme;
    if (
      nextColor === theme ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      applyTheme();
      return;
    }

    // Match ninan.cloud: percentage coordinates also work at zoom / HiDPI.
    const origin = `${((x / innerWidth) * 100).toFixed(2)}% ${((y / innerHeight) * 100).toFixed(2)}%`;
    root.dataset.themeTransition = "";
    const transition = document.startViewTransition(applyTheme);
    activeTransition.current = transition;
    void transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0% at ${origin})`, `circle(150% at ${origin})`] },
          {
            duration: 600,
            easing: "cubic-bezier(0.2, 0.7, 0, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Skipping the animation still applies the theme through its callback.
        transition.skipTransition();
      });
    void transition.finished
      .catch(() => {})
      .then(() => {
        if (activeTransition.current === transition) {
          activeTransition.current = null;
          delete root.dataset.themeTransition;
        }
      });
  }
  return { preference, theme, select };
}

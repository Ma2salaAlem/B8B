"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { rate } from "./booking";
import { themeKey } from "./theme";
import type { Label } from "./stays";

type Language = "en" | "am";
type Currency = "ETB" | "USD";
export function useStored<T>(key: string, initial: T) {
  const [value, set] = useState<T>(initial);
  const [loaded, ready] = useState(false);
  useEffect(() => {
    try {
      const data = localStorage.getItem("betnet:1:" + key);
      if (data !== null) set(JSON.parse(data));
    } catch {
      /* Browsers may disallow storage in private windows. */
    }
    ready(true);
  }, [key]);
  useEffect(() => {
    if (loaded) {
      try {
        if (value === null) localStorage.removeItem("betnet:1:" + key);
        else localStorage.setItem("betnet:1:" + key, JSON.stringify(value));
      } catch {
        /* Keep state for this session. */
      }
    }
  }, [key, loaded, value]);
  return [value, set] as const;
}
function useTheme() {
  const [dark, update] = useState(false);
  // The head script has already applied the saved preference before the first paint.
  useLayoutEffect(() => {
    update(document.documentElement.dataset.theme === "dark");
  }, []);
  function setDark(value: boolean) {
    document.documentElement.dataset.theme = value ? "dark" : "light";
    update(value);
    try {
      localStorage.setItem(themeKey, String(value));
    } catch { /* The selection still applies to this tab. */ }
  }
  return { dark, setDark };
}

function usePreferences() {
  const [lang, setLang] = useStored<Language>("lang", "en");
  const [currency, setCurrency] = useStored<Currency>("currency", "ETB");
  const { dark, setDark } = useTheme();
  const am = lang === "am";
  const usd = currency === "USD";
  const t = (en: string, amharic: string) => (am ? amharic : en);
  const label = (pair: Label) => pair[am ? 1 : 0];
  const money = (etb: number, detailed = false) => {
    const digits = usd && detailed ? 2 : 0;
    const n = (usd ? etb / rate : etb).toLocaleString("en-US", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    return usd ? "$" + n : n + t(" ETB", " ብር");
  };
  const guestLabel = (num: number) =>
    t(num === 1 ? "1 guest" : num + " guests", num === 1 ? "1 እንግዳ" : num + " እንግዶች");
  const date = (day: string, year = false) =>
    day
      ? new Date(day + "T12:00:00").toLocaleDateString(am ? "am-ET-u-ca-gregory" : "en-US", {
          month: "short",
          day: "numeric",
          year: year ? "numeric" : undefined,
        })
      : "";
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return {
    dark,
    setDark,
    lang,
    setLang,
    currency,
    setCurrency,
    am,
    usd,
    t,
    label,
    money,
    guestLabel,
    date,
  };
}

const Preferences = createContext<ReturnType<typeof usePreferences> | null>(null);
export const useLocale = () => useContext(Preferences)!;
export function LocaleProvider({ children }: { children: ReactNode }) {
  return <Preferences.Provider value={usePreferences()}>{children}</Preferences.Provider>;
}

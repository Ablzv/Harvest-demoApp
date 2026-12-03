import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { DICT } from "./i18n";
import type { Dict, Lang, Theme } from "./i18n";

type SettingsValue = {
  lang: Lang;
  theme: Theme;
  dict: Dict;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
};

const SettingsContext = createContext<SettingsValue | null>(null);

const LANG_KEY = "harvest-demo:lang";
const THEME_KEY = "harvest-demo:theme";

const read = (key: string): string | null => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const save = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
};

const initialLang = (): Lang => {
  const stored = read(LANG_KEY);
  return stored === "uz" || stored === "ru" || stored === "en" ? stored : "uz";
};

const initialTheme = (): Theme => {
  const stored = read(THEME_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    const dict = DICT[lang];
    const root = document.documentElement;
    root.lang = lang;
    root.dataset.lang = lang;
    save(LANG_KEY, lang);
    document.title = dict.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", dict.meta.description);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    save(THEME_KEY, theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#060907" : "#f3f5ec");
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    [],
  );

  const value = useMemo<SettingsValue>(
    () => ({ lang, theme, dict: DICT[lang], setLang, toggleTheme }),
    [lang, theme, toggleTheme],
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings(): SettingsValue {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings() SettingsProvider ichida ishlatilishi kerak.");
  }
  return context;
}

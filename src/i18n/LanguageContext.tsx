import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GAMES } from "../data/games";
import { BRAND } from "../data/content";
import { LANGUAGES, translate, type Lang, type TranslateVars } from "./translations";
import { translateGameName } from "./gameNames";

const STORAGE_KEY = "playarena-lang";

const DEFAULT_VARS: TranslateVars = { brand: BRAND.name, count: GAMES.length };

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: string, vars?: TranslateVars) => string;
  /** Display name for a game; `game.name` itself stays English for lookups. */
  tGame: (name: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) return saved as Lang;
  } catch {
    // localStorage unavailable (private mode) — fall back to English
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    const meta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const t = useCallback(
    (text: string, vars?: TranslateVars) =>
      translate(lang, text, { ...DEFAULT_VARS, ...vars }),
    [lang]
  );

  const tGame = useCallback((name: string) => translateGameName(lang, name), [lang]);

  const value = useMemo(() => ({ lang, setLang, t, tGame }), [lang, setLang, t, tGame]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used inside <LanguageProvider>");
  return ctx;
}

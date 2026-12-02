import { useEffect, useRef, useState } from "react";
import { LANGUAGES } from "../i18n/translations";
import { useI18n } from "../i18n/LanguageContext";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lang-switcher" ref={rootRef}>
      <button
        type="button"
        className="lang-toggle interactable"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("Language")}
        onClick={() => setOpen((o) => !o)}
      >
        <span aria-hidden>🌐</span>
        <span>{current.short}</span>
        <span className="lang-caret" aria-hidden>
          ▾
        </span>
      </button>
      {open ? (
        <ul className="lang-menu" role="listbox" aria-label={t("Language")}>
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                className={`lang-option interactable${l.code === lang ? " active" : ""}`}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
              >
                <span className="lang-option-code">{l.short}</span>
                <span dir={l.dir}>{l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

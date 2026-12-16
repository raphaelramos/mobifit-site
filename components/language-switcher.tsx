"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";

const LOCALES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "es", label: "Español", flag: "🇪🇸" },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("common");
  const [isOpen, setIsOpen] = useState(false);
  const selected = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];

  function selectLocale(code: string) {
    if (code !== locale) {
      // eslint-disable-next-line react-hooks/immutability
      document.cookie = `locale=${code}; path=/; max-age=31536000; samesite=lax`;
      window.location.reload();
    }
    setIsOpen(false);
  }

  return (
    <div className="language-switcher">
      <button
        type="button"
        className="language-select"
        aria-label={t("language")}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setIsOpen(false);
        }}
      >
        <span aria-hidden="true">{selected.flag}</span>
        <span>{selected.label}</span>
        <span className={`language-chevron${isOpen ? " is-open" : ""}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <div className="language-options" role="listbox" aria-label={t("language")}>
          {LOCALES.map((item) => (
            <button
              type="button"
              role="option"
              aria-selected={item.code === locale}
              className="language-option"
              key={item.code}
              onClick={() => selectLocale(item.code)}
            >
              <span aria-hidden="true">{item.flag}</span>
              <span>{item.label}</span>
              {item.code === locale && <span className="language-option-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

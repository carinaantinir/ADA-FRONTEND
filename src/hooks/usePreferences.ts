import { useEffect, useState } from "react";
import i18n from '../i18n'

type Theme = "light" | "dark";
type Language = "es" | "en";

export function usePreferences() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme");

    if (saved === "light" || saved === "dark") return saved;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");

    if (saved === "es" || saved === "en") return saved;

    return navigator.language.startsWith("es") ? "es" : "en";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
  document.documentElement.lang = language
  localStorage.setItem('language', language)
  void i18n.changeLanguage(language)
}, [language])

  return { theme, setTheme, language, setLanguage };
}

import { T, type Lang } from "../data/content";

const STORAGE_KEY = "nosidev:lang";

export function getLang(): Lang {
  return document.documentElement.lang.toLowerCase().startsWith("en") ? "en" : "es";
}

function translate(lang: Lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (!key) return;

    const value = T[lang][key];
    if (value !== undefined) element.textContent = value;
  });

  const toggle = document.querySelector<HTMLButtonElement>("[data-lang-toggle]");
  if (toggle) {
    const nextLang = lang === "es" ? "English" : "Español";
    toggle.textContent = lang === "es" ? "EN" : "ES";
    toggle.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
    toggle.setAttribute("title", nextLang);
  }

  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

export function setLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* localStorage can be unavailable in private mode */
  }

  translate(lang);
}

export function initI18n() {
  const toggle = document.querySelector<HTMLButtonElement>("[data-lang-toggle]");

  toggle?.addEventListener("click", () => {
    setLang(getLang() === "es" ? "en" : "es");
  });

  translate(getLang());
}

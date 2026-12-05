import { config } from "../config.js";

const cache = {};
export async function getLanguage(lang) {
  if (cache[lang]) return cache[lang];
  const response = await fetch(`locales/${lang}.json`);
  if (!response.ok) throw new Error(`Could not load ${lang} translations`);
  cache[lang] = await response.json();
  return cache[lang];
}
export function resolve(obj, path, fallback = "") {
  return path.split(".").reduce((value, key) => value?.[key], obj) ?? fallback;
}
export async function setLanguage(lang) {
  const translations = await getLanguage(lang);
  document.documentElement.lang = lang === "si" ? "si" : "en";
  document.documentElement.dir = "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = resolve(translations, el.dataset.i18n);
    if (value) el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const value = resolve(translations, el.dataset.i18nPlaceholder);
    if (value) el.placeholder = value;
  });
  document.querySelectorAll("[data-lang]").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === lang));
  localStorage.setItem("esl-language", lang);
  document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang, translations } }));
  return translations;
}
export function savedLanguage() {
  return localStorage.getItem("esl-language") || config.defaultLanguage;
}

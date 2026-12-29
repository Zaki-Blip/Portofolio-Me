import id from "../i18n/id.json";
import en from "../i18n/en.json";

const STORAGE_KEY = "lang";
const SUPPORTED = ["id", "en"];
const FALLBACK = "id";
const dictionaries = { id, en };

function readStoredLang() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(value) ? value : null;
  } catch {
    return null;
  }
}

function storeLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Mode privat atau storage penuh: pilihan bahasa cukup berlaku di sesi ini.
  }
}

function lookup(dictionary, path) {
  const value = path
    .split(".")
    .reduce((node, key) => (node && typeof node === "object" ? node[key] : undefined), dictionary);

  return typeof value === "string" ? value : undefined;
}

function translate(lang) {
  const dictionary = dictionaries[lang] ?? dictionaries[FALLBACK];
  if (document.documentElement.lang !== lang) document.documentElement.lang = lang;

  // Tulis ke DOM hanya bila teks benar-benar berubah. Pada muatan pertama
  // berbahasa Indonesia, teks di HTML sudah sama, jadi tidak ada penulisan
  // ulang yang memicu style/layout baru sebelum halaman pertama kali dilukis.
  function setText(element, text) {
    if (text !== undefined && element.textContent !== text) element.textContent = text;
  }

  function setAttr(element, name, text) {
    if (text !== undefined && element.getAttribute(name) !== text) element.setAttribute(name, text);
  }

  for (const element of document.querySelectorAll("[data-i18n]")) {
    setText(element, lookup(dictionary, element.dataset.i18n));
  }

  for (const element of document.querySelectorAll("[data-i18n-label]")) {
    setAttr(element, "aria-label", lookup(dictionary, element.dataset.i18nLabel));
  }

  for (const element of document.querySelectorAll("[data-i18n-alt]")) {
    setAttr(element, "alt", lookup(dictionary, element.dataset.i18nAlt));
  }

  for (const element of document.querySelectorAll("meta[data-i18n-content]")) {
    setAttr(element, "content", lookup(dictionary, element.dataset.i18nContent));
  }

  const page = document.body.dataset.page;
  const title = page ? lookup(dictionary, `pages.${page}.title`) : undefined;
  if (title !== undefined && document.title !== title) document.title = title;

  // Satu tombol toggle: label berisi kode bahasa tujuan, aria-label menjelaskan aksinya.
  const nextLang = lang === "id" ? "en" : "id";
  for (const button of document.querySelectorAll("[data-lang-toggle]")) {
    setAttr(button, "aria-label", lookup(dictionary, lang === "id" ? "common.langToEn" : "common.langToId"));
    const code = button.querySelector(".lang-toggle__code");
    if (code) {
      setText(code, nextLang.toUpperCase());
      setAttr(code, "lang", nextLang);
    }
  }
}

export function initI18n() {
  let lang = readStoredLang() ?? FALLBACK;
  translate(lang);

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-lang-toggle]")) return;

    lang = lang === "id" ? "en" : "id";
    storeLang(lang);
    translate(lang);
    window.dispatchEvent(new CustomEvent("i18n:updated", { detail: { lang } }));
  });
}

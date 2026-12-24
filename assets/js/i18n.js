import en from "./data/en.js";
import es from "./data/es.js";

const STORAGE_KEY = "lang";
const DEFAULT_LANGUAGE = "en";
const languages = { en, es };

let current = readSaved();

// localStorage can throw when the browser blocks site data
function readSaved() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return Object.hasOwn(languages, saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export const getLanguage = () => current;
export const getContent = () => languages[current];

export function setLanguage(language) {
  current = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The choice still applies to the current page
  }
}

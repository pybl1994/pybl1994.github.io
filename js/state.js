/* ============================================================
   js/state.js — shared application state.
   Think of this as a small Python module holding globals that
   several other modules need. ES modules are like Python
   imports: `import { currentLanguage } from './state.js'`
   always sees the current value, even after it changes here.
   ============================================================ */

/* The visitor's language: 'en' or 'zh'. Saved in localStorage
   under the key 'bf-lang' so the choice survives reloads. */
export let currentLanguage = 'en';
try {
  const saved = window.localStorage.getItem('bf-lang');
  if (saved === 'zh' || saved === 'en') currentLanguage = saved;
} catch (error) { /* private browsing etc. — English it is */ }

export function setCurrentLanguage(language) {
  currentLanguage = language === 'zh' ? 'zh' : 'en';
}

/* pick('Hello', '你好') returns the string for the current
   language. Used everywhere bilingual text is built in JS. */
export function pick(english, chinese) {
  return currentLanguage === 'zh' ? chinese : english;
}

/* Respect the operating system's reduced-motion setting:
   animations calm down or stop for visitors who ask for that. */
export const prefersReducedMotion = Boolean(
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
);

/* What the visitor is currently looking at (for re-rendering
   in the other language without losing their place). */
export const appState = {
  currentCourse: null,
  currentPost: null,
};

/* Language-refresh registry: modules register a function here
   and language.js calls them all, in registration order,
   whenever the language changes. This avoids circular imports
   between language.js and every module that renders text. */
const languageRefreshCallbacks = [];
export function registerLanguageRefresh(callback) {
  languageRefreshCallbacks.push(callback);
}
export function runLanguageRefreshCallbacks() {
  for (const callback of languageRefreshCallbacks) callback();
}

/* Escape text before inserting it into HTML strings, so a
   stray '<' in content can never break the page markup. */
export function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

/* ============================================================
   js/language.js — EN / 中文 switching.
   Static text in index.html carries data-i18n="key" attributes
   and is filled from data/translations.js. Dynamic text is
   re-rendered by each module via the registry in state.js.
   ============================================================ */

import { UI_TEXT } from '../data/translations.js';
import {
  currentLanguage, setCurrentLanguage, pick,
  runLanguageRefreshCallbacks,
} from './state.js';

export function applyStaticText(){
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var v=UI_TEXT[el.getAttribute("data-i18n")]; if(v) el.textContent=v[currentLanguage];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){
    var v=UI_TEXT[el.getAttribute("data-i18n-html")]; if(v) el.innerHTML=v[currentLanguage];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    var v=UI_TEXT[el.getAttribute("data-i18n-ph")];
    if(v){ el.setAttribute("placeholder",v[currentLanguage]); el.setAttribute("aria-label",pick("Search courses","搜索课程")); }
  });
  document.querySelectorAll("[data-lang-btn]").forEach(function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-lang-btn")===currentLanguage ? "true":"false");
  });
}
export function setLanguage(lang, save){
  var y=window.scrollY||0;
  setCurrentLanguage(lang);
  if(save!==false){ try{ window.localStorage.setItem("bf-lang",currentLanguage); }catch(e){} }
  document.documentElement.setAttribute("lang", currentLanguage==="zh"?"zh-CN":"en");
  document.body.setAttribute("data-lang",currentLanguage);
  document.title=pick("Binghan & Friends — A little world for curious minds","Binghan & Friends — 一起探索，一起学习");
  applyStaticText();
  /* every module that renders text re-renders itself */
  runLanguageRefreshCallbacks();
  window.scrollTo(0,y);
}
/* The EN | 中文 pill in the header. */
export function initLanguageToggle() {
  document.querySelectorAll('[data-lang-btn]').forEach(function (button) {
    button.addEventListener('click', function () {
      setLanguage(button.getAttribute('data-lang-btn'));
    });
  });
}

/* ============================================================
   js/main.js — entry point. Imports every module and starts
   them in the same order the original single-file script ran,
   then applies the saved language (which triggers the first
   render of every dynamic section).
   ============================================================ */

import { currentLanguage, registerLanguageRefresh, appState } from './state.js';
import { setLanguage, initLanguageToggle } from './language.js';
import {
  renderSubjectGrid, renderPills, renderCourses,
} from './catalogue.js';
import { initNavigation, courseDemoAnimation } from './navigation.js';
import { openCourse, initPdfModal } from './course-page.js';
import { initCalculusDemo } from './calculus-demo.js';
import {
  renderHomePosts, renderPostPills, renderPostList, openPost,
} from './blog.js';
import { initSkyCarousel, initPaperGallery } from './gallery.js';
import { initSeasons, initRainBackdrop, onRainSyncNeeded } from './seasons.js';
import { initCosmicGateway } from './cosmic-gateway.js';
import { refreshAudioLabel } from './audio.js';

/* Start modules in original order. Each is isolated: one module
   failing in a particular browser must not kill the door. */
function safe(name, fn) {
  try { return fn(); } catch (e) { if (window.console) console.error(name, e); return undefined; }
}
safe('language', initLanguageToggle);
safe('navigation', initNavigation);
safe('pdf', initPdfModal);
const refreshCalculusLanguage = safe('calculus', initCalculusDemo);
const refreshSkyLanguage = safe('sky', initSkyCarousel);
const refreshPaperLanguage = safe('papers', initPaperGallery);
const seasons = safe('seasons', initSeasons) || { refreshLanguage: function () {} };
safe('rain', initRainBackdrop);
const refreshGatewayLanguage = safe('gateway', initCosmicGateway);

/* When the language changes, re-render everything dynamic,
   in the same order the original setLang() did. */
registerLanguageRefresh(renderSubjectGrid);
registerLanguageRefresh(renderPills);
registerLanguageRefresh(renderCourses);
registerLanguageRefresh(renderHomePosts);
registerLanguageRefresh(renderPostPills);
registerLanguageRefresh(renderPostList);
registerLanguageRefresh(function reopenCourseInNewLanguage() {
  if (appState.currentCourse &&
      document.getElementById('detail').className.indexOf('open') > -1) {
    const param = courseDemoAnimation.param;
    openCourse(appState.currentCourse, true);
    courseDemoAnimation.param = param;
    const slider = document.getElementById('paramSlider');
    if (slider) slider.value = Math.round(param * 100);
  }
});
registerLanguageRefresh(function reopenPostInNewLanguage() {
  if (appState.currentPost &&
      document.getElementById('postView').className.indexOf('open') > -1) {
    openPost(appState.currentPost, true);
  }
});
if (refreshCalculusLanguage) registerLanguageRefresh(refreshCalculusLanguage);
if (refreshSkyLanguage) registerLanguageRefresh(refreshSkyLanguage);
if (refreshPaperLanguage) registerLanguageRefresh(refreshPaperLanguage);
if (refreshGatewayLanguage) registerLanguageRefresh(refreshGatewayLanguage);
registerLanguageRefresh(seasons.refreshLanguage);
registerLanguageRefresh(refreshAudioLabel);

/* First render, in the visitor's saved language. */
safe('first-render', function () { setLanguage(currentLanguage, false); });
window.__bfReady = true;

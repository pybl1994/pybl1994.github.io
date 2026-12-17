/* ============================================================
   js/seasons.js — the four seasons. The visitor picks one at
   the Cosmic Gateway (or from the little Earth in the nav);
   the choice is saved in localStorage ('bf-season') and the
   homepage backdrop painting + accent colours follow.
   Also: the backdrop video only plays while home is visible.
   ============================================================ */

import { currentLanguage, pick } from './state.js';

/* Filled in by initSeasons(); read by cosmic-gateway.js. */
export let currentSeason = 'summer';
export let seasonBase = function () { return null; };
export let backgroundFlags = { prefersReducedMotion: false, saveData: false };
let applySeasonExport = function () {};
export function applySeason(season, save) { applySeasonExport(season, save); }

/* Callbacks registered by other modules (avoids circular imports). */
let rainSyncCallback = null;
let seasonChangedCallback = null;
export function onRainSyncNeeded(callback) { rainSyncCallback = callback; }
export function onSeasonChanged(callback) { seasonChangedCallback = callback; }

/* ============================================================
   Seasons — one little Earth, four tilts of light.
   The visitor chooses at the Cosmic Gateway (or any time from
   the small Earth in the navigation); the choice is remembered
   and the homepage backdrop painting follows: sakura petals,
   summer rain, drifting maple, snow on bare branches — the
   same composition in four watercolours.
   ============================================================ */
export function initSeasons() {
  var SEASONS={
    spring:{en:"Vernal Equinox",zh:"春分",subEn:"cherry blossoms, soft light",subZh:"樱花与柔光",base:"season-spring-sakura"},
    summer:{en:"Summer Solstice",zh:"夏至",subEn:"green leaves, gentle rain",subZh:"绿意与细雨",base:"season-summer-rain"},
    autumn:{en:"Autumnal Equinox",zh:"秋分",subEn:"maple leaves drifting",subZh:"枫叶飘落",base:"season-autumn-maple"},
    winter:{en:"Winter Solstice",zh:"冬至",subEn:"snow on bare branches",subZh:"雪覆枝头",base:"season-winter-snow"}
  };
  var prefersReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData=!!(navigator.connection&&navigator.connection.saveData);
  var current=document.body.getAttribute("data-season");
  if(!SEASONS[current]) current="summer";
  var video=document.getElementById("rainVideo");
  var loadedBase="season-summer-rain"; /* what the markup ships with */

  currentSeason = current;
  seasonBase = function (s) { return SEASONS[s] ? SEASONS[s].base : null; };
  backgroundFlags = { prefersReducedMotion: prefersReducedMotion, saveData: saveData };

  function paintBackdrop(){
    var base=SEASONS[current].base;
    if(!video||base===loadedBase) return;
    loadedBase=base;
    /* literal paths per season, so the single-file bundler can
       inline them (constructed paths would 404 in the bundle) */
    var POSTERS={
      spring:"assets/images/season-spring-sakura-poster.jpg",
      summer:"assets/images/season-summer-rain-poster.jpg",
      autumn:"assets/images/season-autumn-maple-poster.jpg",
      winter:"assets/images/season-winter-snow-poster.jpg"
    };
    var VIDEOS={
      spring:["assets/video/season-spring-sakura.webm","assets/video/season-spring-sakura.mp4"],
      summer:["assets/video/season-summer-rain.webm","assets/video/season-summer-rain.mp4"],
      autumn:["assets/video/season-autumn-maple.webm","assets/video/season-autumn-maple.mp4"],
      winter:["assets/video/season-winter-snow.webm","assets/video/season-winter-snow.mp4"]
    };
    video.poster=POSTERS[current];
    if(saveData){ video.removeAttribute("poster"); video.innerHTML=""; video.load(); return; }
    if(prefersReducedMotion){ video.innerHTML=""; video.load(); return; }
    video.innerHTML='<source src="'+VIDEOS[current][0]+'" type="video/webm"><source src="'+VIDEOS[current][1]+'" type="video/mp4">';
    video.load();
    if (rainSyncCallback) rainSyncCallback();
  }

  function renderLabels(){
    document.querySelectorAll("[data-season-card]").forEach(function(el){
      var s=SEASONS[el.getAttribute("data-season-card")];
      if(!s) return;
      var name=el.querySelector(".s-name"), sub=el.querySelector(".s-sub");
      if(name) name.textContent=currentLanguage==="zh"?s.zh:s.en;
      if(sub) sub.textContent=(currentLanguage==="zh"?s.en:s.zh)+" · "+(currentLanguage==="zh"?s.subZh:s.subEn);
      el.setAttribute("aria-label",s.en+" — "+s.zh);
    });
    document.querySelectorAll("[data-season-pick]").forEach(function(el){
      el.setAttribute("aria-checked",el.getAttribute("data-season-pick")===current?"true":"false");
    });
    var btn=document.getElementById("earthBtn");
    if(btn){
      var s=SEASONS[current];
      btn.setAttribute("aria-label",currentLanguage==="zh"
        ?"切换季节 — 现在是"+s.zh+" "+s.en
        :"Change season — now "+s.en+" "+s.zh);
    }
  }

  function applySeason(s,save){
    if(!SEASONS[s]) return;
    current=s; currentSeason=s;
    document.body.setAttribute("data-season",s);
    if(save!==false){ try{ window.localStorage.setItem("bf-season",s); }catch(e){} }
    paintBackdrop();
    renderLabels();
    if (seasonChangedCallback) seasonChangedCallback(s);
  }
  applySeasonExport = applySeason;
  

  /* the small Earth in the navigation */
  var earthBtn=document.getElementById("earthBtn");
  var earthMenu=document.getElementById("earthMenu");
  if(earthBtn&&earthMenu){
    var menuOpen=false;
    /* Keep the menu inside the viewport at any window width.
       The stylesheet anchors it to the Earth button's right edge,
       which clips off-screen when the header wraps and the button
       lands near the left edge (Binghan's 2026-12-12 screenshot,
       ~1096px wide — above the 900px CSS breakpoint). Measuring
       after opening and shifting by the overflow works wherever
       the button ends up, so no breakpoint has to guess right. */
    function clampMenuToViewport(){
      earthMenu.style.left="";
      earthMenu.style.right="";
      if(!menuOpen) return;
      var rect=earthMenu.getBoundingClientRect();
      var wrapRect=earthMenu.parentElement.getBoundingClientRect();
      var margin=8;
      if(rect.left<margin){
        earthMenu.style.right="auto";
        earthMenu.style.left=(margin-wrapRect.left)+"px";
      }else if(rect.right>window.innerWidth-margin){
        earthMenu.style.left="auto";
        earthMenu.style.right=(wrapRect.right-(window.innerWidth-margin))+"px";
      }
    }
    function setMenu(open){
      menuOpen=open;
      earthMenu.className="earth-menu"+(open?" open":"");
      earthBtn.setAttribute("aria-expanded",open?"true":"false");
      clampMenuToViewport();
    }
    window.addEventListener("resize",function(){ if(menuOpen) clampMenuToViewport(); });
    earthBtn.addEventListener("click",function(e){ e.stopPropagation(); setMenu(!menuOpen); });
    document.addEventListener("click",function(e){
      if(menuOpen&&!earthMenu.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown",function(e){
      if(menuOpen&&e.key==="Escape"){ setMenu(false); earthBtn.focus(); }
    });
    earthMenu.querySelectorAll("[data-season-pick]").forEach(function(el){
      el.addEventListener("click",function(){
        applySeason(el.getAttribute("data-season-pick"));
        setMenu(false);
        earthBtn.focus();
      });
    });
  }

  applySeason(current,false);
  return { refreshLanguage: renderLabels };
}

/* Homepage only: the seasonal watercolor backdrop. The painting
   loops quietly behind the words on the homepage and rests
   everywhere else; under prefers-reduced-motion (or data saver)
   only its still poster frame shows, washed into the paper. */
export function initRainBackdrop() {
  var bg=document.getElementById("rainBg");
  var video=document.getElementById("rainVideo");
  var home=document.getElementById("homeView");
  if(!bg||!home) return;
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData=!!(navigator.connection&&navigator.connection.saveData);
  if(video&&(reduce||saveData)){
    video.removeAttribute("autoplay");
    video.pause();
    if(saveData){ video.removeAttribute("poster"); video.innerHTML=""; video.load(); }
  }
  function homeVisible(){ return home.style.display!=="none"; }
  function sync(){
    var on=homeVisible();
    document.body.classList.toggle("rain-on",on);
    if(!video||reduce||saveData) return;
    if(on&&!document.hidden){
      var p=video.play();
      if(p&&p.catch) p.catch(function(){});
    }else{
      video.pause();
    }
  }
  document.addEventListener("visibilitychange",sync);
  if(window.MutationObserver){
    new MutationObserver(sync).observe(home,{attributes:true,attributeFilter:["style"]});
  }
  rainSyncCallback = sync;
  sync();
}

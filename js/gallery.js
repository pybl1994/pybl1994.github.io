/* ============================================================
   js/gallery.js — the two rotating figure cards on the home
   page: "Beyond the glass" (Hubble / Webb images) and the
   paper-figure card (Paper I / II / III tabs). Both rotate
   slowly, pause on hover/focus, and respect reduced motion.
   Figure captions live in index.html as data-* attributes.
   ============================================================ */

import { currentLanguage, pick } from './state.js';

/* Beyond the glass: a quiet rotation of Hubble and Webb images */
export function initSkyCarousel() {
  var stage=document.getElementById("skyStage");
  if(!stage) return;
  var slides=Array.prototype.slice.call(stage.querySelectorAll(".sky-slide"));
  var title=document.getElementById("skyTitle");
  var credit=document.getElementById("skyCredit");
  var figure=document.getElementById("skyFigure");
  var current=0, timer=null, paused=false;
  var reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dots=document.createElement("div");
  dots.className="sky-dots";
  var buttons=slides.map(function(slide,i){
    var b=document.createElement("button");
    b.type="button";
    b.setAttribute("aria-label",pick("Show ","显示 ")+(currentLanguage==="zh"?slide.getAttribute("data-title-zh"):slide.getAttribute("data-title")));
    if(i===0) b.setAttribute("aria-current","true");
    b.addEventListener("click",function(){ go(i); restart(); });
    dots.appendChild(b);
    return b;
  });
  stage.appendChild(dots);
  slides.forEach(function(slide,i){ slide.setAttribute("aria-hidden", i===0 ? "false" : "true"); });
  function go(i){
    current=(i+slides.length)%slides.length;
    slides.forEach(function(slide,j){
      slide.classList.toggle("active", j===current);
      slide.setAttribute("aria-hidden", j===current ? "false" : "true");
    });
    buttons.forEach(function(b,j){
      if(j===current) b.setAttribute("aria-current","true");
      else b.removeAttribute("aria-current");
    });
    title.textContent=currentLanguage==="zh"?slides[current].getAttribute("data-title-zh"):slides[current].getAttribute("data-title");
    credit.textContent=slides[current].getAttribute("data-credit");
  }
  function stop(){ if(timer){ clearInterval(timer); timer=null; } }
  function start(){
    stop();
    if(reduceMotion || paused) return;
    timer=setInterval(function(){
      if(document.hidden || !stage.offsetParent) return;
      go(current+1);
    },7000);
  }
  function restart(){ start(); }
  figure.addEventListener("mouseenter",function(){ paused=true; stop(); });
  figure.addEventListener("mouseleave",function(){ paused=false; start(); });
  figure.addEventListener("focusin",function(){ paused=true; stop(); });
  figure.addEventListener("focusout",function(){ paused=false; start(); });
  function refreshLanguage() {
    go(current);
    buttons.forEach(function(b,i){
      b.setAttribute("aria-label",pick("Show ","显示 ")+(currentLanguage==="zh"?slides[i].getAttribute("data-title-zh"):slides[i].getAttribute("data-title")));
    });
  };
  start();
  return refreshLanguage;
}

/* Combined paper figure card: the papers sit behind hand-written
   tabs, each a slow rotation through its figures with a plain-language
   note under every figure, in both languages. Only the visible
   paper rotates; hovering or focusing the card pauses it. */
export function initPaperGallery() {
  var card=document.querySelector(".paper-card");
  if(!card) return;
  var tabs=Array.prototype.slice.call(card.querySelectorAll(".paper-tab"));
  var panels=Array.prototype.slice.call(card.querySelectorAll(".paper-panel"));
  if(!tabs.length || tabs.length!==panels.length) return;
  var reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var active=0, paused=false;
  var controllers=panels.map(function(panel,pi){
    var stage=panel.querySelector(".paper-stage");
    var slides=Array.prototype.slice.call(stage.querySelectorAll(".paper-slide"));
    var title=panel.querySelector(".paper-fig-title");
    var note=panel.querySelector(".paper-note");
    var current=0, timer=null;
    var dots=document.createElement("div");
    dots.className="sky-dots";
    var buttons=slides.map(function(slide,i){
      var b=document.createElement("button");
      b.type="button";
      if(i===0) b.setAttribute("aria-current","true");
      b.addEventListener("click",function(){ go(i); restart(); });
      dots.appendChild(b);
      return b;
    });
    stage.appendChild(dots);
    function labelDots(){
      buttons.forEach(function(b,i){
        b.setAttribute("aria-label",pick("Show ","显示 ")+slides[i].getAttribute("data-fig")+" · "+(currentLanguage==="zh"?slides[i].getAttribute("data-title-zh"):slides[i].getAttribute("data-title")));
      });
      var prev=panel.querySelector(".paper-arrow.prev"), next=panel.querySelector(".paper-arrow.next");
      if(prev) prev.setAttribute("aria-label",pick("Previous figure","上一张图"));
      if(next) next.setAttribute("aria-label",pick("Next figure","下一张图"));
    }
    function go(i){
      current=(i+slides.length)%slides.length;
      slides.forEach(function(slide,j){
        slide.classList.toggle("active", j===current);
        slide.setAttribute("aria-hidden", j===current ? "false" : "true");
      });
      buttons.forEach(function(b,j){
        if(j===current) b.setAttribute("aria-current","true");
        else b.removeAttribute("aria-current");
      });
      var s=slides[current];
      title.textContent=s.getAttribute("data-fig")+" · "+(currentLanguage==="zh"?s.getAttribute("data-title-zh"):s.getAttribute("data-title"));
      note.textContent=currentLanguage==="zh"?s.getAttribute("data-note-zh"):s.getAttribute("data-note");
    }
    function stop(){ if(timer){ clearInterval(timer); timer=null; } }
    function start(){
      stop();
      if(reduceMotion || paused || pi!==active) return;
      timer=setInterval(function(){
        if(document.hidden || !stage.offsetParent) return;
        go(current+1);
      },9000+pi*2500);
    }
    function restart(){ start(); }
    panel.querySelector(".paper-arrow.prev").addEventListener("click",function(){ go(current-1); restart(); });
    panel.querySelector(".paper-arrow.next").addEventListener("click",function(){ go(current+1); restart(); });
    labelDots();
    go(0);
    return {start:start, stop:stop, refresh:function(){ labelDots(); go(current); }};
  });
  function select(i,focus){
    active=(i+panels.length)%panels.length;
    tabs.forEach(function(tab,j){
      var on=j===active;
      tab.setAttribute("aria-selected",on?"true":"false");
      tab.tabIndex=on?0:-1;
      panels[j].hidden=!on;
      if(on) controllers[j].start(); else controllers[j].stop();
    });
    if(focus) tabs[active].focus();
  }
  tabs.forEach(function(tab,i){
    tab.addEventListener("click",function(){ select(i,false); });
    tab.addEventListener("keydown",function(e){
      var n=null;
      if(e.key==="ArrowRight"||e.key==="ArrowDown") n=i+1;
      else if(e.key==="ArrowLeft"||e.key==="ArrowUp") n=i-1;
      else if(e.key==="Home") n=0;
      else if(e.key==="End") n=tabs.length-1;
      if(n!==null){ e.preventDefault(); select(n,true); }
    });
  });
  card.addEventListener("mouseenter",function(){ paused=true; controllers[active].stop(); });
  card.addEventListener("mouseleave",function(){ paused=false; controllers[active].start(); });
  card.addEventListener("focusin",function(){ paused=true; controllers[active].stop(); });
  card.addEventListener("focusout",function(e){
    if(!card.contains(e.relatedTarget)){ paused=false; controllers[active].start(); }
  });
  function refreshLanguage() { controllers.forEach(function (c) { c.refresh(); }); }
  select(0,false);
  return refreshLanguage;
}

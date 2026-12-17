/* ============================================================
   js/early-paint.js — runs synchronously right after the
   gateway markup, before first paint, so there is no flash:
   returning visitors (same session) go straight home, the
   homepage is painted in the saved season, and the door
   speaks the saved language. Keep the localStorage keys in
   sync with js/state.js, js/seasons.js and js/language.js.
   ============================================================ */
/* Already entered this session? Go straight home, no flash.
   And paint the homepage in the visitor's chosen season. */
try{
  var _season=window.localStorage.getItem("bf-season");
  document.body.setAttribute("data-season",(_season==="spring"||_season==="autumn"||_season==="winter")?_season:"summer");
}catch(e){ document.body.setAttribute("data-season","summer"); }
try{
  if(window.sessionStorage.getItem("bf-cosmic-entered")==="1"){
    document.getElementById("cosmicGateway").className="gone";
  }else{
    document.body.className+=(document.body.className?" ":"")+"cosmic-lock";
  }
}catch(e){ document.body.className+=(document.body.className?" ":"")+"cosmic-lock"; }
/* the door speaks the visitor's saved language from the first paint */
try{
  if(window.localStorage.getItem("bf-lang")==="zh"){
    document.body.setAttribute("data-lang","zh");
    document.getElementById("cgDoorSound").textContent="伴着声音进入";
    document.getElementById("cgDoorSilence").textContent="安静地进入";
  }
}catch(e){}

/* Failsafe door (2026-12-13): if the main module has not finished
   starting (slow load, a module error in some browser), clicks on
   the door / skip / season cards must still let the visitor in.
   Once main.js sets window.__bfReady, this steps aside. */
try{
  document.addEventListener("click",function(e){
    if(window.__bfReady) return;
    var t=e.target;
    var hit=t&&t.closest?t.closest("#cgDoorSound,#cgDoorSilence,#cgSkip,#cgEnter,[data-season-choose],[data-earth-season]"):null;
    if(!hit) return;
    if(hit.id==="cgDoorSound"||hit.id==="cgDoorSilence"){
      /* remember the choice; main.js replays it when ready, and
         if it never becomes ready, fall through to entering */
      window.__bfDoorChoice=(hit.id==="cgDoorSound");
      var door=document.getElementById("cgDoor");
      if(door) door.classList.add("open");
      var gw=document.getElementById("cosmicGateway");
      if(gw) gw.classList.remove("door-closed");
      setTimeout(function(){
        if(window.__bfReady) return;
        if(door) door.style.display="none";
      },1400);
      return;
    }
    var g=document.getElementById("cosmicGateway");
    if(g) g.className="gone";
    document.body.classList.remove("cosmic-lock");
    try{ window.sessionStorage.setItem("bf-cosmic-entered","1"); }catch(err){}
    window.scrollTo(0,0);
  },true);
}catch(e){}

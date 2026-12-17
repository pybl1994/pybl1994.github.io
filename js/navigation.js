/* ============================================================
   js/navigation.js — view switching. The site is one HTML
   page; "views" (home, catalogue, about, blog, a course, a
   post) are sections shown/hidden here, like turning pages
   of a notebook without reloading.
   ============================================================ */

import { COURSES } from '../data/courses.js';
import { POSTS } from '../data/blog-posts.js';
import { prefersReducedMotion } from './state.js';
import { catalogueFilter, syncLevelSeg, renderPills, renderCourses } from './catalogue.js';
import { stopCourseDemo } from './course-demo.js';
import { openCourse } from './course-page.js';
import { openPost } from './blog.js';

/* ---------- views ---------- */
const detail=document.getElementById("detail"), home=document.getElementById("homeView"), catalog=document.getElementById("catalogView"), aboutView=document.getElementById("aboutView"), storiesView=document.getElementById("storiesView"), postView=document.getElementById("postView");
export const courseDemoAnimation={raf:null,t:0,playing:true,param:0.5};
export function hideAll(){
  stopCourseDemo();
  detail.className=""; detail.innerHTML="";
  catalog.className=""; aboutView.className=""; storiesView.className=""; postView.className="";
  home.style.display="none";
}
export function showDetail(html,keepScroll){
  hideAll(); detail.className="open"; detail.innerHTML=html;
  if(!keepScroll) window.scrollTo({top:0});
}
export function showCatalog(){
  hideAll(); catalog.className="open"; window.scrollTo({top:0});
}
export function showStories(){
  hideAll(); storiesView.className="open"; window.scrollTo({top:0});
}
export function showPost(keepScroll){
  hideAll(); postView.className="open"; if(!keepScroll) window.scrollTo({top:0});
}
export function showHome(scrollToId){
  hideAll(); home.style.display="";
  if(scrollToId){
    var el=document.getElementById(scrollToId);
    if(el){ el.scrollIntoView({behavior:prefersReducedMotion?"auto":"smooth"}); return; }
  }
  window.scrollTo({top:0,behavior:prefersReducedMotion?"auto":"smooth"});
}
export function showAbout(){
  hideAll(); aboutView.className="open"; window.scrollTo({top:0});
}
export function initNavigation() {
  document.querySelectorAll(".browse-all").forEach(function(b){
    b.addEventListener("click",function(){
      catalogueFilter.subject="all"; catalogueFilter.level="all"; catalogueFilter.query="";
      document.getElementById("searchInput").value="";
      syncLevelSeg(); renderPills(); renderCourses(); showCatalog();
    });
  });
  document.getElementById("catalogBack").addEventListener("click",function(){ showHome(null); });
  document.getElementById("aboutOpen").addEventListener("click",showAbout);
  document.getElementById("aboutBack").addEventListener("click",function(){ showHome(null); });
  document.getElementById("storiesBack").addEventListener("click",function(){ showHome(null); });
  document.getElementById("postBack").addEventListener("click",showStories);
  document.getElementById("heroStories").addEventListener("click",showStories);
  var _us=document.getElementById("updateStory"); if(_us) _us.addEventListener("click",function(){ openPost(POSTS[0]); });
  document.querySelectorAll("[data-open-post]").forEach(function(el){ el.addEventListener("click",function(){ var p=POSTS.find(function(x){return x.id===el.getAttribute("data-open-post");}); if(p) openPost(p); }); });
  document.getElementById("viewStories").addEventListener("click",showStories);
  var _tc=document.getElementById("totalCourses"); if(_tc) _tc.textContent=COURSES.length;
  document.getElementById("logoHome").addEventListener("click",function(e){
    e.preventDefault(); showHome(null);
  });
  document.querySelectorAll("[data-go]").forEach(function(a){
    a.addEventListener("click",function(e){
      var id=a.getAttribute("data-go");
      e.preventDefault();
      if(id==="home"){ showHome(null); return; }
      if(id==="journal"||id==="stories"){ showStories(); return; }
      if(id==="resources"){ showCatalog(); return; }
      if(id==="lab"){ showHome("featured"); return; }
      if(id==="research"){ showHome("research"); return; }
      if(id==="about"){ showAbout(); return; }
      showHome(id);
    });
  });
  var _rc=document.getElementById("researchCourse");
  if(_rc) _rc.addEventListener("click",function(){
    for(var i=0;i<COURSES.length;i++) if(COURSES[i].title.indexOf("Planetary Science")===0){ openCourse(COURSES[i]); return; }
  });
  var _rs=document.getElementById("researchStory");
  if(_rs) _rs.addEventListener("click",function(){
    for(var i=0;i<POSTS.length;i++) if(POSTS[i].id==="fermi"){ openPost(POSTS[i]); return; }
  });
}

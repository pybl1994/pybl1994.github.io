/* ============================================================
   js/catalogue.js — subject grid and the searchable course
   catalogue (Learning Resources). Course data lives in
   data/courses.js; this file only renders and filters it.
   ============================================================ */

import { SUBJECTS, COURSES } from '../data/courses.js';
import { currentLanguage, pick, escapeHtml } from './state.js';
import { showCatalog } from './navigation.js';
import { openCourse } from './course-page.js';

export function subjectName(sub){ return currentLanguage==="zh"?sub.zh:sub.name; }
export function levelName(lv){ return currentLanguage==="zh"?(lv==="High School"?"高中":"大学"):lv; }
export function courseTitle(c){ return currentLanguage==="zh"?(c.titleZh||c.title):c.title; }
export function courseDesc(c){ return currentLanguage==="zh"?(c.descZh||c.desc):c.desc; }
export function fmtDate(d){ return currentLanguage==="zh"?d.replace("Dec 12, 2026","2026年12月12日").replace("Dec 2026","2026年12月"):d; }

export function subjectOf(id){ for(var i=0;i<SUBJECTS.length;i++) if(SUBJECTS[i].id===id) return SUBJECTS[i]; }
export const catalogueFilter = {subject:"all", level:"all", query:""};

/* ---------- subjects ---------- */
function subjectCard(sub){
  var n = COURSES.filter(function(c){return c.s===sub.id;}).length;
  var b = document.createElement("button");
  b.type="button"; b.className="subject-card"; b.style.setProperty("--sc",sub.color);
  b.innerHTML = '<span class="sym" aria-hidden="true">'+escapeHtml(sub.sym)+'</span><span class="sub-main"><span class="sub-title">'+escapeHtml(subjectName(sub))+'</span>'+
    '<span class="desc">'+escapeHtml(pick(sub.desc,sub.descZh))+'</span>'+
    '<span class="meta">'+n+pick(' courses · high school &amp; university →',' 门课程 · 高中与大学 →')+'</span></span>';
  b.addEventListener("click",function(){
    catalogueFilter.subject=sub.id; catalogueFilter.level="all"; catalogueFilter.query="";
    document.getElementById("searchInput").value="";
    syncLevelSeg(); renderPills(); renderCourses(); showCatalog();
  });
  return b;
}
export function renderSubjectGrid(){
  var g=document.getElementById("subjectGrid"); g.innerHTML="";
  SUBJECTS.forEach(function(sub){ g.appendChild(subjectCard(sub)); });
}

/* ---------- catalogue ---------- */
var pillsEl = document.getElementById("subjectPills");
export function renderPills(){
  pillsEl.innerHTML="";
  var all=[{id:"all",name:pick("All subjects","全部学科")}].concat(SUBJECTS);
  all.forEach(function(sub){
    var b=document.createElement("button");
    b.type="button"; b.className="pill"; b.textContent=sub.id==="all"?sub.name:subjectName(sub);
    b.setAttribute("aria-pressed", catalogueFilter.subject===sub.id ? "true":"false");
    b.addEventListener("click",function(){ catalogueFilter.subject=sub.id; renderPills(); renderCourses(); });
    pillsEl.appendChild(b);
  });
}
export function syncLevelSeg(){
  document.querySelectorAll("#courses .seg button").forEach(function(x){
    x.setAttribute("aria-pressed", x.getAttribute("data-level")===catalogueFilter.level ? "true":"false");
  });
}
function courseCard(c){
  var sub=subjectOf(c.s);
  var b=document.createElement("button");
  b.type="button"; b.className="course-card"; b.style.setProperty("--sc",sub.color);
  b.innerHTML='<span class="tag">'+escapeHtml(subjectName(sub))+'</span> <span class="tag level">'+escapeHtml(levelName(c.level))+'</span>'+
    '<h3>'+escapeHtml(courseTitle(c))+'</h3><p>'+escapeHtml(courseDesc(c))+'</p>'+
    '<span class="foot"><span>'+pick("Notes","笔记")+'</span><span>'+pick("Practice + answers","练习 + 答案")+'</span><span>'+pick("Animation","动画")+'</span><span>'+pick("Videos","视频")+'</span><span>'+pick("Updated Dec 2026","2026年12月更新")+'</span></span>';
  b.addEventListener("click",function(){ openCourse(c); });
  return b;
}
var grid = document.getElementById("courseGrid");
export function renderCourses(){
  var list = COURSES.filter(function(c){
    if(catalogueFilter.subject!=="all" && c.s!==catalogueFilter.subject) return false;
    if(catalogueFilter.level!=="all" && c.level!==catalogueFilter.level) return false;
    if(catalogueFilter.query){
      var hay=(c.title+" "+c.desc+" "+(c.titleZh||"")+" "+(c.descZh||"")+" "+subjectOf(c.s).name+" "+subjectOf(c.s).zh).toLowerCase();
      if(hay.indexOf(catalogueFilter.query.toLowerCase())===-1) return false;
    }
    return true;
  });
  document.getElementById("courseCount").textContent = currentLanguage==="zh"
    ? "共 "+list.length+" 门课程"+
      (catalogueFilter.level!=="all" ? " · "+levelName(catalogueFilter.level) : " · 高中与大学") +
      (catalogueFilter.subject!=="all" ? " · "+subjectName(subjectOf(catalogueFilter.subject)) : " · 全部六个学科") +
      "。打开一门课程，查看它的章节、笔记、练习题与答案。"
    : list.length + (list.length===1?" course":" courses") +
      (catalogueFilter.level!=="all" ? " · "+catalogueFilter.level : " · high school & university") +
      (catalogueFilter.subject!=="all" ? " · "+subjectOf(catalogueFilter.subject).name : " · all six subjects") +
      ". Open a course for its chapters, notes, practice questions and answer keys.";
  grid.innerHTML="";
  if(!list.length){
    grid.innerHTML='<div class="empty">'+pick("No courses match that search yet. Try a shorter word, or clear the filters.","还没有符合这个搜索的课程。试试更短的词，或者清除筛选。")+'</div>';
    return;
  }
  list.forEach(function(c){ grid.appendChild(courseCard(c)); });
}
document.querySelectorAll("#courses .seg button").forEach(function(b){
  b.addEventListener("click",function(){
    catalogueFilter.level=b.getAttribute("data-level"); syncLevelSeg(); renderCourses();
  });
});
document.getElementById("searchInput").addEventListener("input",function(e){
  catalogueFilter.query=e.target.value.trim(); renderCourses();
});

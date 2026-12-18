/* ============================================================
   js/course-page.js — one course's page: chapters, PDF
   documents (with preview modal), demo and prerequisites.
   ============================================================ */

import {
  SUBJECTS, DOCS, DEMO_INFO, PREREQ, CHAPTERS, PREREQ_CHINESE, CHAPTERS_CHINESE,
} from '../data/courses.js';
import { currentLanguage, pick, escapeHtml, appState } from './state.js';
import {
  subjectName, courseTitle, courseDesc, subjectOf, levelName,
} from './catalogue.js';
import { showDetail, showCatalog, courseDemoAnimation } from './navigation.js';
const detail=document.getElementById("detail");
import { startCourseDemo } from './course-demo.js';

/* ---------- course page ---------- */
export function openCourse(c,keepScroll){
  appState.currentCourse=c;
  var sub=subjectOf(c.s), demo=DEMO_INFO[c.s];
  var shortTitle=c.title.split("—")[0].trim();
  var shortTitleZh=(c.titleZh||c.title).split("——")[0].trim();
  var who = currentLanguage==="zh"
    ? (c.level==="High School"
      ? "在学校、AP、IB 或 BC 课程中接触"+shortTitleZh+"的高中生——以及任何想重建基础的人。"
      : "把"+shortTitleZh+"作为必修课的大学生，以及想提前读一点的高中生。")
    : (c.level==="High School"
      ? "High-school students meeting "+shortTitle.toLowerCase()+" in school, AP, IB or BC courses — and anyone who wants to rebuild the foundations."
      : "University students taking "+shortTitle.toLowerCase()+" as a required course, and high-school students who want to read ahead.");
  var outcomes = currentLanguage==="zh" ? [
    "用自己的话解释"+shortTitleZh+"的主要想法。",
    "独立完成标准题目，并对照答案检查。",
    "为下一步做好准备："+(c.level==="High School"?"这个学科的大学版本。":"这个领域的进一步学习与研究。")
  ] : [
    "Explain the main ideas of "+shortTitle.toLowerCase()+" in your own words.",
    "Work through standard problems on your own, checking against the answer key.",
    "Be ready for what comes next: "+(c.level==="High School"?"the university version of this subject.":"further study and research in this area.")
  ];
  var chapters = (currentLanguage==="zh"?CHAPTERS_CHINESE[c.s+"|"+c.level]:CHAPTERS[c.s+"|"+c.level]) || [];
  var chaptersHtml = chapters.map(function(t,i){
    return '<li><span class="ch">'+pick("Chapter ","第")+(i+1)+pick("","章")+'</span><span style="color:var(--ink)">'+escapeHtml(t)+'</span><span>'+pick("notes · practice · answers","笔记 · 练习 · 答案")+'</span></li>';
  }).join("");
  var docsHtml = DOCS.map(function(d,i){
    return '<div class="doc"><div class="doc-icon" aria-hidden="true">PDF</div><div style="flex:1;min-width:0">'+
      '<h4>'+escapeHtml(pick(shortTitle,shortTitleZh))+' — '+escapeHtml(pick(d.name,d.nameZh))+'</h4>'+
      '<p>'+escapeHtml(pick(d.kind,d.kindZh))+' · '+escapeHtml(pick(d.desc,d.descZh))+'</p>'+
      '<div class="actions"><button type="button" class="btn small primary" data-preview="'+i+'">'+pick("Preview","预览")+'</button>'+
      '<a class="btn small" href="'+d.file+'" download>'+pick("Download","下载")+'</a></div></div></div>';
  }).join("");
  showDetail(
    '<div class="crumb"><button type="button" id="backBtn">'+pick("← All courses","← 全部课程")+'</button><span aria-hidden="true">/</span>'+
    '<span>'+escapeHtml(subjectName(sub))+'</span><span aria-hidden="true">/</span><span>'+escapeHtml(levelName(c.level))+'</span></div>'+
    '<div class="detail-head" style="--sc:'+sub.color+'">'+
      '<span class="tag">'+escapeHtml(subjectName(sub))+'</span> <span class="tag level">'+escapeHtml(levelName(c.level))+'</span>'+
      '<h2>'+escapeHtml(courseTitle(c))+'</h2><p>'+escapeHtml(courseDesc(c))+'</p></div>'+
    '<div class="brief-grid">'+
      '<div class="brief"><h3>'+pick("Who this is for","适合谁")+'</h3><p>'+escapeHtml(who)+'</p></div>'+
      '<div class="brief"><h3>'+pick("Before you start","先修知识")+'</h3><p>'+escapeHtml(pick(PREREQ[c.s+"|"+c.level]||"",PREREQ_CHINESE[c.s+"|"+c.level]||""))+'</p></div>'+
      '<div class="brief"><h3>'+pick("By the end you should be able to","学完之后，你应该能够")+'</h3><ul>'+outcomes.map(function(o){return '<li>'+escapeHtml(o)+'</li>';}).join("")+'</ul></div>'+
    '</div>'+
    '<div class="panel chapters"><h3>'+pick("Chapters","章节")+'</h3><p class="sub">'+pick("Work through them in order. Each chapter has notes, practice questions and an answer key in the PDFs below.","按顺序学下去。每一章的笔记、练习题与答案都在下面的 PDF 里。")+'</p>'+
      '<ol class="chapter-list">'+chaptersHtml+'</ol></div>'+
    '<div class="two-col">'+
      '<div class="panel"><h3>'+pick("Notes, Practice &amp; Answer Keys (PDF)","笔记、练习与答案（PDF）")+'</h3><p class="sub">'+pick("Read online, or download and print for class or homework. Free to use.","在线阅读，或下载打印，用于课堂或作业。免费使用。")+'</p>'+
        docsHtml+
        '<p class="sample-note">'+pick("These are sample documents showing the layout. The real chapter notes, practice questions and answer keys for this course will be added here.","这些是展示版式的样例文件。这门课程真正的章节笔记、练习题与答案将添加在这里。")+'</p></div>'+
      '<div class="panel"><h3>'+pick("Animation &amp; Video Lessons","动画演示与视频课程")+'</h3><p class="sub">'+pick("Play with the idea first, then watch it explained.","先亲手玩一玩这个想法，再看讲解。")+'</p>'+
        '<h4 style="margin:0 0 10px;font-size:15px">'+escapeHtml(pick(demo.title,demo.titleZh))+'</h4>'+
        '<canvas class="demo" id="demoCanvas" width="640" height="400" role="img" aria-label="'+escapeHtml(pick(demo.title,demo.titleZh))+'"></canvas>'+
        '<div class="demo-controls"><button type="button" class="btn small primary" id="playBtn">'+pick("Pause","暂停")+'</button>'+
        '<label>'+escapeHtml(pick(demo.slider,demo.sliderZh))+' <input type="range" id="paramSlider" min="0" max="100" value="50" aria-label="'+escapeHtml(pick(demo.slider,demo.sliderZh))+'"></label></div>'+
        '<p class="readout" id="readout">'+escapeHtml(pick(demo.hint,demo.hintZh))+'</p>'+
        '<div class="video-card"><button type="button" class="play" data-video="1" aria-label="'+pick("Play video lesson 1","播放视频课程 1")+'">▶</button>'+
          '<div><h4>'+pick("Video lesson 1 — Core ideas","视频课程 1 —— 核心想法")+'</h4><p>'+pick("YouTube lesson · coming soon for this course","YouTube 课程 · 本课程即将推出")+'</p></div></div>'+
        '<div class="video-card"><button type="button" class="play" data-video="2" aria-label="'+pick("Play video lesson 2","播放视频课程 2")+'">▶</button>'+
          '<div><h4>'+pick("Video lesson 2 — Worked examples","视频课程 2 —— 例题讲解")+'</h4><p>'+pick("YouTube lesson · coming soon for this course","YouTube 课程 · 本课程即将推出")+'</p></div></div>'+
      '</div>'+
    '</div>', keepScroll
  );
  document.getElementById("backBtn").addEventListener("click",function(){ showCatalog(); });
  detail.querySelectorAll("[data-preview]").forEach(function(b){
    b.addEventListener("click",function(){
      var d=DOCS[+b.getAttribute("data-preview")];
      openPdf(d, pick(shortTitle,shortTitleZh)+" — "+pick(d.name,d.nameZh));
    });
  });
  detail.querySelectorAll("[data-video]").forEach(function(b){
    b.addEventListener("click",function(){
      document.getElementById("readout").textContent = currentLanguage==="zh"
        ? "《"+courseTitle(c)+"》的视频课程 "+b.getAttribute("data-video")+" 正在路上——YouTube 课程将直接在这里播放。"
        : "Video lesson "+b.getAttribute("data-video")+" for \u201C"+c.title+"\u201D is on its way — YouTube lessons will play right here.";
    });
  });
  startCourseDemo(c.s, sub.color);
}

/* ---------- PDF modal ---------- */
const modal=document.getElementById("pdfModal");
export function openPdf(d,title){
  document.getElementById("pdfTitle").textContent=title;
  document.getElementById("pdfFrame").src=d.file;
  document.getElementById("pdfDownload").href=d.file;
  modal.className="modal open";
  document.getElementById("pdfClose").focus();
}
function closePdf(){ modal.className="modal"; document.getElementById("pdfFrame").src="about:blank"; }
export function initPdfModal() {
  document.getElementById("pdfClose").addEventListener("click",closePdf);
  modal.addEventListener("click",function(e){ if(e.target===modal) closePdf(); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape" && modal.className.indexOf("open")>-1) closePdf(); });
}

/* ============================================================
   js/blog.js — rendering the Blog: home preview, post list
   with category filter, and the article view. Post content
   itself lives in data/blog-posts.js.
   ============================================================ */

import { POSTS, POST_CATEGORIES, POST_CATEGORY_CHINESE } from '../data/blog-posts.js';
import { currentLanguage, pick, escapeHtml, appState } from './state.js';
import { fmtDate } from './catalogue.js';
import { showPost } from './navigation.js';

function categoryName(category) {
  return currentLanguage === 'zh'
    ? (POST_CATEGORY_CHINESE[category] || category)
    : category;
}

export function postTitle(p){ return currentLanguage==="zh"?(p.titleZh||p.title):p.title; }
export function postExcerpt(p){ return currentLanguage==="zh"?(p.excerptZh||p.excerpt):p.excerpt; }
let postFilter="all";
function postMeta(p,hideDate){
  return '<div class="post-meta"><span class="cat" style="color:'+POST_CATEGORIES[p.cat]+'">'+escapeHtml(categoryName(p.cat))+'</span>'+
    (hideDate?"":'<span>'+escapeHtml(fmtDate(p.date))+'</span>')+(p.sample?'<span class="sample-tag">'+pick("Sample · full story coming soon","样例 · 完整故事即将发布")+'</span>':"")+'</div>';
}
function postRow(p){
  var b=document.createElement("button");
  b.type="button"; b.className="post-row";
  b.innerHTML='<span class="when">'+escapeHtml(fmtDate(p.date))+'</span><span>'+postMeta(p,true)+
    '<h3>'+escapeHtml(postTitle(p))+'</h3><p>'+escapeHtml(postExcerpt(p))+'</p></span>';
  b.addEventListener("click",function(){ openPost(p); });
  return b;
}
export function renderHomePosts(){
  var el=document.getElementById("homePosts"); el.innerHTML="";
  var first=POSTS[0];
  var f=document.createElement("button");
  f.type="button"; f.className="featured-post";
  f.innerHTML=postMeta(first)+'<h3>'+escapeHtml(postTitle(first))+'</h3><p>'+escapeHtml(postExcerpt(first))+'</p><span class="read">'+pick("Read the story →","读这个故事 →")+'</span>';
  f.addEventListener("click",function(){ openPost(first); });
  el.appendChild(f);
  POSTS.slice(1,4).forEach(function(p){ el.appendChild(postRow(p)); });
}
export function renderPostPills(){
  var el=document.getElementById("postPills"); el.innerHTML="";
  ["all"].concat(Object.keys(POST_CATEGORIES)).forEach(function(cat){
    var b=document.createElement("button");
    b.type="button"; b.className="pill";
    b.textContent = cat==="all" ? pick("All stories","全部文章") : categoryName(cat);
    b.setAttribute("aria-pressed", postFilter===cat ? "true":"false");
    b.addEventListener("click",function(){ postFilter=cat; renderPostPills(); renderPostList(); });
    el.appendChild(b);
  });
}
export function renderPostList(){
  var el=document.getElementById("postList"); el.innerHTML="";
  var list=POSTS.filter(function(p){ return postFilter==="all" || p.cat===postFilter; });
  if(!list.length){ el.innerHTML='<div class="empty">'+pick("No stories in this category yet — more are coming.","这个分类下还没有故事——更多正在路上。")+'</div>'; return; }
  list.forEach(function(p){ el.appendChild(postRow(p)); });
}
export function openPost(p,keepScroll){
  appState.currentPost=p;
  document.getElementById("postCrumbCat").textContent=categoryName(p.cat);
  var bodyHtml=(currentLanguage==="zh"?(p.bodyZh||p.body):p.body).map(function(para){
    if(para.indexOf("## ")===0) return '<h3>'+escapeHtml(para.slice(3))+'</h3>';
    if(para.indexOf("> ")===0) return '<blockquote>'+escapeHtml(para.slice(2))+'</blockquote>';
    return '<p>'+escapeHtml(para)+'</p>';
  }).join("");
  var el=document.getElementById("postDetail");
  el.innerHTML='<article class="article">'+postMeta(p)+
    '<h2>'+escapeHtml(postTitle(p))+'</h2><p class="lede">'+escapeHtml(postExcerpt(p))+'</p>'+
    (p.sample?'<div class="sample-note-box">'+pick("<b>Sample post.</b> This is an outline draft based on my real experience — the full story is coming soon.","<b>样例文章。</b>这是基于我真实经历的提纲草稿——完整故事即将发布。")+'</div>':"")+
    '<hr>'+(p.video?'<figure class="framed article-video"><video controls playsinline preload="metadata" poster="'+escapeHtml(p.poster||"")+'" aria-label="'+escapeHtml(pick("A small dog with a French accent, on shit versus chocolate","一只法式口音的小狗，谈翔与巧克力"))+'"><source src="'+escapeHtml(p.video)+'" type="video/mp4"></video><figcaption>'+escapeHtml(pick(p.videoCap||"",p.videoCapZh||p.videoCap||""))+'</figcaption></figure>':"")+bodyHtml+
    '<hr><p style="font-size:15px;color:var(--muted);font-family:\'Source Sans 3\',sans-serif">— Binghan · Binghan &amp; Friends</p></article>'+
    '<div class="more-posts"><h3>'+pick("More stories","更多故事")+'</h3><div id="morePosts"></div></div>';
  var more=document.getElementById("morePosts");
  POSTS.filter(function(x){ return x.id!==p.id; }).slice(0,3).forEach(function(x){ more.appendChild(postRow(x)); });
  showPost(keepScroll);
}

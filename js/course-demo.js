/* ============================================================
   js/course-demo.js — the small per-subject animation on
   each course page (orbit, wave, molecule, cell, ...).
   One shared animation state object lives in navigation.js
   so view switching can stop the loop when leaving a course.
   ============================================================ */

import { pick, prefersReducedMotion } from './state.js';
import { courseDemoAnimation } from './navigation.js';

/* ---------- per-course demo animations ---------- */
export function stopCourseDemo(){ if(courseDemoAnimation.raf) cancelAnimationFrame(courseDemoAnimation.raf); courseDemoAnimation.raf=null; }
export function startCourseDemo(subject,color){
  stopCourseDemo();
  courseDemoAnimation.t=0; courseDemoAnimation.playing=!prefersReducedMotion; courseDemoAnimation.param=0.5;
  var canvas=document.getElementById("demoCanvas"), ctx=canvas.getContext("2d");
  var playBtn=document.getElementById("playBtn"), slider=document.getElementById("paramSlider");
  playBtn.textContent=courseDemoAnimation.playing?pick("Pause","暂停"):pick("Play","播放");
  playBtn.addEventListener("click",function(){
    courseDemoAnimation.playing=!courseDemoAnimation.playing;
    playBtn.textContent=courseDemoAnimation.playing?pick("Pause","暂停"):pick("Play","播放");
    if(courseDemoAnimation.playing) loop();
  });
  slider.addEventListener("input",function(){ courseDemoAnimation.param=slider.value/100; if(!courseDemoAnimation.playing) draw(); });
  var ink = "#30343B", grid_c = "#E4E1D3";
  function axes(w,h,ox,oy){
    ctx.strokeStyle=grid_c; ctx.lineWidth=1;
    for(var x=ox%40;x<w;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();}
    for(var y=oy%40;y<h;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();}
    ctx.strokeStyle=ink; ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(0,oy);ctx.lineTo(w,oy);ctx.stroke();
    ctx.beginPath();ctx.moveTo(ox,0);ctx.lineTo(ox,h);ctx.stroke();
  }
  function draw(){
    var w=canvas.width,h=canvas.height,t=courseDemoAnimation.t,p=courseDemoAnimation.param;
    ctx.clearRect(0,0,w,h);
    ctx.font="600 15px 'Source Sans 3',sans-serif";
    if(subject==="mathematics"){
      var ox=70,oy=h-70,sx=64,sy=52;
      axes(w,h,ox,oy);
      var f=function(x){return 0.55*x*x-0.4*x+1.1;}, fp=function(x){return 1.1*x-0.4;};
      var X=0.4+p*4.6;
      ctx.fillStyle=color+"33"; ctx.beginPath(); ctx.moveTo(ox,oy);
      for(var x=0;x<=X;x+=0.05) ctx.lineTo(ox+x*sx,oy-f(x)*sy);
      ctx.lineTo(ox+X*sx,oy); ctx.closePath(); ctx.fill();
      ctx.strokeStyle=color; ctx.lineWidth=3; ctx.beginPath();
      for(x=0;x<=7.6;x+=0.05){var px=ox+x*sx,py=oy-f(x)*sy; x===0?ctx.moveTo(px,py):ctx.lineTo(px,py);}
      ctx.stroke();
      var tx=ox+X*sx,ty=oy-f(X)*sy,m=fp(X);
      ctx.strokeStyle="#B65C50"; ctx.lineWidth=2.5; ctx.beginPath();
      ctx.moveTo(tx-90,ty+90*m*sy/sx); ctx.lineTo(tx+90,ty-90*m*sy/sx); ctx.stroke();
      ctx.fillStyle="#B65C50"; ctx.beginPath(); ctx.arc(tx,ty,7,0,7); ctx.fill();
      ctx.fillStyle=ink;
      ctx.fillText("f(x) = 0.55x² − 0.4x + 1.1",ox+8,34);
      ctx.fillText("x = "+X.toFixed(2)+pick("   slope f′(x) = ","   斜率 f′(x) = ")+m.toFixed(2),ox+8,58);
      ctx.fillText(pick("shaded area = ∫₀ˣ f(t) dt","阴影面积 = ∫₀ˣ f(t) dt"),ox+8,h-16);
    } else if(subject==="physics"){
      var ox2=60,oy2=h-60; axes(w,h,ox2,oy2);
      var v=14+p*26, ang=0.72, g=9.8, T=2*v*Math.sin(ang)/g, sc=Math.min(13,520/(v*v*Math.sin(2*ang)/g));
      ctx.strokeStyle=color; ctx.lineWidth=3; ctx.beginPath();
      for(var i=0;i<=60;i++){var tt=T*i/60,px2=ox2+v*Math.cos(ang)*tt*sc,py2=oy2-(v*Math.sin(ang)*tt-0.5*g*tt*tt)*sc; i===0?ctx.moveTo(px2,py2):ctx.lineTo(px2,py2);}
      ctx.stroke();
      var phase=(t*0.35)%1.25, tc=Math.min(phase,1)*T;
      var bx=ox2+v*Math.cos(ang)*tc*sc, by=oy2-(v*Math.sin(ang)*tc-0.5*g*tc*tc)*sc;
      ctx.fillStyle="#B65C50"; ctx.beginPath(); ctx.arc(bx,by,9,0,7); ctx.fill();
      ctx.fillStyle=ink;
      ctx.fillText(pick("launch speed v = ","发射速度 v = ")+v.toFixed(0)+pick(" m/s at 41°"," 米/秒，角度 41°"),ox2+8,34);
      ctx.fillText(pick("range = ","射程 = ")+(v*v*Math.sin(2*ang)/g).toFixed(0)+pick(" m   peak = "," 米   最高点 = ")+(Math.pow(v*Math.sin(ang),2)/(2*g)).toFixed(0)+pick(" m"," 米"),ox2+8,58);
    } else if(subject==="chemistry"){
      var temp=0.25+p*2.2;
      ctx.strokeStyle=ink; ctx.lineWidth=2; ctx.strokeRect(50,50,w-100,h-110);
      for(var j=0;j<42;j++){
        var seed=j*137.5, sp=temp*(0.6+((j*37)%10)/14);
        var px3=70+((seed+t*46*sp*(j%2?1:0.7))%(w-140));
        var py3=70+((seed*1.7+t*38*sp*(j%3?0.8:1.15))%(h-150));
        ctx.fillStyle=j%3===0?"#B65C50":color;
        ctx.beginPath(); ctx.arc(px3,py3,j%3===0?8:11,0,7); ctx.fill();
      }
      ctx.fillStyle=ink;
      ctx.fillText(pick("temperature ∝ average kinetic energy of particles","温度 ∝ 粒子的平均动能"),60,34);
      ctx.fillText(pick("relative temperature = ","相对温度 = ")+temp.toFixed(2)+"×",60,h-24);
    } else if(subject==="biology"){
      var ox4=70,oy4=h-60; axes(w,h,ox4,oy4);
      var r=0.25+p*1.5,K=4.6;
      ctx.setLineDash([6,6]); ctx.strokeStyle="#B65C50"; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(ox4,oy4-K*56); ctx.lineTo(w-30,oy4-K*56); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle=color; ctx.lineWidth=3; ctx.beginPath();
      for(var xx=0;xx<=7.4;xx+=0.05){
        var N=K/(1+((K-0.25)/0.25)*Math.exp(-r*xx));
        var px4=ox4+xx*66,py4=oy4-N*56; xx===0?ctx.moveTo(px4,py4):ctx.lineTo(px4,py4);
      }
      ctx.stroke();
      var xt=(t*0.55)%7.4, Nt=K/(1+((K-0.25)/0.25)*Math.exp(-r*xt));
      ctx.fillStyle="#B65C50"; ctx.beginPath(); ctx.arc(ox4+xt*66,oy4-Nt*56,7,0,7); ctx.fill();
      ctx.fillStyle=ink;
      ctx.fillText(pick("logistic growth — dashed line = carrying capacity K","逻辑斯蒂增长——虚线 = 环境容纳量 K"),ox4+8,34);
      ctx.fillText(pick("growth rate r = ","增长率 r = ")+r.toFixed(2),ox4+8,58);
    } else if(subject==="astronomy"){
      var cx=w/2,cy=h/2,R=60+p*130;
      ctx.strokeStyle=grid_c; ctx.lineWidth=1.5;
      [60,105,150,195].forEach(function(rr){ctx.beginPath();ctx.arc(cx,cy,rr,0,7);ctx.stroke();});
      ctx.fillStyle="#C99A3C"; ctx.beginPath(); ctx.arc(cx,cy,20,0,7); ctx.fill();
      ctx.strokeStyle=color; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(cx,cy,R,0,7); ctx.stroke();
      var period=Math.pow(R/105,1.5), a=t*0.9/period;
      ctx.fillStyle=color; ctx.beginPath(); ctx.arc(cx+R*Math.cos(a),cy+R*Math.sin(a),11,0,7); ctx.fill();
      ctx.fillStyle=ink;
      ctx.fillText(pick("Kepler: period² ∝ orbit size³","开普勒：周期² ∝ 轨道大小³"),36,34);
      ctx.fillText(pick("relative period = ","相对周期 = ")+period.toFixed(2)+pick(" years (Earth = 1)"," 年（地球 = 1）"),36,58);
    } else {
      var gh=p, tempC=15+gh*14, sunX=110;
      ctx.fillStyle="#C99A3C"; ctx.beginPath(); ctx.arc(sunX,74,30,0,7); ctx.fill();
      ctx.strokeStyle="#C99A3C"; ctx.lineWidth=4;
      for(var k=0;k<3;k++){
        ctx.beginPath(); ctx.moveTo(sunX+36,60+k*16);
        ctx.lineTo(300,150+k*34+Math.sin(t*3+k)*4); ctx.stroke();
      }
      ctx.fillStyle=color; ctx.beginPath(); ctx.arc(430,290,86,0,7); ctx.fill();
      ctx.fillStyle="rgba(255,255,255,.85)";
      ctx.beginPath(); ctx.ellipse(400,258,44,18,0.4,0,7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(466,318,38,15,-0.3,0,7); ctx.fill();
      ctx.strokeStyle="rgba(182,92,80,"+(0.25+gh*0.75)+")"; ctx.lineWidth=5+gh*9;
      ctx.beginPath(); ctx.arc(430,290,104+gh*10,0,7); ctx.stroke();
      ctx.strokeStyle="#B65C50"; ctx.lineWidth=3;
      var esc2=1-gh*0.75;
      for(k=0;k<3;k++){
        ctx.beginPath(); ctx.moveTo(470+k*26,196);
        ctx.lineTo(500+k*26,196-70*esc2-Math.sin(t*4+k)*5); ctx.stroke();
      }
      ctx.fillStyle=ink;
      ctx.fillText(pick("sunlight in  →  heat out  (orange arrows)","阳光进入  →  热量离开（橙色箭头）"),36,34);
      ctx.fillText(pick("greenhouse layer traps heat → surface ≈ ","温室层困住热量 → 地表 ≈ ")+tempC.toFixed(0)+" °C",36,h-24);
    }
  }
  function loop(){
    if(!courseDemoAnimation.playing) return;
    courseDemoAnimation.t+=0.016; draw();
    courseDemoAnimation.raf=requestAnimationFrame(loop);
  }
  draw();
  if(courseDemoAnimation.playing) loop();
}

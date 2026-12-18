/* ============================================================
   js/calculus-demo.js — the Interactive Lab centrepiece:
   differentiation and integration in 1D, 2D and 3D.
   The maths, in one breath: differentiation asks "how fast
   is it changing here?" (a slope / gradient); integration
   adds up many tiny pieces (dx, dx*dy, dx*dy*dz) — and the
   two undo each other. Each dimension below draws that idea
   on a <canvas> and shows the numerical sum converging to
   the true value as the number of slices n grows.
   ============================================================ */

import { currentLanguage, pick, prefersReducedMotion } from './state.js';

/* ---------- featured differentiation / integration demo: 1D · 2D · 3D ---------- */
export function initCalculusDemo() {
  var canvas=document.getElementById("featCanvas"); if(!canvas) return;
  var ctx=canvas.getContext("2d");
  var slider=document.getElementById("featSlider"), playBtn=document.getElementById("featPlay");
  var home=document.getElementById("homeView");
  var readout=document.getElementById("featReadout");
  var nSlider=document.getElementById("featN"), nVal=document.getElementById("featNVal");
  var sliderLabel=document.getElementById("featSliderLabel"), nLabel=document.getElementById("featNLabel");
  var W=680,H=430;
  var dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=W*dpr; canvas.height=H*dpr;
  var dim=1, mode="both", playing=!prefersReducedMotion, prog=0.47, dir=1, holdT=0, lastTs=null;
  var yaw=-0.65, pitch=0.42, userSpun=false;
  var ns={1:14,2:8,3:6};
  var ink="#33302B", indigo="#202D46", red="#B65C50", redInk="#9E4A3F",
      sage="#8B9C88", sageInk="#55684C", ochre="#C99A3C", gridC="rgba(139,156,136,.16)";

  var COPY_EN={
    1:{title:"Cut it small. Add it back.",
       intro:"In one tiny step, how much changed? That is <b>differentiation</b>. Add every tiny change back — that is <b>integration</b>.",
       eq:"dy = f′(x)·dx &nbsp;→&nbsp; Σ f′(x<sub>i</sub>)Δx &nbsp;→&nbsp; ∫<sub>a</sub><sup>b</sup> f′(x) dx = f(b) − f(a)",
       steps:["<b>Differentiate</b> — zoom in; the curve becomes its tangent line, slope f′(x).",
              "<b>Slice</b> — each tiny step contributes a small change, f′(x)·dx.",
              "<b>Integrate</b> — add them back: ∫ f′(x) dx = f(x) + C. C is simply where you started."],
       slider:"Point x", n:"Slices", nFmt:function(n){return "n = "+n;},
       aria:"Interactive 1D animation: tangent slope as derivative and shaded area accumulating as integral"},
    2:{title:"A hill, brick by brick.",
       intro:"Now the ground itself rises and falls: a little hill, z = f(x, y). Step east — how steep? Step north — how steep? Two slopes, that is <b>differentiation</b> in 2D. Chop the ground into tiny tiles, dx by dy; each tile is a brick. Stack them all — that is <b>integration</b>: the volume under the hill.",
       eq:"dz = (∂f/∂x)dx + (∂f/∂y)dy &nbsp;→&nbsp; Σ f(x<sub>i</sub>,y<sub>j</sub>)ΔxΔy &nbsp;→&nbsp; ∬ f(x,y) dx dy",
       steps:["<b>Differentiate</b> — at one spot, two slopes: ∂f/∂x eastward, ∂f/∂y northward. Together they point uphill — the gradient.",
              "<b>Slice</b> — each tiny tile dx·dy carries a brick of height f(x, y).",
              "<b>Integrate</b> — add every brick: ∬ f(x,y) dx dy is the volume under the hill. More, smaller bricks — closer to true."],
       slider:"Add it back", n:"Bricks", nFmt:function(n){return "n = "+n+"×"+n;},
       aria:"Interactive 2D animation: a hill built from small bricks dx by dy, with two slopes at a point"},
    3:{title:"A cloud, cube by cube.",
       intro:"Imagine a soft cloud filling a box — thick here, thin there. Its density ρ(x, y, z) says how much stuff hides at each spot. <b>Differentiation</b> asks how fast the cloud thickens in each direction. <b>Integration</b> chops the box into tiny cubes, dx by dy by dz, and adds up what each cube holds: the total mass. Drag the picture to spin it.",
       eq:"dM = ρ(x,y,z) dx dy dz &nbsp;→&nbsp; Σ ρ(x<sub>i</sub>,y<sub>j</sub>,z<sub>k</sub>)ΔxΔyΔz &nbsp;→&nbsp; ∭ ρ dx dy dz",
       steps:["<b>Differentiate</b> — three rates, ∂ρ/∂x, ∂ρ/∂y, ∂ρ/∂z: which way does the cloud get thicker?",
              "<b>Slice</b> — each tiny cube dx·dy·dz holds a little mass, ρ times its volume.",
              "<b>Integrate</b> — add every cube, layer by layer: ∭ ρ dx dy dz is the whole cloud's mass."],
       slider:"Add it back", n:"Cubes", nFmt:function(n){return "n = "+n+"×"+n+"×"+n;},
       aria:"Interactive 3D animation: a cloud of small cubes dx by dy by dz accumulating into total mass. Drag to rotate."}
  };
  var COPY_ZH={
    1:{title:"切得小小的，再加回去。",
       intro:"走一小步，变化了多少？这就是<b>微分</b>。把每一个小变化再加回去——这就是<b>积分</b>。",
       eq:"dy = f′(x)·dx &nbsp;→&nbsp; Σ f′(x<sub>i</sub>)Δx &nbsp;→&nbsp; ∫<sub>a</sub><sup>b</sup> f′(x) dx = f(b) − f(a)",
       steps:["<b>微分</b>——放大看；曲线变成了它的切线，斜率是 f′(x)。",
              "<b>切分</b>——每一小步贡献一个小变化，f′(x)·dx。",
              "<b>积分</b>——把它们加回去：∫ f′(x) dx = f(x) + C。C 只是你出发的地方。"],
       slider:"点 x", n:"切片", nFmt:function(n){return "n = "+n;},
       aria:"一维互动动画：切线斜率即导数，阴影面积累积成积分"},
    2:{title:"一座山，一块砖一块砖地垒。",
       intro:"现在地面本身起起伏伏：一座小山，z = f(x, y)。向东走一步——有多陡？向北走一步——有多陡？两个斜率，这就是二维的<b>微分</b>。把地面切成 dx 乘 dy 的小瓷砖；每一块瓷砖都是一块砖。把它们全部垒起来——这就是<b>积分</b>：山下的体积。",
       eq:"dz = (∂f/∂x)dx + (∂f/∂y)dy &nbsp;→&nbsp; Σ f(x<sub>i</sub>,y<sub>j</sub>)ΔxΔy &nbsp;→&nbsp; ∬ f(x,y) dx dy",
       steps:["<b>微分</b>——在一个位置，两个斜率：向东的 ∂f/∂x，向北的 ∂f/∂y。它们合起来指向山上——这就是梯度。",
              "<b>切分</b>——每一块 dx·dy 的小瓷砖，承载一块高度为 f(x, y) 的砖。",
              "<b>积分</b>——把每一块砖加起来：∬ f(x,y) dx dy 就是山下的体积。砖越多、越小——越接近真实。"],
       slider:"加回去", n:"砖块", nFmt:function(n){return "n = "+n+"×"+n;},
       aria:"二维互动动画：一座由 dx 乘 dy 小砖垒成的小山，以及一点处的两个斜率"},
    3:{title:"一团云，一个小方块一个小方块地数。",
       intro:"想象一团柔软的云填满一个盒子——这里厚，那里薄。它的密度 ρ(x, y, z) 告诉我们每个位置藏着多少东西。<b>微分</b>问的是：云在每个方向上变厚得有多快。<b>积分</b>把盒子切成 dx 乘 dy 乘 dz 的小方块，把每个小方块装的东西加起来：总质量。拖动画面可以旋转它。",
       eq:"dM = ρ(x,y,z) dx dy dz &nbsp;→&nbsp; Σ ρ(x<sub>i</sub>,y<sub>j</sub>,z<sub>k</sub>)ΔxΔyΔz &nbsp;→&nbsp; ∭ ρ dx dy dz",
       steps:["<b>微分</b>——三个变化率，∂ρ/∂x、∂ρ/∂y、∂ρ/∂z：云朝哪个方向变厚？",
              "<b>切分</b>——每个 dx·dy·dz 的小方块装着一点质量，等于 ρ 乘以它的体积。",
              "<b>积分</b>——一层一层把每个小方块加起来：∭ ρ dx dy dz 就是整团云的质量。"],
       slider:"加回去", n:"小方块", nFmt:function(n){return "n = "+n+"×"+n+"×"+n;},
       aria:"三维互动动画：一团由 dx 乘 dy 乘 dz 小方块组成的云，累积成总质量。拖动可旋转。"}
  };
  var COPY = currentLanguage==="zh" ? COPY_ZH : COPY_EN;

  var NRANGE={1:[4,40],2:[3,16],3:[3,9]};

  /* ----- the three little worlds ----- */
  var f1=function(x){return 0.55*x*x-0.4*x+1.1;};
  var fp1=function(x){return 1.1*x-0.4;};
  var F1=function(x){return 0.55*x*x*x/3-0.2*x*x+1.1*x;};

  var f2=function(x,y){var dx=x-1.05,dy=y-0.95;
    return 0.4+1.5*Math.exp(-(dx*dx+dy*dy)/0.5)+0.18*x;};
  var f2x=function(x,y){var dx=x-1.05,dy=y-0.95;
    return 1.5*Math.exp(-(dx*dx+dy*dy)/0.5)*(-2*dx/0.5)+0.18;};
  var f2y=function(x,y){var dx=x-1.05,dy=y-0.95;
    return 1.5*Math.exp(-(dx*dx+dy*dy)/0.5)*(-2*dy/0.5);};
  function true2(){var n=160,s=0,d=2/n;
    for(var i=0;i<n;i++)for(var j=0;j<n;j++)s+=f2((i+.5)*d,(j+.5)*d);
    return s*d*d;}
  var TRUE2=true2();
  function approx2(n){var s=0,d=2/n;
    for(var i=0;i<n;i++)for(var j=0;j<n;j++)s+=f2((i+.5)*d,(j+.5)*d);
    return s*d*d;}

  var rho=function(x,y,z){var dx=x-.5,dy=y-.5,dz=z-.55;
    return 0.35+1.9*Math.exp(-(dx*dx+dy*dy+dz*dz)/0.09);};
  var rhoG=function(x,y,z){var dx=x-.5,dy=y-.5,dz=z-.55;
    var e=1.9*Math.exp(-(dx*dx+dy*dy+dz*dz)/0.09),k=-2/0.09;
    return [e*k*dx,e*k*dy,e*k*dz];};
  function true3(){var n=44,s=0,d=1/n;
    for(var i=0;i<n;i++)for(var j=0;j<n;j++)for(var k=0;k<n;k++)
      s+=rho((i+.5)*d,(j+.5)*d,(k+.5)*d);
    return s*d*d*d;}
  var TRUE3=true3();
  function approx3(n){var s=0,d=1/n;
    for(var i=0;i<n;i++)for(var j=0;j<n;j++)for(var k=0;k<n;k++)
      s+=rho((i+.5)*d,(j+.5)*d,(k+.5)*d);
    return s*d*d*d;}

  /* ----- small helpers ----- */
  function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
  var C_SAGE=[139,156,136],C_OCHRE=[201,154,60],C_RED=[182,92,80],C_IND=[32,45,70];
  function ramp(t){t=Math.max(0,Math.min(1,t));
    var c=t<0.55?mix(C_SAGE,C_OCHRE,t/0.55):mix(C_OCHRE,C_RED,(t-0.55)/0.45);
    return c;}
  function rgba(c,a){return "rgba("+Math.round(c[0])+","+Math.round(c[1])+","+Math.round(c[2])+","+a+")";}
  function poly(pts,fill,stroke,lw){
    ctx.beginPath();
    for(var i=0;i<pts.length;i++){i?ctx.lineTo(pts[i][0],pts[i][1]):ctx.moveTo(pts[i][0],pts[i][1]);}
    ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1.1;ctx.stroke();}
  }
  function arrow(x1,y1,x2,y2,color){
    ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2.4;ctx.lineCap="round";
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
    var a=Math.atan2(y2-y1,x2-x1);
    ctx.beginPath();ctx.moveTo(x2,y2);
    ctx.lineTo(x2-9*Math.cos(a-0.42),y2-9*Math.sin(a-0.42));
    ctx.lineTo(x2-9*Math.cos(a+0.42),y2-9*Math.sin(a+0.42));
    ctx.closePath();ctx.fill();
  }
  function label(txt,x,y,color,align){
    ctx.textAlign=align||"left";
    ctx.font="600 24px 'Dancing Script','Ma Shan Zheng',cursive";
    ctx.strokeStyle="rgba(253,250,240,.88)";ctx.lineWidth=4;ctx.lineJoin="round";
    ctx.strokeText(txt,x,y);
    ctx.fillStyle=color||ink;
    ctx.fillText(txt,x,y);ctx.textAlign="left";
  }
  function paper(){
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle=gridC;ctx.lineWidth=1;
    for(var gx=12;gx<W;gx+=24){ctx.beginPath();ctx.moveTo(gx,0);ctx.lineTo(gx,H);ctx.stroke();}
    for(var gy=12;gy<H;gy+=24){ctx.beginPath();ctx.moveTo(0,gy);ctx.lineTo(W,gy);ctx.stroke();}
  }

  /* ----- 1D ----- */
  function draw1(){
    var X=0.4+prog*4.7,n=ns[1];
    var ox=64,oy=H-58,sx=104,sy=54;
    paper();
    ctx.font="600 14.5px 'Source Sans 3',sans-serif";
    ctx.strokeStyle=ink;ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(0,oy);ctx.lineTo(W,oy);ctx.stroke();
    ctx.beginPath();ctx.moveTo(ox,0);ctx.lineTo(ox,H);ctx.stroke();
    ctx.fillStyle=ink;ctx.fillText("x",W-22,oy+20);ctx.fillText("y",ox-20,22);
    var approx=0,dx=X/n,i,xi;
    if(mode!=="diff"){
      for(i=0;i<n;i++){xi=(i+.5)*dx;approx+=f1(xi)*dx;
        var rx=ox+i*dx*sx,rw=dx*sx,ry=oy-f1(xi)*sy;
        ctx.fillStyle="rgba(139,156,136,.28)";ctx.fillRect(rx,ry,rw,oy-ry);
        ctx.strokeStyle="rgba(85,104,76,.55)";ctx.lineWidth=1.2;ctx.strokeRect(rx,ry,rw,oy-ry);
      }
      label(pick("integral = area, added slice by slice (each slice is f(x)·dx)","积分 = 面积，一片一片加起来（每一片是 f(x)·dx）"),ox+10,H-14,sageInk);
    }else{
      for(i=0;i<n;i++){xi=(i+.5)*dx;approx+=f1(xi)*dx;}
    }
    ctx.strokeStyle=indigo;ctx.lineWidth=3;ctx.beginPath();
    for(var x=0;x<=5.6;x+=0.04){var px=ox+x*sx,py=oy-f1(x)*sy;
      x===0?ctx.moveTo(px,py):ctx.lineTo(px,py);}
    ctx.stroke();
    ctx.fillStyle=ink;ctx.font="600 14.5px 'Source Sans 3',sans-serif";
    ctx.fillText("f(x)",ox+5.35*sx,oy-f1(5.35)*sy-12);
    var tx=ox+X*sx,ty=oy-f1(X)*sy,m=fp1(X);
    if(mode!=="int"){
      ctx.strokeStyle=red;ctx.lineWidth=3;ctx.beginPath();
      ctx.moveTo(tx-104,ty+104*m*sy/sx);ctx.lineTo(tx+104,ty-104*m*sy/sx);ctx.stroke();
      var dxPx=44,dyPx=m*(dxPx/sx)*sy;
      ctx.strokeStyle=ink;ctx.lineWidth=1.6;ctx.setLineDash([5,4]);
      ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx+dxPx,ty);ctx.lineTo(tx+dxPx,ty-dyPx);ctx.stroke();
      ctx.setLineDash([]);
      label("dx",tx+dxPx/2,ty+22,ink,"center");
      label("dy",tx+dxPx+8,ty-dyPx/2+6,ink);
      label(pick("tangent slope = f′(x) = ","切线斜率 = f′(x) = ")+m.toFixed(2),ox+10,32,redInk);
    }
    ctx.fillStyle=red;ctx.beginPath();ctx.arc(tx,ty,7.5,0,7);ctx.fill();
    ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();
    readout.innerHTML = currentLanguage==="zh"
      ? "在 <b>x = "+X.toFixed(2)+"</b> 处：斜率 f′(x) = <b>"+m.toFixed(2)+"</b>"+
        " · 走一小步增加 dy ≈ f′(x)·dx"+
        " · "+n+" 片加起来 ≈ <b>"+approx.toFixed(2)+"</b>，真实面积 ∫₀<sup>x</sup> f(t) dt = <b>"+F1(X).toFixed(2)+"</b>"+
        (mode==="int"?" —— 切片越薄，越接近真实。":
         mode==="diff"?" —— 放大看，曲线就是它的切线。":
         " —— 微分负责切，积分负责加回去：∫ f′(x) dx = f(x) + C。")
      : "At <b>x = "+X.toFixed(2)+"</b>: slope f′(x) = <b>"+m.toFixed(2)+"</b>"+
        " · one tiny step adds dy ≈ f′(x)·dx"+
        " · "+n+" slices add to ≈ <b>"+approx.toFixed(2)+"</b>, true area ∫₀<sup>x</sup> f(t) dt = <b>"+F1(X).toFixed(2)+"</b>"+
        (mode==="int"?" — thinner slices, closer to true.":
         mode==="diff"?" — zoom in and the curve is its tangent line.":
         " — differentiation cuts, integration adds back: ∫ f′(x) dx = f(x) + C.");
  }

  /* ----- 2D ----- */
  var S2=104,CX2=330,BY2=118,ZS2=58;
  function p2(x,y,z){
    return [CX2+(x-y)*0.866*S2, BY2+(x+y)*0.5*S2-z*ZS2];
  }
  function draw2(){
    var n=ns[2],d=2/n,i,j;
    paper();
    /* ground */
    poly([p2(0,0,0),p2(2,0,0),p2(2,2,0),p2(0,2,0)],"rgba(240,233,216,.75)","rgba(32,45,70,.4)",1.4);
    ctx.strokeStyle="rgba(139,156,136,.35)";ctx.lineWidth=1;
    for(i=1;i<8;i++){var g=i/4;
      var a=p2(g,0,0),b=p2(g,2,0),c=p2(0,g,0),e=p2(2,g,0);
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
      ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(e[0],e[1]);ctx.stroke();
    }
    label("x →",p2(2.12,0,0)[0],p2(2.12,0,0)[1]+6,ink);
    label("← y",p2(0,2.12,0)[0]-34,p2(0,2.12,0)[1]+6,ink);
    label("z = f(x, y)",CX2-8,34,indigo,"center");

    var cells=[];
    for(i=0;i<n;i++)for(j=0;j<n;j++)
      cells.push({i:i,j:j,h:f2((i+.5)*d,(j+.5)*d),ord:i+j});
    cells.sort(function(a,b){return a.ord-b.ord||a.i-b.i;});
    var shown=mode==="diff"?0:Math.round(prog*cells.length);
    var partial=0,approx=approx2(n);

    if(mode==="diff"){
      /* smooth hill surface */
      var m=26,md=2/m;
      var quads=[];
      for(i=0;i<m;i++)for(j=0;j<m;j++)
        quads.push({i:i,j:j,ord:i+j});
      quads.sort(function(a,b){return a.ord-b.ord;});
      quads.forEach(function(q){
        var x0=q.i*md,y0=q.j*md,x1=x0+md,y1=y0+md;
        var hc=f2(x0+md/2,y0+md/2);
        poly([p2(x0,y0,f2(x0,y0)),p2(x1,y0,f2(x1,y0)),p2(x1,y1,f2(x1,y1)),p2(x0,y1,f2(x0,y1))],
             rgba(ramp((hc-0.35)/1.95),0.88),"rgba(253,249,239,.35)",0.7);
      });
    }else{
      /* ghost of the hill still to come */
      ctx.strokeStyle="rgba(32,45,70,.28)";ctx.lineWidth=1.2;
      var gm=16,gd=2/gm;
      for(i=0;i<=gm;i++){ctx.beginPath();
        for(j=0;j<=gm;j++){var pt=p2(i*gd,j*gd,f2(i*gd,j*gd));
          j?ctx.lineTo(pt[0],pt[1]):ctx.moveTo(pt[0],pt[1]);}
        ctx.stroke();}
      for(j=0;j<=gm;j++){ctx.beginPath();
        for(i=0;i<=gm;i++){var pt2=p2(i*gd,j*gd,f2(i*gd,j*gd));
          i?ctx.lineTo(pt2[0],pt2[1]):ctx.moveTo(pt2[0],pt2[1]);}
        ctx.stroke();}
      /* bricks, back to front */
      for(var k=0;k<shown;k++){
        var c=cells[k];partial+=c.h*d*d;
        var x0=c.i*d,y0=c.j*d,x1=x0+d,y1=y0+d,h=c.h;
        var col=ramp((h-0.35)/1.95);
        poly([p2(x1,y0,0),p2(x1,y1,0),p2(x1,y1,h),p2(x1,y0,h)],
             rgba(mix(col,C_IND,0.28),0.95),"rgba(51,48,43,.35)",1);
        poly([p2(x0,y1,0),p2(x1,y1,0),p2(x1,y1,h),p2(x0,y1,h)],
             rgba(mix(col,C_IND,0.12),0.95),"rgba(51,48,43,.35)",1);
        poly([p2(x0,y0,h),p2(x1,y0,h),p2(x1,y1,h),p2(x0,y1,h)],
             rgba(col,0.97),"rgba(51,48,43,.4)",1);
      }
      if(shown>0&&shown<=cells.length){
        var cur=cells[Math.min(shown,cells.length)-1];
        var cc=p2((cur.i+.5)*d,(cur.j+.5)*d,cur.h);
        label(pick("one brick: f(x,y)·dx·dy","一块砖：f(x,y)·dx·dy"),cc[0]+14,cc[1]-16,redInk);
      }
    }

    /* tangent plane + two slopes */
    var ang=prog*Math.PI*2;
    var px=1.0+0.55*Math.cos(ang),py=1.0+0.55*Math.sin(ang);
    var pz=f2(px,py),gx=f2x(px,py),gy=f2y(px,py);
    if(mode!=="int"){
      var r=0.42;
      function tp(dx,dy){return p2(px+dx,py+dy,pz+gx*dx+gy*dy);}
      poly([tp(-r,-r),tp(r,-r),tp(r,r),tp(-r,r)],
           "rgba(182,92,80,.30)","rgba(158,74,63,.85)",1.6);
      var c0=p2(px,py,pz);
      var ex=tp(0.34,0),ey=tp(0,0.34);
      arrow(c0[0],c0[1],ex[0],ex[1],redInk);
      arrow(c0[0],c0[1],ey[0],ey[1],sageInk);
      label("∂f/∂x",ex[0]+8,ex[1]+4,redInk);
      label("∂f/∂y",ey[0]-44,ey[1]+4,sageInk);
      ctx.fillStyle=red;ctx.beginPath();ctx.arc(c0[0],c0[1],6.5,0,7);ctx.fill();
      ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();
    }
    var err=Math.abs(approx-TRUE2);
    if(mode==="diff"){
      readout.innerHTML = currentLanguage==="zh"
        ? "在 <b>(x, y) = ("+px.toFixed(2)+", "+py.toFixed(2)+")</b> 处，高度 z = <b>"+pz.toFixed(2)+"</b>"+
          " · 向东的斜率 ∂f/∂x = <b>"+gx.toFixed(2)+"</b>，向北的斜率 ∂f/∂y = <b>"+gy.toFixed(2)+"</b>"+
          " —— 红色小片是切平面：放大看，山是平的。"
        : "At <b>(x, y) = ("+px.toFixed(2)+", "+py.toFixed(2)+")</b>, height z = <b>"+pz.toFixed(2)+"</b>"+
          " · slope east ∂f/∂x = <b>"+gx.toFixed(2)+"</b>, slope north ∂f/∂y = <b>"+gy.toFixed(2)+"</b>"+
          " — the red patch is the tangent plane: zoom in, and the hill is flat.";
    }else if(mode==="int"){
      readout.innerHTML = currentLanguage==="zh"
        ? "已加的砖块：<b>"+partial.toFixed(2)+"</b>，总共约 <b>"+approx.toFixed(2)+"</b>"+
          "（"+n+"×"+n+" 块砖）· 真实体积 ∬ f dx dy = <b>"+TRUE2.toFixed(2)+"</b>"+
          " · 误差只有 <b>"+err.toFixed(3)+"</b> —— 试试更多、更小的砖。"
        : "Bricks added so far: <b>"+partial.toFixed(2)+"</b> of ≈ <b>"+approx.toFixed(2)+"</b>"+
          " ("+n+"×"+n+" bricks) · true volume ∬ f dx dy = <b>"+TRUE2.toFixed(2)+"</b>"+
          " · error only <b>"+err.toFixed(3)+"</b> — try more, smaller bricks.";
    }else{
      readout.innerHTML = currentLanguage==="zh"
        ? "这里的两个斜率：∂f/∂x = <b>"+gx.toFixed(2)+"</b>，∂f/∂y = <b>"+gy.toFixed(2)+"</b>"+
          " · 已加的砖 <b>"+partial.toFixed(2)+"</b> → ∬ f(x,y) dx dy ≈ <b>"+approx.toFixed(2)+"</b>"+
          "（真实值 "+TRUE2.toFixed(2)+"，误差 "+err.toFixed(3)+"）。"
        : "Two slopes here: ∂f/∂x = <b>"+gx.toFixed(2)+"</b>, ∂f/∂y = <b>"+gy.toFixed(2)+"</b>"+
          " · bricks so far <b>"+partial.toFixed(2)+"</b> → ∬ f(x,y) dx dy ≈ <b>"+approx.toFixed(2)+"</b>"+
          " (true "+TRUE2.toFixed(2)+", error "+err.toFixed(3)+").";
    }
  }

  /* ----- 3D ----- */
  var S3=252,CX3=340,CY3=222;
  function rot3(x,y,z){
    var vx=x-.5,vy=y-.5,vz=z-.5;
    var cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    var X=vx*cy-vy*sy, Y=vx*sy+vy*cy;
    return {sx:CX3+X*S3, sy:CY3-(vz*cp+Y*sp)*S3, depth:Y*cp-vz*sp, X:X, Y:Y};
  }
  function draw3(){
    var n=ns[3],d=1/n,i,j,k;
    paper();
    /* bounding box */
    var corners=[];
    for(i=0;i<2;i++)for(j=0;j<2;j++)for(k=0;k<2;k++)
      corners.push(rot3(i,j,k));
    function ci(i,j,k){return corners[i*4+j*2+k];}
    ctx.strokeStyle="rgba(32,45,70,.45)";ctx.lineWidth=1.4;ctx.setLineDash([5,4]);
    var edges=[[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1],[1,1,0,1,0,0],[1,1,0,0,1,0],
               [1,0,1,1,0,0],[1,0,1,0,0,1],[0,1,1,0,1,0],[0,1,1,0,0,1],
               [1,1,1,1,1,0],[1,1,1,1,0,1],[1,1,1,0,1,1]];
    edges.forEach(function(e){
      var a=ci(e[0],e[1],e[2]),b=ci(e[3],e[4],e[5]);
      ctx.beginPath();ctx.moveTo(a.sx,a.sy);ctx.lineTo(b.sx,b.sy);ctx.stroke();
    });
    ctx.setLineDash([]);
    var ax=rot3(1.14,0,0),ay=rot3(0,1.14,0),az=rot3(0,0,1.14);
    label("x",ax.sx,ax.sy+6,ink,"center");
    label("y",ay.sx,ay.sy+6,ink,"center");
    label("z",az.sx,az.sy,ink,"center");
    label(pick("ρ(x, y, z) — how thick is the cloud here?","ρ(x, y, z) —— 这里的云有多厚？"),CX3,30,indigo,"center");
    label(pick("drag to spin ⟳","拖动旋转 ⟳"),W-18,H-14,sageInk,"right");

    var voxels=[];
    for(i=0;i<n;i++)for(j=0;j<n;j++)for(k=0;k<n;k++){
      var cx=(i+.5)*d,cyv=(j+.5)*d,cz=(k+.5)*d;
      voxels.push({i:i,j:j,k:k,cx:cx,cy:cyv,cz:cz,r:rho(cx,cyv,cz),
                   depth:rot3(cx,cyv,cz).depth,ord:k*10000+(i+j)*100+i});
    }
    var byOrd=voxels.slice().sort(function(a,b){return a.ord-b.ord;});
    var shownCount=mode==="diff"?voxels.length:Math.round(prog*voxels.length);
    var shownSet={};
    var partial=0;
    for(var s=0;s<shownCount;s++){
      var v0=byOrd[s];shownSet[v0.i+","+v0.j+","+v0.k]=true;
      if(mode!=="diff")partial+=v0.r*d*d*d;
    }
    var approx=approx3(n);
    /* painter: far first */
    var drawList=voxels.filter(function(v){return shownSet[v.i+","+v.j+","+v.k];});
    drawList.sort(function(a,b){return b.depth-a.depth;});
    var FACES=[
      {n:[-1,0,0],c:[[0,0,0],[0,1,0],[0,1,1],[0,0,1]]},
      {n:[1,0,0], c:[[1,0,0],[1,0,1],[1,1,1],[1,1,0]]},
      {n:[0,-1,0],c:[[0,0,0],[0,0,1],[1,0,1],[1,0,0]]},
      {n:[0,1,0], c:[[0,1,0],[1,1,0],[1,1,1],[0,1,1]]},
      {n:[0,0,-1],c:[[0,0,0],[1,0,0],[1,1,0],[0,1,0]]},
      {n:[0,0,1], c:[[0,0,1],[0,1,1],[1,1,1],[1,0,1]]}
    ];
    var cyaw=Math.cos(yaw),syaw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    function faceVisible(nv){
      var Y=nv[0]*syaw+nv[1]*cyaw;
      var depth=Y*cp-nv[2]*sp;
      return depth<-0.001;
    }
    function faceShade(nv){
      var up=nv[2]*cp+(nv[0]*syaw+nv[1]*cyaw)*sp;
      return 0.82+0.18*Math.max(-1,Math.min(1,up));
    }
    /* highlighted voxel for differentiation */
    var hx=0.22+0.56*prog,hy=0.78-0.56*prog,hz=0.25+0.5*prog;
    var hi={i:Math.min(n-1,Math.floor(hx*n)),j:Math.min(n-1,Math.floor(hy*n)),
            k:Math.min(n-1,Math.floor(hz*n))};
    drawList.forEach(function(v){
      var isHi=mode!=="int"&&v.i===hi.i&&v.j===hi.j&&v.k===hi.k;
      var t=(v.r-0.35)/1.9,col=ramp(t);
      var alpha=mode==="diff"?(isHi?0.95:0.20+0.42*t):(0.42+0.55*t);
      var inset=d*0.045,x0=v.i*d+inset,y0=v.j*d+inset,z0=v.k*d+inset,sz=d-2*inset;
      FACES.forEach(function(f){
        if(!faceVisible(f.n))return;
        var pts=f.c.map(function(c){
          var p=rot3(x0+c[0]*sz,y0+c[1]*sz,z0+c[2]*sz);
          return [p.sx,p.sy];
        });
        var sh=faceShade(f.n);
        var cc=mix(col,C_IND,1-sh>0?(1-sh)*0.55:0);
        if(sh>1)cc=mix(col,[253,249,239],(sh-1)*0.8);
        poly(pts,rgba(cc,alpha),
             isHi?"rgba(158,74,63,.95)":"rgba(51,48,43,.28)",isHi?2:0.9);
      });
    });
    var grad=rhoG(hx,hy,hz);
    if(mode!=="int"){
      var c0=rot3(hx,hy,hz);
      var dirs=[[0.24,0,0,redInk,"∂ρ/∂x"],[0,0.24,0,sageInk,"∂ρ/∂y"],[0,0,0.24,indigo,"∂ρ/∂z"]];
      dirs.forEach(function(dd){
        var e=rot3(hx+dd[0],hy+dd[1],hz+dd[2]);
        arrow(c0.sx,c0.sy,e.sx,e.sy,dd[3]);
        label(dd[4],e.sx+6,e.sy+4,dd[3]);
      });
      ctx.fillStyle=red;ctx.beginPath();ctx.arc(c0.sx,c0.sy,6,0,7);ctx.fill();
      ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.stroke();
    }
    var err=Math.abs(approx-TRUE3);
    if(mode==="diff"){
      readout.innerHTML = currentLanguage==="zh"
        ? "在 <b>(x, y, z) = ("+hx.toFixed(2)+", "+hy.toFixed(2)+", "+hz.toFixed(2)+")</b> 处，密度 ρ = <b>"+rho(hx,hy,hz).toFixed(2)+"</b>"+
          " · 变厚速率 ∂ρ/∂x = <b>"+grad[0].toFixed(2)+"</b>，∂ρ/∂y = <b>"+grad[1].toFixed(2)+"</b>，∂ρ/∂z = <b>"+grad[2].toFixed(2)+"</b>。"+
          "拖动可以旋转这团云。"
        : "At <b>(x, y, z) = ("+hx.toFixed(2)+", "+hy.toFixed(2)+", "+hz.toFixed(2)+")</b>, density ρ = <b>"+rho(hx,hy,hz).toFixed(2)+"</b>"+
          " · thickening rates ∂ρ/∂x = <b>"+grad[0].toFixed(2)+"</b>, ∂ρ/∂y = <b>"+grad[1].toFixed(2)+"</b>, ∂ρ/∂z = <b>"+grad[2].toFixed(2)+"</b>."+
          " Drag to spin the cloud.";
    }else if(mode==="int"){
      readout.innerHTML = currentLanguage==="zh"
        ? "已加的小方块：<b>"+partial.toFixed(3)+"</b>，总共约 <b>"+approx.toFixed(3)+"</b>"+
          "（"+n+"×"+n+"×"+n+" 个小方块，一层一层加）· 真实质量 ∭ ρ dx dy dz = <b>"+TRUE3.toFixed(3)+"</b>"+
          " · 误差只有 <b>"+err.toFixed(3)+"</b>。拖动可以旋转。"
        : "Cubes added so far: <b>"+partial.toFixed(3)+"</b> of ≈ <b>"+approx.toFixed(3)+"</b>"+
          " ("+n+"×"+n+"×"+n+" cubes, layer by layer) · true mass ∭ ρ dx dy dz = <b>"+TRUE3.toFixed(3)+"</b>"+
          " · error only <b>"+err.toFixed(3)+"</b>. Drag to spin.";
    }else{
      readout.innerHTML = currentLanguage==="zh"
        ? "一个小方块装着 ρ·dx·dy·dz · 已加 <b>"+partial.toFixed(3)+"</b>"+
          " → ∭ ρ dx dy dz ≈ <b>"+approx.toFixed(3)+"</b>（真实值 "+TRUE3.toFixed(3)+"，误差 "+err.toFixed(3)+"）"+
          " · 这里的变化率：∂ρ/∂x = <b>"+grad[0].toFixed(2)+"</b>，∂ρ/∂y = <b>"+grad[1].toFixed(2)+"</b>，∂ρ/∂z = <b>"+grad[2].toFixed(2)+"</b>。"
        : "One cube holds ρ·dx·dy·dz · added so far <b>"+partial.toFixed(3)+"</b>"+
          " → ∭ ρ dx dy dz ≈ <b>"+approx.toFixed(3)+"</b> (true "+TRUE3.toFixed(3)+", error "+err.toFixed(3)+")"+
          " · rates here: ∂ρ/∂x = <b>"+grad[0].toFixed(2)+"</b>, ∂ρ/∂y = <b>"+grad[1].toFixed(2)+"</b>, ∂ρ/∂z = <b>"+grad[2].toFixed(2)+"</b>.";
    }
  }

  function draw(){
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if(dim===1)draw1();else if(dim===2)draw2();else draw3();
    slider.value=Math.round(prog*100);
  }

  /* ----- controls ----- */
  function setPlaying(p){
    playing=p;playBtn.textContent=playing?pick("Pause","暂停"):pick("Play","播放");lastTs=null;
    if(playing)requestAnimationFrame(loop);
  }
  playBtn.addEventListener("click",function(){setPlaying(!playing);});
  slider.addEventListener("input",function(){
    prog=slider.value/100;holdT=0;
    if(playing)setPlaying(false);
    draw();
  });
  nSlider.addEventListener("input",function(){
    ns[dim]=parseInt(nSlider.value,10);
    nVal.textContent=COPY[dim].nFmt(ns[dim]);
    draw();
  });
  document.querySelectorAll("#featured .seg button").forEach(function(b){
    b.addEventListener("click",function(){
      mode=b.getAttribute("data-mode");holdT=0;
      document.querySelectorAll("#featured .seg button").forEach(function(x){
        x.setAttribute("aria-pressed",x===b?"true":"false");
      });
      draw();
    });
  });
  function setDim(d){
    dim=d;holdT=0;
    document.querySelectorAll("#featured .dim-pill").forEach(function(x){
      x.setAttribute("aria-pressed",parseInt(x.getAttribute("data-dim"),10)===d?"true":"false");
    });
    var c=COPY[d];
    document.getElementById("featTitle").textContent=c.title;
    document.getElementById("featIntro").innerHTML=c.intro;
    document.getElementById("featEq").innerHTML=c.eq;
    document.getElementById("featSteps").innerHTML=c.steps.map(function(s,i){
      return '<li><span class="n">'+(i+1)+'.</span><span>'+s+"</span></li>";
    }).join("");
    sliderLabel.textContent=c.slider;
    slider.setAttribute("aria-label",c.slider);
    nLabel.textContent=c.n;
    nSlider.min=NRANGE[d][0];nSlider.max=NRANGE[d][1];nSlider.value=ns[d];
    nSlider.setAttribute("aria-label",currentLanguage==="zh"?c.n+"数量":"Number of "+c.n.toLowerCase());
    nVal.textContent=c.nFmt(ns[d]);
    canvas.setAttribute("aria-label",c.aria);
    canvas.className="demo"+(d===3?" spin":"");
    draw();
  }
  document.querySelectorAll("#featured .dim-pill").forEach(function(b){
    b.addEventListener("click",function(){setDim(parseInt(b.getAttribute("data-dim"),10));});
  });
  function refreshLanguage() {
    COPY = currentLanguage==="zh" ? COPY_ZH : COPY_EN;
    playBtn.textContent=playing?pick("Pause","暂停"):pick("Play","播放");
    setDim(dim);
  };

  /* drag to spin (3D) */
  var dragging=false,lastPX=0,lastPY=0;
  canvas.addEventListener("pointerdown",function(e){
    if(dim!==3)return;
    dragging=true;userSpun=true;lastPX=e.clientX;lastPY=e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove",function(e){
    if(!dragging||dim!==3)return;
    yaw+=(e.clientX-lastPX)*0.01;
    pitch+=(e.clientY-lastPY)*0.008;
    pitch=Math.max(-0.15,Math.min(1.25,pitch));
    lastPX=e.clientX;lastPY=e.clientY;
    draw();
  });
  function endDrag(){dragging=false;}
  canvas.addEventListener("pointerup",endDrag);
  canvas.addEventListener("pointercancel",endDrag);

  function loop(ts){
    if(!playing)return;
    if(lastTs===null)lastTs=ts;
    var dt=Math.min(0.05,(ts-lastTs)/1000);lastTs=ts;
    if(home.style.display!=="none"){
      var accumulate=(dim!==1&&mode!=="diff");
      if(accumulate){
        if(holdT>0){holdT-=dt;if(holdT<=0)prog=0;}
        else{prog+=dt/6.5;if(prog>=1){prog=1;holdT=1.4;}}
        if(dim===3&&!userSpun&&!dragging)yaw+=dt*0.12;
      }else{
        prog+=dir*dt/7;
        if(prog>=1){prog=1;dir=-1;}
        if(prog<=0){prog=0;dir=1;}
        if(dim===3&&!userSpun&&!dragging)yaw+=dt*0.12;
      }
      draw();
    }
    requestAnimationFrame(loop);
  }
  playBtn.textContent=playing?pick("Pause","暂停"):pick("Play","播放");
  setDim(1);
  if(playing)requestAnimationFrame(loop);
  return refreshLanguage;
}

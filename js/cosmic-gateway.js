/* ============================================================
   js/cosmic-gateway.js — the scroll-driven entrance.
   One long, continuous camera move across three scenes: the
   vast universe (Binghan's wide cosmos painting) zooms toward
   one small galaxy, that galaxy's painting grows into the
   Milky Way, and the camera pushes into a warm speck on one
   arm, which opens into our Solar System; then Scene 4 lets
   the visitor choose a season around Earth's tilted orbit.
   Canvas stars, distant galaxies and pencil-wobbled orbits
   ride on top, so the scenes never cut.
   ============================================================ */

import { currentLanguage, pick } from './state.js';
import {
  backgroundFlags, seasonBase, applySeason, onSeasonChanged,
} from './seasons.js';
import { startClairDeLune, toggleSound, refreshAudioLabel } from './audio.js';

/* ============================================================
   Cosmic Gateway — scroll-driven entrance.
   One long, continuous camera move across three scenes: the vast
   universe — Binghan's wide cosmos painting — zooms toward one
   small galaxy, that galaxy's own painting grows into
   the Milky Way, and the camera pushes into a warm speck on one
   arm, which opens into our Solar System. Canvas stars, distant
   galaxies and pencil-wobbled orbits ride on top, so the scenes
   never cut.
   ============================================================ */
export function initCosmicGateway() {
  var gatewayElement=document.getElementById("cosmicGateway");
  if(!gatewayElement||gatewayElement.className.indexOf("gone")>-1) return;
  var gatewayScrollElement=document.getElementById("cgScroll");
  var stage=document.getElementById("cgStage");
  var canvas=document.getElementById("cgCanvas");
  var ctx=canvas.getContext("2d");
  var paintUniverse=document.getElementById("cgPaintUniverse");
  var paintGalaxy=document.getElementById("cgPaintGalaxy");
  var paintCache=-1;
  var caps=[document.getElementById("cgCap1"),document.getElementById("cgCap2"),document.getElementById("cgCap3")];
  var hint=document.getElementById("cgHint");
  var enterWrap=document.getElementById("cgEnterWrap");
  var label=document.getElementById("cgPlanetLabel");
  var dots=Array.prototype.slice.call(gatewayElement.querySelectorAll("[data-cg-scene]"));
  var prefersReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var entered=false, animationFrameId=null, targetP=0, p=0, lastT=0, solarT=0;
  var W=0,H=0, hoverPlanet=null, labelUntil=0, enterReady=false, activeScene=-1;
  var capCache=[-1,-1,-1], hintCache=-1, progressCache=-1;
  var scaleBox=document.getElementById("cgScale");
  var scaleItems=scaleBox?Array.prototype.slice.call(scaleBox.querySelectorAll("[data-cg-scale]")):[];
  var scaleCache=[-1,-1,-1,-1], rulerCache=-1, activeScale=-1, scaleSeason=0;
  var seasonsEl=document.getElementById("cgSeasons");
  var seasonVideo=document.getElementById("cgSeasonVideo");
  var seasonBtns=seasonsEl?Array.prototype.slice.call(seasonsEl.querySelectorAll("[data-season-choose]")):[];
  var earthBtns=seasonsEl?Array.prototype.slice.call(seasonsEl.querySelectorAll("[data-earth-season]")):[];
  var seasonHintEl=document.getElementById("cgSeasonHint");
  var seasonsOpen=false, seasonChosen=false, previewSeason=null;
  /* a season card shows only while its Earth (or the card itself)
     is hovered, focused, or tapped — otherwise the orbit is bare */
  var revealedSeason=null, hideTimer=null, lastPointerType="";
  var revealSrc={earth:null,card:null,focus:null,touch:null};

  /* deterministic paint: same sky on every visit */
  var seed=20261212;
  function rand(){ seed|=0; seed=seed+0x6D2B79F5|0; var t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }
  function clamp(x,a,b){ return x<a?a:(x>b?b:x); }
  function lerp(a,b,t){ return a+(b-a)*t; }
  function smooth(a,b,x){ var t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); }
  function ease(t){ return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2; }
  function pick(arr){ return arr[Math.floor(rand()*arr.length)]; }

  /* ---------- painted sprites ---------- */
  function makeSprite(size,painter){
    var c=document.createElement("canvas"); c.width=c.height=size;
    painter(c.getContext("2d"),size); return c;
  }
  var STAR_TINTS=["#FFF3D6","#FFE9B8","#F6D98C","#FFE9D6","#D8DCFF","#FFD9A8","#DCC8FF","#FFF3D6"];
  /* feather a sprite's rim so no straight edge ever shows */
  function feather(g,S,inner){
    g.globalCompositeOperation="destination-in";
    var gr=g.createRadialGradient(S/2,S/2,S*inner,S/2,S/2,S*0.5);
    gr.addColorStop(0,"rgba(0,0,0,1)"); gr.addColorStop(1,"rgba(0,0,0,0)");
    g.fillStyle=gr; g.fillRect(0,0,S,S);
    g.globalCompositeOperation="source-over";
  }
  function galaxyPainter(squash,count,coreWarm){
    return function(g,S){
      var cx=S/2, i, arm, t, ang, r, x, y;
      /* soft watercolor halo */
      g.save(); g.translate(cx,cx); g.scale(1,squash);
      var halo=g.createRadialGradient(0,0,0,0,0,S*0.5);
      halo.addColorStop(0,"rgba(226,204,248,0.36)");
      halo.addColorStop(0.45,"rgba(150,124,216,0.20)");
      halo.addColorStop(1,"rgba(120,100,200,0)");
      g.fillStyle=halo; g.beginPath(); g.arc(0,0,S*0.5,0,6.2832); g.fill(); g.restore();
      /* arm glow: broad, faint brush strokes along each spiral */
      for(arm=0;arm<2;arm++){
        for(t=0.04;t<1;t+=0.045){
          ang=arm*Math.PI+t*4.6; r=t*S*0.47;
          x=cx+Math.cos(ang)*r; y=cx+Math.sin(ang)*r*squash;
          g.globalAlpha=0.14*(1-t)+0.04;
          g.fillStyle=arm?"#8E74D8":"#C09AE8";
          g.beginPath(); g.arc(x,y,S*0.098*(0.35+t),0,6.2832); g.fill();
        }
      }
      /* star points along the arms, denser and warmer near the core */
      for(i=0;i<count;i++){
        arm=i%2; t=Math.pow(rand(),0.72);
        if(rand()<0.30){ /* diffuse disk stars between the arms */
          t=Math.sqrt(rand()); ang=rand()*6.2832;
        }else{
          ang=arm*Math.PI+t*4.6+(rand()+rand()-1)*(0.22+0.55*t);
        }
        r=t*S*0.47*(0.92+rand()*0.16);
        x=cx+Math.cos(ang)*r; y=cx+Math.sin(ang)*r*squash;
        if(rand()<0.10){ /* dust lane */
          g.globalAlpha=0.10+rand()*0.12; g.fillStyle="#12162E";
          g.beginPath(); g.arc(x+Math.cos(ang+1.57)*S*0.012,y+Math.sin(ang+1.57)*S*0.012*squash,0.8+rand()*2.2,0,6.2832); g.fill();
          continue;
        }
        g.globalAlpha=(0.22+0.72*(1-t))*rand()+0.08;
        g.fillStyle=t<0.28?pick(["#FFEFC4","#FFE2A8","#FFF3D6"]):pick(STAR_TINTS);
        g.beginPath(); g.arc(x,y,(1-t)*1.9+0.45+rand()*0.7,0,6.2832); g.fill();
      }
      /* warm core */
      g.globalAlpha=1; g.save(); g.translate(cx,cx); g.scale(1,squash);
      var core=g.createRadialGradient(0,0,0,0,0,S*0.14);
      core.addColorStop(0,coreWarm?"rgba(255,242,196,0.95)":"rgba(246,236,255,0.92)");
      core.addColorStop(0.35,coreWarm?"rgba(248,206,128,0.58)":"rgba(196,172,240,0.52)");
      core.addColorStop(1,"rgba(220,205,180,0)");
      g.fillStyle=core; g.beginPath(); g.arc(0,0,S*0.14,0,6.2832); g.fill(); g.restore();
      g.globalAlpha=1;
      feather(g,S,0.30);
    };
  }
  /* the Milky Way itself is Binghan's watercolour painting (the
     .cg-paint-galaxy layer); these small sprites are only the
     distant galaxies drifting past in Scene 1 */
  var galaxySprites=[
    makeSprite(320,galaxyPainter(0.42,950,false)),
    makeSprite(320,galaxyPainter(0.55,850,true)),
    makeSprite(320,galaxyPainter(0.34,1050,false))
  ];
  function nebulaSprite(tints){
    return makeSprite(512,function(g,S){
      for(var i=0;i<30;i++){
        var x=S*(0.18+rand()*0.64), y=S*(0.24+rand()*0.52), r=S*(0.09+rand()*0.24);
        var gr=g.createRadialGradient(x,y,0,x,y,r);
        var tint=pick(tints);
        gr.addColorStop(0,tint.replace("A","0.17"));
        gr.addColorStop(0.6,tint.replace("A","0.07"));
        gr.addColorStop(1,tint.replace("A","0"));
        g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,6.2832); g.fill();
      }
      feather(g,S,0.16);
    });
  }
  /* one palette for the whole atlas: indigo, muted violet, a
     breath of rose, gold dust — nothing outside it, any scene */
  var nebulaSprites=[
    nebulaSprite(["rgba(138,96,216,A)","rgba(104,84,196,A)","rgba(196,140,232,A)"]),
    nebulaSprite(["rgba(72,84,180,A)","rgba(96,110,204,A)","rgba(140,150,232,A)"]),
    nebulaSprite(["rgba(196,116,168,A)","rgba(150,96,196,A)","rgba(232,190,140,A)"])
  ];
  var warmGlow=makeSprite(256,function(g,S){
    var gr=g.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);
    gr.addColorStop(0,"rgba(255,240,190,0.95)");
    gr.addColorStop(0.3,"rgba(248,196,104,0.5)");
    gr.addColorStop(1,"rgba(248,196,104,0)");
    g.fillStyle=gr; g.fillRect(0,0,S,S);
  });

  /* ---------- the universe ---------- */
  var stars=[], galaxies=[], nebulae=[], i;
  for(i=0;i<1180;i++){
    /* five depths of parallax, far dust to near sparkle */
    var depth=i<420?0.18:(i<760?0.38:(i<980?0.60:(i<1120?0.82:1.08)));
    stars.push({nx:(rand()*2-1)*0.95,ny:(rand()*2-1)*0.66,depth:depth,
      r:(0.55+rand()*1.2)*(0.55+depth*0.6),tint:pick(STAR_TINTS),phase:rand()*6.28});
  }
  for(i=0;i<15;i++){
    var gx,gy,tries=0;
    do{ gx=(rand()*2-1)*0.88; gy=(rand()*2-1)*0.6; tries++; }
    while(Math.hypot(gx-0.07,gy+0.08)<0.24&&tries<20);
    galaxies.push({nx:gx,ny:gy,size:24+rand()*46,rot:rand()*3.14,depth:0.35+rand()*0.6,sprite:i%3});
  }
  for(i=0;i<5;i++){
    nebulae.push({nx:(rand()*2-1)*0.72,ny:(rand()*2-1)*0.5,size:380+rand()*300,rot:rand()*3.14,sprite:i%3});
  }

  /* ---------- the solar system ---------- */
  var PLANETS=[
    {en:"Mercury",zh:"水星",orbit:0.17,size:3.6,speed:0.055,phase:2.4,light:"#F0DFC2",base:"#C4A87E",dark:"#84684A"},
    {en:"Venus",zh:"金星",orbit:0.25,size:5.8,speed:0.04,phase:5.1,light:"#FFE9AE",base:"#E8B85E",dark:"#B07E34",swirl:true},
    {en:"Earth",zh:"地球",orbit:0.34,size:6.1,speed:0.032,phase:0.7,light:"#B9D9F2",base:"#5E8FC0",dark:"#2E5484",land:true},
    {en:"Mars",zh:"火星",orbit:0.43,size:4.7,speed:0.026,phase:3.6,light:"#F4B183",base:"#C96A44",dark:"#8C3E22"},
    {en:"Jupiter",zh:"木星",orbit:0.59,size:11.8,speed:0.014,phase:1.9,light:"#F6E3BC",base:"#D8AC72",dark:"#96683C",bands:true},
    {en:"Saturn",zh:"土星",orbit:0.75,size:10,speed:0.010,phase:4.4,light:"#F8E8BC",base:"#E4C47E",dark:"#A8843E",ring:true},
    {en:"Uranus",zh:"天王星",orbit:0.88,size:7.1,speed:0.0075,phase:2.9,light:"#D2F2EA",base:"#86C2BC",dark:"#3E7E86"},
    {en:"Neptune",zh:"海王星",orbit:1.0,size:6.8,speed:0.006,phase:5.8,light:"#B4C8F8",base:"#5A70B8",dark:"#26366E",streak:true}
  ];
  PLANETS.forEach(function(pl){
    pl.seed=rand()*6.28; pl.x=-999; pl.y=-999; pl.r=0; pl.speckles=[];
    for(var j=0;j<16;j++){
      var a=rand()*6.28, d=Math.sqrt(rand())*0.82;
      pl.speckles.push({x:Math.cos(a)*d,y:Math.sin(a)*d,r:0.08+rand()*0.2});
    }
  });

  function resize(){
    W=stage.clientWidth; H=stage.clientHeight;
    var dpr=Math.min(window.devicePixelRatio||1,W<700?1.6:2);
    canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    paintCache=-1;
  }

  function drawPlanet(pl,x,y,r,alpha){
    ctx.save(); ctx.translate(x,y); ctx.globalAlpha=alpha;
    /* a wet pigment halo bleeding into the paper, so each planet
       sits in the same wash as the galaxy behind it */
    var halo=ctx.createRadialGradient(0,0,r*0.4,0,0,r*2.5);
    halo.addColorStop(0,"rgba(232,205,140,0.16)");
    halo.addColorStop(0.55,"rgba(150,124,216,0.10)");
    halo.addColorStop(1,"rgba(150,124,216,0)");
    ctx.fillStyle=halo;
    ctx.beginPath(); ctx.arc(0,0,r*2.5,0,6.2832); ctx.fill();
    if(pl.ring){
      ctx.save(); ctx.rotate(-0.32);
      ctx.strokeStyle="rgba(226,208,164,0.55)"; ctx.lineWidth=Math.max(1.4,r*0.34);
      ctx.beginPath(); ctx.ellipse(0,0,r*2.05,r*0.6,0,0,6.2832); ctx.stroke();
      ctx.strokeStyle="rgba(243,237,218,0.35)"; ctx.lineWidth=Math.max(0.8,r*0.13);
      ctx.beginPath(); ctx.ellipse(0,0,r*2.38,r*0.7,0,0,6.2832); ctx.stroke();
      ctx.restore();
    }
    var gr=ctx.createRadialGradient(-r*0.38,-r*0.42,r*0.1,0,0,r*1.25);
    gr.addColorStop(0,pl.light); gr.addColorStop(0.55,pl.base); gr.addColorStop(1,pl.dark);
    ctx.fillStyle=gr;
    ctx.beginPath();
    for(var a=0;a<=6.29;a+=0.42){
      var rr=r*(1+0.022*Math.sin(3*a+pl.seed));
      var px=Math.cos(a)*rr, py=Math.sin(a)*rr;
      if(a===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
    }
    ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    if(pl.bands){
      var bandCols=["rgba(160,116,78,0.5)","rgba(240,226,196,0.55)","rgba(182,138,96,0.5)","rgba(226,204,168,0.5)","rgba(150,108,72,0.45)"];
      for(var b=0;b<5;b++){ ctx.fillStyle=bandCols[b]; ctx.fillRect(-r,-r+b*r*0.4,r*2,r*0.21); }
      ctx.fillStyle="rgba(190,96,70,0.65)";
      ctx.beginPath(); ctx.ellipse(r*0.32,r*0.34,r*0.3,r*0.17,0,0,6.2832); ctx.fill();
    }
    if(pl.land){
      ctx.fillStyle="rgba(84,170,96,0.92)";
      [[-0.34,-0.2,0.42,0.3],[0.3,0.28,0.36,0.26],[0.42,-0.44,0.26,0.18]].forEach(function(s){
        ctx.beginPath(); ctx.ellipse(s[0]*r,s[1]*r,s[2]*r,s[3]*r,0.5,0,6.2832); ctx.fill();
      });
      ctx.fillStyle="rgba(250,250,246,0.75)";
      ctx.beginPath(); ctx.ellipse(0,-r*0.92,r*0.55,r*0.22,0,0,6.2832); ctx.fill();
    }
    if(pl.swirl||pl.streak){
      ctx.strokeStyle="rgba(250,242,220,0.5)"; ctx.lineWidth=Math.max(1,r*0.16); ctx.lineCap="round";
      ctx.beginPath(); ctx.arc(-r*0.1,-r*0.15,r*0.62,3.4,5.6); ctx.stroke();
      ctx.beginPath(); ctx.arc(r*0.15,r*0.35,r*0.55,0.2,2.1); ctx.stroke();
    }
    /* pigment pooling: dark grains settling, pale blooms lifting */
    ctx.fillStyle="rgba(40,34,52,0.16)";
    pl.speckles.forEach(function(s){
      ctx.beginPath(); ctx.arc(s.x*r,s.y*r,s.r*r,0,6.2832); ctx.fill();
    });
    ctx.fillStyle="rgba(250,244,226,0.20)";
    pl.speckles.forEach(function(s,idx){
      if(idx%3) return;
      ctx.beginPath();
      ctx.ellipse(-s.x*r*0.8,-s.y*r*0.8,s.r*r*1.7,s.r*r,idx,0,6.2832);
      ctx.fill();
    });
    if(pl.land){
      /* equator, square to the tilted axis */
      ctx.strokeStyle="rgba(243,237,218,0.55)"; ctx.lineWidth=Math.max(0.8,r*0.09);
      ctx.beginPath(); ctx.ellipse(0,0,r,r*0.28,0.41,0,6.2832); ctx.stroke();
    }
    var shade=ctx.createRadialGradient(r*0.75,r*0.7,r*0.2,r*0.4,r*0.4,r*1.7);
    shade.addColorStop(0,"rgba(10,12,30,0.42)"); shade.addColorStop(1,"rgba(10,12,30,0)");
    ctx.fillStyle=shade; ctx.fillRect(-r,-r,r*2,r*2);
    ctx.restore();
    ctx.strokeStyle="rgba(243,237,218,0.3)"; ctx.lineWidth=1;
    ctx.beginPath(); ctx.arc(0,0,r,0,6.2832); ctx.stroke();
    if(pl.ring){
      ctx.save(); ctx.rotate(-0.32);
      ctx.strokeStyle="rgba(232,216,176,0.8)"; ctx.lineWidth=Math.max(1.4,r*0.34);
      ctx.beginPath(); ctx.ellipse(0,0,r*2.05,r*0.6,0,0.15,2.99); ctx.stroke();
      ctx.restore();
    }
    if(pl.land){
      /* Earth's axis: 23.5 degrees from vertical, the tilt that
         makes the seasons, drawn through both poles */
      var ax=Math.sin(0.41)*r*2.35, ay=-Math.cos(0.41)*r*2.35;
      ctx.strokeStyle="rgba(232,205,140,0.95)"; ctx.lineWidth=Math.max(1.1,r*0.14); ctx.lineCap="round";
      ctx.setLineDash([r*0.42,r*0.3]);
      ctx.beginPath(); ctx.moveTo(-ax,-ay); ctx.lineTo(ax,ay); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle="#F6E7BC";
      ctx.beginPath(); ctx.arc(Math.sin(0.41)*r,-Math.cos(0.41)*r,Math.max(1.3,r*0.16),0,6.2832); ctx.fill();
    }
    if(hoverPlanet===pl){
      ctx.strokeStyle="rgba(232,217,172,0.85)"; ctx.lineWidth=1.2;
      ctx.setLineDash([3,5]);
      ctx.beginPath(); ctx.arc(0,0,r+7,0,6.2832); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function draw(now){
    ctx.clearRect(0,0,W,H);
    var S=Math.max(W,H), cx=W/2, cy=H*0.44;
    var zoom=prefersReducedMotion?1:lerp(1,2.55,ease(smooth(0,0.48,p)));
    var backdrop=1-0.22*smooth(0.66,0.94,p);
    var fx=lerp(W*0.57,cx,smooth(0.10,0.52,p));
    var fy=lerp(H*0.42,cy,smooth(0.10,0.52,p));
    var drift=smooth(0,0.60,p); /* slow lateral parallax pan */
    var j, sc, x, y;

    /* nebulae — the slowest layer, yielding as the painted
       galaxy grows to fill the sky */
    sc=1+(zoom-1)*0.2;
    var nebAlpha=0.36*backdrop*(1-0.78*smooth(0.14,0.54,p));
    nebulae.forEach(function(n){
      x=fx+(cx+n.nx*S-fx)*sc; y=fy+(cy+n.ny*S-fy)*sc;
      var size=n.size*sc*(W<700?0.75:1);
      ctx.save(); ctx.translate(x,y); ctx.rotate(n.rot+(prefersReducedMotion?0:p*0.05));
      ctx.globalAlpha=nebAlpha;
      ctx.drawImage(nebulaSprites[n.sprite],-size/2,-size/2,size,size);
      ctx.restore();
    });

    /* distant galaxies, drifting past as we fall inward */
    var galAlpha=(1-smooth(0.20,0.50,p));
    if(galAlpha>0.01){
      galaxies.forEach(function(g){
        var s2=1+(zoom-1)*g.depth;
        x=fx+(cx+g.nx*S-fx)*s2+(g.depth-0.6)*W*0.05*drift;
        y=fy+(cy+g.ny*S-fy)*s2-(g.depth-0.6)*H*0.03*drift;
        if(x<-90||x>W+90||y<-90||y>H+90) return;
        var size=g.size*s2;
        ctx.save(); ctx.translate(x,y); ctx.rotate(g.rot);
        ctx.globalAlpha=galAlpha*0.62;
        ctx.drawImage(galaxySprites[g.sprite],-size/2,-size/2,size,size);
        ctx.restore();
      });
    }

    /* stars, three depths of parallax */
    stars.forEach(function(st){
      var s2=1+(zoom-1)*st.depth;
      x=fx+(cx+st.nx*S-fx)*s2+(st.depth-0.55)*W*0.035*drift;
      y=fy+(cy+st.ny*S-fy)*s2-(st.depth-0.55)*H*0.02*drift;
      if(x<-6||x>W+6||y<-6||y>H+6) return;
      var tw=prefersReducedMotion?0.85:0.72+0.28*Math.sin(now*0.0011+st.phase);
      ctx.globalAlpha=backdrop*Math.min(1,0.34+0.58*st.depth)*tw*0.92;
      ctx.fillStyle=st.tint;
      ctx.beginPath(); ctx.arc(x,y,st.r,0,6.2832); ctx.fill();
      if(st.depth>1&&st.r>1.2){
        ctx.globalAlpha*=0.4; ctx.strokeStyle=st.tint; ctx.lineWidth=0.8;
        var L2=st.r*4.2;
        ctx.beginPath();
        ctx.moveTo(x-L2,y); ctx.lineTo(x+L2,y);
        ctx.moveTo(x,y-L2); ctx.lineTo(x,y+L2);
        ctx.stroke();
      }
    });
    ctx.globalAlpha=1;

    /* the Milky Way: one of those galaxies, grown close */
    var mIn=smooth(0.18,0.54,p);
    var mR=lerp(46,Math.min(W*0.44,H*0.40),ease(mIn));
    var push=smooth(0.58,0.84,p);
    var pushScale=prefersReducedMotion?1:lerp(1,3.4,ease(push));
    var rot=prefersReducedMotion?-0.2:-0.28+p*0.18;
    var offAng=-0.62, offDist=0.52*mR*pushScale;
    var ox=Math.cos(offAng)*offDist, oy=Math.sin(offAng)*offDist*0.8;
    var rox=ox*Math.cos(rot)-oy*Math.sin(rot), roy=ox*Math.sin(rot)+oy*Math.cos(rot);
    var scy=W<640?H*0.40:H*0.43;
    var mcx=lerp(lerp(W*0.57,cx,mIn),cx-rox,push);
    var mcy=lerp(lerp(H*0.42,cy,mIn),scy-roy,push);
    /* the galaxy the camera is falling into is the painted layer
       behind this canvas (see updatePaint); the geometry above
       still places our sun's warm speck on one of its arms */
    /* our sun, first just a warm speck on the arm */
    var speck=smooth(0.46,0.62,p)*(1-smooth(0.82,0.96,p));
    if(speck>0.01){
      var pulse=prefersReducedMotion?1:0.85+0.15*Math.sin(now*0.0022);
      var gs=(46+90*push)*pulse;
      ctx.globalAlpha=speck*0.9;
      ctx.drawImage(warmGlow,mcx+rox-gs/2,mcy+roy-gs/2,gs,gs);
      ctx.globalAlpha=speck; ctx.fillStyle="#FBEFC8";
      ctx.beginPath(); ctx.arc(mcx+rox,mcy+roy,1.8+2.2*push,0,6.2832); ctx.fill();
      ctx.globalAlpha=1;
    }

    /* our solar system, opening out of that speck */
    var sIn=smooth(0.72,0.95,p);
    if(sIn>0.005){
      var sAlpha=ease(sIn);
      var sScale=prefersReducedMotion?1:lerp(0.5,1,ease(sIn));
      var maxR=Math.min(W*(W<640?0.47:0.46),H*(W<640?0.30:0.335))*sScale;
      var ss=clamp(Math.min(W,H)/820,0.9,1.22);
      var tilt=-0.16, squash=0.52;
      function orbitPoint(rad,ang){
        var ex=Math.cos(ang)*rad, ey=Math.sin(ang)*rad*squash;
        return [cx+ex*Math.cos(tilt)-ey*Math.sin(tilt), scy+ex*Math.sin(tilt)+ey*Math.cos(tilt)];
      }
      /* the orbital plane itself is a wash of violet pigment,
         pooling warm gold near the Sun — the galaxy's own colours,
         carried down to this smallest plate */
      ctx.save(); ctx.translate(cx,scy); ctx.rotate(tilt); ctx.scale(1,squash);
      var plane=ctx.createRadialGradient(0,0,0,0,0,maxR*1.12);
      plane.addColorStop(0,"rgba(248,214,140,"+(0.20*sAlpha)+")");
      plane.addColorStop(0.45,"rgba(150,124,216,"+(0.16*sAlpha)+")");
      plane.addColorStop(0.85,"rgba(110,90,168,"+(0.10*sAlpha)+")");
      plane.addColorStop(1,"rgba(110,90,168,0)");
      ctx.fillStyle=plane;
      ctx.beginPath(); ctx.arc(0,0,maxR*1.12,0,6.2832); ctx.fill();
      ctx.restore();
      /* pencil orbits in perspective: the far side of each ellipse
         is faint and dashed, the near side solid and brighter, so
         the orbital plane reads as tilted in space. Each line is
         a broad violet under-stroke with a fine ivory one on top,
         like a brush dragged twice through wet paint. */
      PLANETS.forEach(function(pl){
        for(var a=0;a<6.2832;a+=0.09){
          var mid=a+0.045, near=Math.sin(mid)>0;
          var p1=orbitPoint(pl.orbit*maxR*(1+0.006*Math.sin(3*a+pl.seed)),a);
          var p2=orbitPoint(pl.orbit*maxR*(1+0.006*Math.sin(3*(a+0.09)+pl.seed)),a+0.09);
          ctx.setLineDash(near?[]:[2.5,5]);
          ctx.strokeStyle="rgba(150,124,216,"+((near?0.20:0.08)*sAlpha)+")";
          ctx.lineWidth=near?3.4:2.6;
          ctx.beginPath(); ctx.moveTo(p1[0],p1[1]); ctx.lineTo(p2[0],p2[1]); ctx.stroke();
          ctx.strokeStyle="rgba(240,228,196,"+((near?0.44:0.15)*sAlpha)+")";
          ctx.lineWidth=near?1.25:1;
          ctx.beginPath(); ctx.moveTo(p1[0],p1[1]); ctx.lineTo(p2[0],p2[1]); ctx.stroke();
        }
        ctx.setLineDash([]);
        /* gold dust settled along the orbit */
        for(var d=0;d<14;d++){
          var da=pl.seed+d*0.449+0.31*Math.sin(d*2.7+pl.seed);
          var dp=orbitPoint(pl.orbit*maxR,da);
          ctx.globalAlpha=sAlpha*(0.25+0.4*((Math.sin(da)+1)/2));
          ctx.fillStyle="#E8CD8C";
          ctx.beginPath(); ctx.arc(dp[0],dp[1],0.9+0.5*Math.sin(d*3.1+pl.seed),0,6.2832); ctx.fill();
        }
        ctx.globalAlpha=1;
      });
      /* planets placed first, so far-side ones pass behind the Sun
         and near-side ones in front; size grows toward the viewer */
      PLANETS.forEach(function(pl){
        var ang=pl.phase+(prefersReducedMotion?0:solarT*pl.speed);
        var pt=orbitPoint(pl.orbit*maxR,ang);
        pl.x=pt[0]; pl.y=pt[1]; pl.depth=Math.sin(ang);
        pl.r=pl.size*ss*sScale*(0.84+0.30*((pl.depth+1)/2));
      });
      PLANETS.forEach(function(pl){ if(pl.depth<0) drawPlanet(pl,pl.x,pl.y,pl.r,sAlpha); });
      /* the sun */
      var sunR=23*ss*sScale;
      ctx.globalAlpha=sAlpha;
      ctx.drawImage(warmGlow,cx-sunR*3.4,scy-sunR*3.4,sunR*6.8,sunR*6.8);
      ctx.strokeStyle="rgba(248,196,104,"+(0.55*sAlpha)+")"; ctx.lineWidth=1.8; ctx.lineCap="round";
      for(j=0;j<18;j++){
        var ra=j/18*6.2832+0.17*Math.sin(j*2.3);
        var r1=sunR*1.22, r2=sunR*(1.5+0.22*Math.sin(j*3.7));
        ctx.beginPath();
        ctx.moveTo(cx+Math.cos(ra)*r1,scy+Math.sin(ra)*r1);
        ctx.lineTo(cx+Math.cos(ra)*r2,scy+Math.sin(ra)*r2);
        ctx.stroke();
      }
      var sunGr=ctx.createRadialGradient(cx-sunR*0.3,scy-sunR*0.35,sunR*0.1,cx,scy,sunR*1.2);
      sunGr.addColorStop(0,"#FFF6D2"); sunGr.addColorStop(0.55,"#F6C65E"); sunGr.addColorStop(1,"#DE8A34");
      ctx.fillStyle=sunGr; ctx.globalAlpha=sAlpha;
      ctx.beginPath(); ctx.arc(cx,scy,sunR,0,6.2832); ctx.fill();
      /* pigment blooms on the Sun's face, same hand as the planets */
      ctx.save();
      ctx.beginPath(); ctx.arc(cx,scy,sunR,0,6.2832); ctx.clip();
      ctx.fillStyle="rgba(255,246,210,0.45)";
      ctx.beginPath(); ctx.ellipse(cx-sunR*0.34,scy-sunR*0.3,sunR*0.42,sunR*0.26,-0.5,0,6.2832); ctx.fill();
      ctx.fillStyle="rgba(222,148,56,0.32)";
      ctx.beginPath(); ctx.ellipse(cx+sunR*0.38,scy+sunR*0.42,sunR*0.36,sunR*0.22,0.4,0,6.2832); ctx.fill();
      ctx.fillStyle="rgba(190,110,60,0.22)";
      ctx.beginPath(); ctx.ellipse(cx+sunR*0.1,scy-sunR*0.55,sunR*0.3,sunR*0.16,0.2,0,6.2832); ctx.fill();
      ctx.restore();
      ctx.strokeStyle="rgba(250,240,210,0.5)"; ctx.lineWidth=1.2;
      ctx.beginPath(); ctx.arc(cx,scy,sunR,0,6.2832); ctx.stroke();
      ctx.globalAlpha=1;
      /* near-side planets, in front of the Sun */
      PLANETS.forEach(function(pl){ if(pl.depth>=0) drawPlanet(pl,pl.x,pl.y,pl.r,sAlpha); });
    }else{
      PLANETS.forEach(function(pl){ pl.x=-999; pl.y=-999; });
    }
  }

  /* the two painted layers ride the same camera as the canvas,
     on one continuous zoom: the universe wash slowly swells, the
     galaxy painting grows — logarithmically, so the fall feels
     even — from one small spiral among the stars to fill the
     sky, then rushes past and settles as a faint violet-gold
     nebula behind the Solar System instead of vanishing. The
     focal point drifts from 57% to dead centre as we arrive, so
     every plate is centred on the same spot. */
  function updatePaint(){
    if(!paintUniverse||!paintGalaxy) return;
    if(Math.abs(p-paintCache)<0.0004) return;
    paintCache=p;
    var gIn=smooth(0.06,0.54,p);
    var push=smooth(0.58,0.86,p);
    var shift=smooth(0.10,0.54,p);
    var tx=(-0.07*stage.clientWidth*shift).toFixed(1);
    var ty=(0.01*stage.clientHeight*shift).toFixed(1);
    /* the cosmos falls toward its small galaxy — a long logarithmic
       zoom on the focal point — then melts to a faint starfield */
    var uScale=prefersReducedMotion?1.02:Math.exp(lerp(Math.log(1.02),Math.log(2.7),ease(smooth(0.03,0.54,p))));
    paintUniverse.style.transform="translate("+tx+"px,"+ty+"px) scale("+uScale.toFixed(4)+")";
    paintUniverse.style.opacity=(1-0.88*smooth(0.32,0.56,p)).toFixed(3);
    var gScale=Math.exp(lerp(Math.log(0.12),Math.log(1.05),ease(gIn)));
    if(!prefersReducedMotion) gScale*=lerp(1,2.15,ease(push));
    paintGalaxy.style.transform="translate("+tx+"px,"+ty+"px) scale("+gScale.toFixed(4)+")";
    paintGalaxy.style.opacity=((0.35+0.57*gIn)*(1-0.87*smooth(0.72,0.95,p))).toFixed(3);
  }

  function updateChrome(){
    updatePaint();
    /* captions hand over to one another — each line is already
       arriving as the last one leaves, never a blank beat */
    var op=[
      1-smooth(0.28,0.44,p),
      smooth(0.28,0.44,p)*(1-smooth(0.62,0.76,p)),
      /* the home line yields as the season choices arrive */
      smooth(0.74,0.87,p)*(1-smooth(0.91,0.98,p))
    ];
    if(Math.abs(p-progressCache)>0.002){
      progressCache=p;
      gatewayElement.style.setProperty("--cg-progress",p.toFixed(3));
    }
    for(var k=0;k<3;k++){
      if(Math.abs(op[k]-capCache[k])>0.004){
        capCache[k]=op[k];
        caps[k].style.opacity=op[k].toFixed(3);
        caps[k].style.transform="translate(-50%,"+((1-op[k])*12).toFixed(1)+"px)";
      }
    }
    var hintOp=1-smooth(0.0,0.028,p);
    if(Math.abs(hintOp-hintCache)>0.004){
      hintCache=hintOp; hint.style.opacity=hintOp.toFixed(3);
    }
    /* the scale bar: weights follow the same handovers as the
       captions, the fourth plate blends in as the seasons open,
       and the hand-drawn ruler shortens with the world */
    if(scaleBox&&scaleItems.length===4){
      var w=[
        (1-smooth(0.28,0.44,p))*(1-scaleSeason),
        smooth(0.28,0.44,p)*(1-smooth(0.62,0.76,p))*(1-scaleSeason),
        smooth(0.62,0.76,p)*(1-scaleSeason),
        scaleSeason
      ];
      for(var s2=0;s2<4;s2++){
        if(Math.abs(w[s2]-scaleCache[s2])>0.004){
          scaleCache[s2]=w[s2];
          scaleItems[s2].style.opacity=w[s2].toFixed(3);
          scaleItems[s2].style.transform="translateY("+((1-w[s2])*7).toFixed(1)+"px)";
        }
      }
      var ruler=w[0]*176+w[1]*142+w[2]*112+w[3]*88;
      if(Math.abs(ruler-rulerCache)>0.5){
        rulerCache=ruler;
        scaleBox.style.setProperty("--cg-ruler",ruler.toFixed(1)+"px");
      }
      var dom=0;
      for(var s3=1;s3<4;s3++) if(w[s3]>w[dom]) dom=s3;
      if(dom!==activeScale){
        activeScale=dom;
        updateScaleLabel();
      }
    }
    var ready=p>0.90;
    if(ready!==enterReady){
      enterReady=ready;
      gatewayElement.classList.toggle("cg-home-ready",ready);
      if(ready){
        enterWrap.hidden=false;
        requestAnimationFrame(function(){ if(enterReady) enterWrap.className="cg-enter-wrap ready"; });
      }else{
        enterWrap.className="cg-enter-wrap";
        enterWrap.hidden=true;
      }
    }
    var scene=p<0.40?0:(p<0.74?1:2);
    if(scene!==activeScene){
      activeScene=scene;
      dots.forEach(function(d,idx){ d.setAttribute("aria-current",idx===scene?"true":"false"); });
    }
    if(p>0.84&&!seasonsOpen&&canvas.style.cursor!=="pointer") canvas.style.cursor="pointer";
    if(hoverPlanet&&performance.now()<labelUntil){
      label.style.left=hoverPlanet.x+"px";
      label.style.top=hoverPlanet.y+"px";
      if(label.className.indexOf("show")===-1) label.className="cg-planet-label show";
    }else if(label.className.indexOf("show")>-1){
      label.className="cg-planet-label";
    }
  }

  function updateScaleLabel(){
    if(!scaleBox||activeScale<0) return;
    var labels=currentLanguage==="zh"
      ?["可观测宇宙 · 直径约 3×10¹⁰ pc（秒差距），约 28 Gpc，宇宙年龄约 138 亿年",
        "银河系 · 直径约 10 万光年，太阳绕行一圈约 2.3 亿年",
        "太阳系 · 海王星轨道半径 30 AU（天文单位），1 AU = 日地距离",
        "地球轨道 · 距太阳 1 AU，一圈轨道，一年"]
      :["Observable universe · ~3×10¹⁰ pc across, ≈ 28 Gpc, 13.8 billion years old",
        "Milky Way · ~100,000 light-years across, the Sun's one turn ≈ 230 million years",
        "Solar System · Neptune orbits at 30 AU, 1 AU = Earth–Sun distance",
        "Earth's orbit · 1 AU from the Sun, one orbit, one year"];
    scaleBox.setAttribute("aria-label",labels[activeScale]);
  }

  function frame(now){
    if(entered) return;
    var dt=lastT?Math.min(0.05,(now-lastT)/1000):0.016;
    lastT=now;
    p=prefersReducedMotion?targetP:p+(targetP-p)*0.065;
    /* the fourth plate's scale blends in/out with the seasons */
    var seasonTarget=seasonsOpen?1:0;
    scaleSeason=prefersReducedMotion?seasonTarget:scaleSeason+(seasonTarget-scaleSeason)*Math.min(1,dt*4.2);
    if(Math.abs(seasonTarget-scaleSeason)<0.004) scaleSeason=seasonTarget;
    if(Math.abs(targetP-p)<0.0004) p=targetP;
    solarT+=dt*smooth(0.74,0.96,p);
    draw(now);
    updateChrome();
    animationFrameId=requestAnimationFrame(frame);
  }

  function onScroll(){
    var max=gatewayScrollElement.scrollHeight-gatewayScrollElement.clientHeight;
    targetP=max>0?clamp(gatewayScrollElement.scrollTop/max,0,1):0;
  }
  gatewayScrollElement.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",function(){ resize(); onScroll(); });

  dots.forEach(function(d){
    d.addEventListener("click",function(){
      var frac=[0,0.54,1][parseInt(d.getAttribute("data-cg-scene"),10)];
      var max=gatewayScrollElement.scrollHeight-gatewayScrollElement.clientHeight;
      gatewayScrollElement.scrollTo({top:frac*max,behavior:prefersReducedMotion?"auto":"smooth"});
    });
  });

  function planetAt(x,y){
    var best=null,bestD=1e9;
    PLANETS.forEach(function(pl){
      var d=Math.hypot(pl.x-x,pl.y-y);
      if(d<Math.max(26,pl.r+15)&&d<bestD){ best=pl; bestD=d; }
    });
    return best;
  }
  function showLabel(pl,holdMs){
    hoverPlanet=pl;
    label.textContent=currentLanguage==="zh"?pl.zh:pl.en;
    labelUntil=performance.now()+holdMs;
  }
  canvas.addEventListener("pointermove",function(e){
    if(e.pointerType!=="mouse") return;
    var rect=canvas.getBoundingClientRect();
    var pl=planetAt(e.clientX-rect.left,e.clientY-rect.top);
    canvas.style.cursor=pl?"pointer":"";
    if(pl) showLabel(pl,400); else if(hoverPlanet){ hoverPlanet=null; labelUntil=0; }
  });
  canvas.addEventListener("pointerleave",function(){ hoverPlanet=null; labelUntil=0; });
  canvas.addEventListener("click",function(e){
    if(seasonsOpen) return;
    /* once home is in view, tapping the Solar System itself
       opens the seasons arranged around Earth's orbit */
    if(p>0.85){ openSeasons(); return; }
    var rect=canvas.getBoundingClientRect();
    var pl=planetAt(e.clientX-rect.left,e.clientY-rect.top);
    if(pl) showLabel(pl,2600);
  });
  function refreshLanguage() {
    if(hoverPlanet) label.textContent=currentLanguage==="zh"?hoverPlanet.zh:hoverPlanet.en;
    var names=currentLanguage==="zh"
      ?["第一幕 — 宇宙","第二幕 — 银河系","第三幕 — 太阳系"]
      :["Scene 1 — The Universe","Scene 2 — The Milky Way","Scene 3 — Our Solar System"];
    dots.forEach(function(d,idx){ d.setAttribute("aria-label",names[idx]); });
    gatewayScrollElement.setAttribute("aria-label",currentLanguage==="zh"?"星门 — 向下滚动，慢慢回家":"Cosmic Gateway — scroll to journey home");
    refreshAudioLabel();
    updateSeasonHint();
    updateScaleLabel();
  };
  function updateSeasonHint(){
    if(!seasonHintEl) return;
    var touch=window.matchMedia("(hover: none)").matches;
    seasonHintEl.textContent=touch
      ?(currentLanguage==="zh"?"点一点地球，看看它的季节。":"Tap an Earth to reveal its season.")
      :(currentLanguage==="zh"?"把鼠标放在地球上，看看它的季节。":"Hover an Earth to reveal its season.");
  }

  /* ---------- Scene 4: choose your season ---------- */
  function setPreview(s){
    if(!seasonsEl||previewSeason===s) return;
    previewSeason=s;
    seasonsEl.setAttribute("data-preview",s||"none");
    if(!s){
      seasonsEl.classList.remove("video-on");
      if(seasonVideo) seasonVideo.pause();
      return;
    }
    var flags=backgroundFlags||{};
    if(!seasonVideo||prefersReducedMotion||flags.saveData) return;
    var base=seasonBase(s);
    if(!base) return;
    /* literal paths so the bundler inlines them */
    var POSTERS={spring:"assets/images/season-spring-sakura-poster.jpg",summer:"assets/images/season-summer-rain-poster.jpg",autumn:"assets/images/season-autumn-maple-poster.jpg",winter:"assets/images/season-winter-snow-poster.jpg"};
    var VIDEOS={spring:["assets/video/season-spring-sakura.webm","assets/video/season-spring-sakura.mp4"],summer:["assets/video/season-summer-rain.webm","assets/video/season-summer-rain.mp4"],autumn:["assets/video/season-autumn-maple.webm","assets/video/season-autumn-maple.mp4"],winter:["assets/video/season-winter-snow.webm","assets/video/season-winter-snow.mp4"]};
    seasonVideo.poster=POSTERS[s];
    seasonVideo.innerHTML='<source src="'+VIDEOS[s][0]+'" type="video/webm"><source src="'+VIDEOS[s][1]+'" type="video/mp4">';
    seasonVideo.load();
    var pr=seasonVideo.play();
    if(pr&&pr.catch) pr.catch(function(){});
    seasonsEl.classList.add("video-on");
  }
  function showSeason(s){
    revealedSeason=s;
    if(seasonsEl) seasonsEl.setAttribute("data-reveal",s||"");
    setPreview(s);
  }
  function updateReveal(){
    if(seasonChosen) return;
    var s=revealSrc.earth||revealSrc.card||revealSrc.focus||revealSrc.touch;
    if(s){
      if(hideTimer){ clearTimeout(hideTimer); hideTimer=null; }
      showSeason(s);
    }else if(revealedSeason&&!hideTimer){
      /* a short grace period, so the cursor can travel from the
         Earth across the gap onto its card without losing it */
      hideTimer=setTimeout(function(){ hideTimer=null; if(!seasonChosen) showSeason(null); },380);
    }
  }
  function resetReveal(){
    revealSrc={earth:null,card:null,focus:null,touch:null};
    if(hideTimer){ clearTimeout(hideTimer); hideTimer=null; }
    showSeason(null);
  }
  function openSeasons(){
    if(!seasonsEl||seasonsOpen||entered) return;
    seasonsOpen=true;
    gatewayElement.classList.add("seasons-open");
    gatewayScrollElement.style.overflow="hidden";
    seasonsEl.hidden=false;
    resetReveal();
    updateSeasonHint();
    requestAnimationFrame(function(){ if(seasonsOpen) seasonsEl.classList.add("open"); });
    /* focus the plate itself, not an Earth — no card until the
       visitor reaches for one (Tab moves to the first Earth) */
    setTimeout(function(){ if(seasonsOpen) seasonsEl.focus({preventScroll:true}); },prefersReducedMotion?60:420);
  }
  function closeSeasons(){
    if(!seasonsEl||!seasonsOpen) return;
    seasonsOpen=false;
    gatewayElement.classList.remove("seasons-open");
    seasonsEl.classList.remove("open","video-on");
    resetReveal();
    if(seasonVideo) seasonVideo.pause();
    gatewayScrollElement.style.overflow="";
    setTimeout(function(){ if(!seasonsOpen) seasonsEl.hidden=true; },prefersReducedMotion?60:820);
    var choose=document.getElementById("cgChoose");
    if(choose&&enterReady) choose.focus({preventScroll:true});
  }
  function chooseSeason(s){
    if(seasonChosen||entered) return;
    seasonChosen=true;
    if(hideTimer){ clearTimeout(hideTimer); hideTimer=null; }
    /* failsafe: whatever happens below, the visitor goes home */
    setTimeout(enterSite,prefersReducedMotion?300:1600);
    try{ showSeason(s); applySeason(s); }catch(e){}
    seasonsEl.classList.add("chosen");
    gatewayElement.classList.add("season-chosen");
    seasonBtns.forEach(function(b){ b.disabled=true; });
    earthBtns.forEach(function(b){ b.disabled=true; });
    /* linger a breath in the chosen landscape, then fall home */
    setTimeout(enterSite,prefersReducedMotion?160:1050);
  }
  earthBtns.forEach(function(b){
    var s=b.getAttribute("data-earth-season");
    b.addEventListener("pointerdown",function(e){ lastPointerType=e.pointerType||""; });
    b.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" ") lastPointerType="keyboard"; });
    b.addEventListener("pointerenter",function(e){
      if(e.pointerType==="touch") return;
      revealSrc.earth=s; updateReveal();
    });
    b.addEventListener("pointerleave",function(e){
      if(e.pointerType==="touch") return;
      if(revealSrc.earth===s) revealSrc.earth=null;
      updateReveal();
    });
    b.addEventListener("focus",function(){ revealSrc.focus=s; updateReveal(); });
    b.addEventListener("blur",function(){
      if(revealSrc.focus===s) revealSrc.focus=null;
      updateReveal();
    });
    b.addEventListener("click",function(){
      /* touch has no hover: first tap reveals, second tap (or a
         tap on the card) chooses. Mouse and keyboard choose now. */
      if(lastPointerType==="touch"&&revealSrc.touch!==s){
        revealSrc.touch=s; updateReveal(); return;
      }
      chooseSeason(s);
    });
  });
  seasonBtns.forEach(function(b){
    var s=b.getAttribute("data-season-choose");
    b.addEventListener("pointerenter",function(e){
      if(e.pointerType==="touch") return;
      revealSrc.card=s; updateReveal();
    });
    b.addEventListener("pointerleave",function(e){
      if(e.pointerType==="touch") return;
      if(revealSrc.card===s) revealSrc.card=null;
      updateReveal();
    });
    b.addEventListener("focus",function(){ revealSrc.focus=s; updateReveal(); });
    b.addEventListener("blur",function(){
      if(revealSrc.focus===s) revealSrc.focus=null;
      updateReveal();
    });
    b.addEventListener("click",function(){ chooseSeason(s); });
  });
  /* delegated fallback: a click anywhere on a card or Earth chooses,
     even if a child element or overlay swallows the button handler */
  if(seasonsEl) seasonsEl.addEventListener("click",function(e){
    var hit=e.target.closest?e.target.closest("[data-season-choose],[data-earth-season]"):null;
    if(hit){ chooseSeason(hit.getAttribute("data-season-choose")||hit.getAttribute("data-earth-season")); }
  });
  if(seasonsEl) seasonsEl.addEventListener("click",function(e){
    /* tapping the empty sky puts the card away again */
    var t=e.target;
    if(t===seasonsEl||(t.classList&&(t.classList.contains("cg-seasons-in")||
       t.classList.contains("cg-orbit")||t.classList.contains("cg-orbit-stage")))){
      revealSrc.touch=null;
      var ae=document.activeElement;
      if(ae&&ae.classList&&ae.classList.contains("cg-earth-btn")) ae.blur();
      updateReveal();
    }
  });
  var seasonBack=document.getElementById("cgSeasonBack");
  if(seasonBack) seasonBack.addEventListener("click",closeSeasons);
  var chooseBtn=document.getElementById("cgChoose");
  if(chooseBtn) chooseBtn.addEventListener("click",openSeasons);
  onSeasonChanged(function(s){ if(seasonsOpen&&!seasonChosen&&revealedSeason===s) setPreview(s); });

  /* ---------- the door: enter with sound, or in silence ----------
     Choosing sound starts Clair de lune (see js/audio.js);
     either way the door fades and the scroll journey begins. */
  var door=document.getElementById("cgDoor");
  var doorSoundBtn=document.getElementById("cgDoorSound");
  var doorSilenceBtn=document.getElementById("cgDoorSilence");
  var soundToggle=document.getElementById("cgSoundToggle");
  var doorOpen=false;
  function openDoor(withSound){
    if(doorOpen) return;
    doorOpen=true;
    if(withSound) startClairDeLune(soundToggle);
    gatewayElement.classList.remove("door-closed");
    if(door) door.classList.add("open");
    setTimeout(function(){ if(door) door.style.display="none"; },prefersReducedMotion?60:1280);
    if(gatewayScrollElement.focus) gatewayScrollElement.focus({preventScroll:true});
  }
  if(doorSoundBtn) doorSoundBtn.addEventListener("click",function(){ openDoor(true); });
  if(doorSilenceBtn) doorSilenceBtn.addEventListener("click",function(){ openDoor(false); });
  if(soundToggle) soundToggle.addEventListener("click",toggleSound);

  function enterSite(){
    if(entered) return;
    entered=true;
    if(seasonVideo) seasonVideo.pause();
    try{ window.sessionStorage.setItem("bf-cosmic-entered","1"); }catch(e){}
    gatewayElement.className="leaving";
    document.body.classList.remove("cosmic-lock");
    window.scrollTo(0,0);
    setTimeout(function(){
      gatewayElement.className="gone";
      if(animationFrameId) cancelAnimationFrame(animationFrameId);
      var video=document.getElementById("rainVideo");
      var home=document.getElementById("homeView");
      if(video&&home&&home.style.display!=="none"&&!prefersReducedMotion&&!(navigator.connection&&navigator.connection.saveData)){
        var pr=video.play(); if(pr&&pr.catch) pr.catch(function(){});
      }
      var logo=document.getElementById("logoHome");
      if(logo&&logo.focus) logo.focus({preventScroll:true});
    },prefersReducedMotion?420:920);
  }
  document.getElementById("cgEnter").addEventListener("click",enterSite);
  document.getElementById("cgSkip").addEventListener("click",enterSite);
  gatewayElement.addEventListener("keydown",function(e){
    /* at the door, only the two lines exist: Tab moves between
       them, Escape quietly chooses silence */
    if(!doorOpen){
      if(e.key==="Escape") openDoor(false);
      else if(e.key==="Tab"){
        e.preventDefault();
        var nextDoor=(document.activeElement===doorSoundBtn)?doorSilenceBtn:doorSoundBtn;
        if(nextDoor) nextDoor.focus();
      }
      return;
    }
    if(e.key==="Escape"){
      if(seasonsOpen&&!seasonChosen) closeSeasons();
      else enterSite();
      return;
    }
    /* keep Tab among the season choices while they are open */
    if(seasonsOpen&&e.key==="Tab"){
      var shownCard=seasonBtns.filter(function(b){
        return b.getAttribute("data-season-choose")===revealedSeason; });
      var items=earthBtns.concat(shownCard,[seasonBack,document.getElementById("cgSkip")],
        Array.prototype.slice.call(gatewayElement.querySelectorAll(".cg-lang button"))).filter(Boolean);
      var idx=items.indexOf(document.activeElement);
      if(idx===-1) return;
      e.preventDefault();
      var next=items[(idx+(e.shiftKey?-1:1)+items.length)%items.length];
      next.focus();
    }
  });

  /* rest the rain while we are still among the stars */
  var rainVideo=document.getElementById("rainVideo");
  if(rainVideo) rainVideo.pause();
  resize(); onScroll();
  animationFrameId=requestAnimationFrame(frame);
  if(typeof window.__bfDoorChoice==="boolean"){ openDoor(window.__bfDoorChoice); }
  else if(doorSoundBtn&&doorSoundBtn.focus) doorSoundBtn.focus({preventScroll:true});
  else if(gatewayScrollElement.focus) gatewayScrollElement.focus({preventScroll:true});
  return refreshLanguage;
}

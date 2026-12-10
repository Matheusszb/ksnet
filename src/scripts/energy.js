// Local canvases only: each discharge follows its own conductor, never the copy.
const sources = [
  { selector: '.hero-brandmark', shape: 'ring', color: 'blue', period: 12 },
  { selector: '.hero', shape: 'ribbon', color: 'blue', period: 18 },
  { selector: '.plan-card--blue', shape: 'frame', color: 'blue', period: 8 },
  { selector: '.plan-card--gold', shape: 'frame', color: 'gold', period: 11 },
  { selector: '.final-cta', shape: 'ribbon', color: 'blue', period: 14 },
];
const palette = {
  blue: ['#125bff', '#23d6ff', '#efffff'],
  gold: ['#df8c18', '#ffd568', '#fff9dc'],
};
const tau = Math.PI * 2;
const wrap = n => n - Math.floor(n);
const smooth = n => n*n*(3-2*n);
function hash(n) { return wrap(Math.sin(n*127.1 + 311.7)*43758.5453); }
function noise(n, seed) {
  const i = Math.floor(n);
  return 2*(hash(i+seed)*(1-smooth(n-i)) + hash(i+1+seed)*smooth(n-i))-1;
}

// Arc-length sampling keeps the speed steady as a filament turns a corner.
function roundedFrame(w, h, pad, r) {
  const x = w-2*pad-2*r, y = h-2*pad-2*r, arc = Math.PI*r/2;
  const parts = [x,arc,y,arc,x,arc,y,arc];
  const length = 2*(x+y)+4*arc;
  return fraction => {
    let d = wrap(fraction)*length;
    for (let i=0;i<8;i++) {
      if (d > parts[i] && i<7) { d-=parts[i]; continue; }
      if (i===0) return [pad+r+d,pad,0,-1];
      if (i===2) return [w-pad,pad+r+d,1,0];
      if (i===4) return [w-pad-r-d,h-pad,0,1];
      if (i===6) return [pad,h-pad-r-d,-1,0];
      const angle = (i-3)*Math.PI/4 + d/r;
      const nx = Math.cos(angle), ny = Math.sin(angle);
      return [(i<4?w-pad-r:pad+r)+r*nx,(i<3||i===7?pad+r:h-pad-r)+r*ny,nx,ny];
    }
  };
}

function makeTrack(kind,w,h,pad) {
  if (kind==='frame') return roundedFrame(w,h,pad,15);
  if (kind==='ring') return u => {
    const a=u*tau, nx=Math.cos(a), ny=Math.sin(a);
    const r=(w-2*pad)*.535;
    return [w/2+nx*r,h/2+ny*r,nx,ny];
  };
  return u => [w*u, h*(.7+.12*Math.sin(u*6)-.36*u),0,-1];
}

function stroke(ctx,path,colors,weight,opacity) {
  ctx.lineJoin='round'; ctx.lineCap='round';
  for (const [width,color,alpha] of [[9,colors[0],.09],[4,colors[0],.42],[1.9,colors[1],.92],[.78,colors[2],1]]) {
    ctx.lineWidth=width*weight; ctx.strokeStyle=color; ctx.globalAlpha=opacity*alpha;
    ctx.stroke(path);
  }
}

function discharge(ctx,scene,t,lane) {
  const {shape,period,track,colors,seed,compact,w,h} = scene;
  const cycle=t/period + lane*.47 + seed*.001;
  const phase=wrap(cycle);
  // Fixed topology per cycle. A slow envelope hides the topology change.
  const envelope = shape==='ribbon'
    ? smooth(Math.max(0, Math.min(1,(phase-.24)*7,(.79-phase)*7)))
    : smooth(Math.min(1,phase*8,(1-phase)*7));
  if (!envelope) return;
  const s=seed+Math.floor(cycle)*17+lane*131;
  const span=shape==='ribbon'?.64:shape==='ring'?.26:.2;
  const head=shape==='ribbon'?phase*(1-span):cycle+lane*.23;
  const amplitude=shape==='ring'?10:shape==='ribbon'?9:5.4;
  const count=compact?34:58;
  const main=new Path2D(), forks=new Path2D();
  let tip;
  for (let i=0;i<=count;i++) {
    const u=i/count;
    const [bx,by,nx,ny]=track(head+span*u);
    const envelopeAlong=Math.sin(Math.PI*u);
    const drift=t*.51;
    const jitter=(noise(u*7+drift,s)*.88 + noise(u*29+drift*.7,s+44)*.52 + noise(u*73-drift,s+71)*.19)*amplitude;
    const px=bx+nx*jitter*envelopeAlong, py=by+ny*jitter*envelopeAlong;
    if (i===0) main.moveTo(px,py); else main.lineTo(px,py);
    tip=[px,py,nx,ny];
    if(i===Math.floor(count*.29)||i===Math.floor(count*.71)) {
      const reach=(shape==='ring'?22:shape==='frame'?13:17)*(.7+hash(s+i)*.6);
      let prevX=px,prevY=py;
      forks.moveTo(px,py);
      for(let k=1;k<=9;k++) {
        const f=k/9, side=reach*(f*.85+noise(f*7+drift,s+i)*.17);
        prevX=px+nx*f*reach-ny*side;
        prevY=py+ny*f*reach+nx*side;
        forks.lineTo(prevX,prevY);
        if(k===5 && !compact) {
          forks.lineTo(prevX+nx*reach*.27+ny*3,prevY+ny*reach*.27-nx*3);
          forks.moveTo(prevX,prevY);
        }
      }
    }
  }
  const light=envelope*(lane?.54:.92)*(.94+.06*Math.sin(t*1.6+s));
  stroke(ctx,forks,colors,.54,light*.75);
  stroke(ctx,main,colors,lane ? .78 : 1.12,light);
  // Short-lived ion sparks follow the leading tip; no full-surface flashes.
  const [px,py,nx,ny]=tip;
  for(let j=0;j<(compact?2:4);j++) {
    const age=wrap(t*.55+j*.27), offset=(hash(j+s)-.5)*13;
    ctx.globalAlpha=light*Math.sin(age*Math.PI)*.76;
    ctx.fillStyle=colors[2];
    ctx.fillRect(px+age*(nx*12-ny*offset),py+age*(ny*12+nx*offset),1.3,1.3);
  }
  if (lane===0 && shape!=='frame') {
    for(let j=0;j<(compact?5:13);j++) {
      const u=wrap(hash(seed+j)+t*.016), a=t*.35+j;
      ctx.globalAlpha=.15+.35*(1+Math.sin(a))/2;
      ctx.fillStyle=colors[1];
      ctx.fillRect(w*u,h*(.1+.79*hash(seed+j+32)) + Math.sin(a)*5,1.6,1.6);
    }
  }
  ctx.globalAlpha=1;
}

export function initEnergy() {
  if (!window.IntersectionObserver || !window.ResizeObserver || !window.Path2D) return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const small=matchMedia('(max-width: 760px)');
  const pointer=matchMedia('(hover: hover) and (pointer: fine)');
  const scenes=new Map(), active=new Set();
  let frame=0, previous=0, elapsed=1.1;
  const allowed=()=>!document.hidden && !motion.matches;

  function resize(scene) {
    if (!active.has(scene) || !allowed()) { scene.needsResize=true; return; }
    const {canvas}=scene;
    scene.needsResize=false;
    scene.compact=small.matches;
    scene.w=canvas.clientWidth; scene.h=canvas.clientHeight;
    if(!scene.w||!scene.h) return;
    const dpr=Math.min(devicePixelRatio||1,scene.compact?1:1.5);
    canvas.width=Math.round(scene.w*dpr); canvas.height=Math.round(scene.h*dpr);
    scene.ctx.setTransform(dpr,0,0,dpr,0,0);
    scene.track=makeTrack(scene.shape,scene.w,scene.h,parseFloat(getComputedStyle(canvas).getPropertyValue('--field-pad'))||0);
  }
  function tick(now) {
    frame=0;
    if(!allowed()||!active.size) {sync();return;}
    const step=1000/(small.matches?20:30);
    if(!previous || now-previous>=step-.8) {
      elapsed+=previous?Math.min(now-previous,100)/1000:0;
      previous=now;
      for(const scene of active) {
        if(!scene.track) continue;
        scene.ctx.clearRect(0,0,scene.w,scene.h);
        discharge(scene.ctx,scene,elapsed,0);
        if(scene.shape==='ring' || (scene.shape==='frame' && !scene.compact)) discharge(scene.ctx,scene,elapsed,1);
      }
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    document.documentElement.classList.toggle('energy-running',allowed());
    if(allowed() && active.size) {
      for (const scene of active) if (scene.needsResize || !scene.track) resize(scene);
      if(!frame)frame=requestAnimationFrame(tick);
    }
    else {cancelAnimationFrame(frame);frame=0;previous=0;}
  }
  const sizes=new ResizeObserver(entries=>{
    for(const e of entries) {const scene=scenes.get(e.target.parentElement); if(scene)resize(scene);}
  });
  for(const [idx,config] of sources.entries()) {
    for(const host of document.querySelectorAll(config.selector)) {
      const canvas=document.createElement('canvas');
      canvas.className='energy-field field-'+config.shape;
      canvas.setAttribute('aria-hidden','true');
      const ctx=canvas.getContext('2d');
      if(!ctx)continue;
      canvas.width=1; canvas.height=1;
      host.prepend(canvas);
      const scene={...config,canvas,ctx,colors:palette[config.color],seed:283+idx*153};
      scenes.set(host,scene);sizes.observe(canvas);
    }
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries) {
      const host=e.target, scene=scenes.get(host);
      host.classList.toggle('energy-visible',e.isIntersecting);
      if(scene) {
        if(e.isIntersecting) {
          active.add(scene);
          if(scene.needsResize || !scene.track) resize(scene);
        } else active.delete(scene);
      }
      if(e.isIntersecting && host.matches('.section-heading,.hero-copy,.benefit,.plan-card')) host.classList.add('energy-entered');
    }
    sync();
  });
  document.querySelectorAll('.hero,.hero-brandmark,.hero-copy,.final-cta,.plan-card,.section-heading,.benefit,.combos-section').forEach(el=>observer.observe(el));
  document.querySelectorAll('.plan-card').forEach(card=>{
    let queued=0,x=0,y=0;
    function reset() {
      cancelAnimationFrame(queued);queued=0;
      card.classList.remove('energy-pointer');
      card.style.removeProperty('--pitch');card.style.removeProperty('--yaw');
    }
    card.addEventListener('pointermove',e=>{
      if(!allowed()||!pointer.matches||e.pointerType==='touch')return;
      x=e.clientX;y=e.clientY;
      if(queued)return;
      queued=requestAnimationFrame(()=>{
        queued=0;
        if(!allowed()) return;
        const r=card.getBoundingClientRect(), u=(x-r.left)/r.width, v=(y-r.top)/r.height;
        card.style.setProperty('--px',u*100+'%');card.style.setProperty('--py',v*100+'%');
        card.style.setProperty('--yaw',(u-.5)*3+'deg');card.style.setProperty('--pitch',(.5-v)*3+'deg');
        card.classList.add('energy-pointer');
      });
    });
    card.addEventListener('pointerleave',reset);
    card.addEventListener('pointercancel',reset);
  });
  motion.addEventListener('change',sync);
  small.addEventListener('change',()=>scenes.forEach(resize));
  document.addEventListener('visibilitychange',sync);
  sync();
}

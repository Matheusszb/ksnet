const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobile = window.matchMedia('(max-width: 760px)');

document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu() {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute('aria-expanded','false');
  menuButton.setAttribute('aria-label','Abrir menu');
  mobileNav.hidden = true;
}
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  mobileNav.hidden = !open;
});
mobileNav?.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', e => { if(e.key==='Escape') closeMenu(); });
document.addEventListener('click', e => { if (!e.target.closest('.site-header')) closeMenu(); });
window.addEventListener('resize', () => { if (!mobile.matches) closeMenu(); });

document.querySelector('[data-apk-download]')?.addEventListener('click', () => {
  if (typeof window.gtag === 'function') {
    window.gtag('event','apk_download',{app_name:'KS NET ILIMITADA',app_version:'5.1.0',interaction:'click'});
  }
});

if ('IntersectionObserver' in window && !reduced.matches) {
  document.documentElement.classList.add('js-motion');
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if(entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  }, { threshold:.08, rootMargin:'0px 0px 70px 0px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

function rand(min,max){ return min+Math.random()*(max-min); }
function setupCanvas(canvas){
  const ctx=canvas.getContext('2d');
  let width=1,height=1;
  function resize(){
    const box=canvas.getBoundingClientRect();
    const dpr=Math.min(window.devicePixelRatio||1,2);
    width=box.width;height=box.height;
    canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize();
  new ResizeObserver(resize).observe(canvas);
  return {ctx,get width(){return width},get height(){return height}};
}

function bolt(ctx,x1,y1,x2,y2,{gold=false,alpha=.7,depth=0}={}){
  const length=Math.hypot(x2-x1,y2-y1);
  const steps=Math.max(5,Math.ceil(length/15));
  const points=[];
  for(let i=0;i<=steps;i++){
    const t=i/steps;
    const deviation=(i===0||i===steps)?0:rand(-1,1)*Math.min(18,length*.07)*(1-Math.abs(t-.5)*.7);
    const nx=-(y2-y1)/length,ny=(x2-x1)/length;
    points.push([x1+(x2-x1)*t+nx*deviation,y1+(y2-y1)*t+ny*deviation]);
  }
  const trace=()=>{ctx.beginPath();ctx.moveTo(...points[0]);for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);};
  ctx.save();ctx.globalAlpha=alpha;ctx.lineJoin='round';ctx.lineCap='round';
  ctx.shadowColor=gold?'#ffc107':'#0066ff';ctx.shadowBlur=21;ctx.strokeStyle=gold?'#ffb300':'#008cff';ctx.lineWidth=5;trace();ctx.stroke();
  ctx.shadowBlur=10;ctx.strokeStyle=gold?'#ffe57d':'#79dfff';ctx.lineWidth=2;trace();ctx.stroke();
  ctx.shadowBlur=2;ctx.strokeStyle='#ffffff';ctx.lineWidth=.8;trace();ctx.stroke();
  if(depth<1 && length>110){
    for(let i=2;i<points.length-2;i+=Math.max(3,Math.round(steps/4))){
      if(Math.random()<.7){const [bx,by]=points[i];const angle=Math.atan2(y2-y1,x2-x1)+rand(-1.2,1.2);const size=rand(18,60);bolt(ctx,bx,by,bx+Math.cos(angle)*size,by+Math.sin(angle)*size,{gold,alpha:alpha*.55,depth:1});}
    }
  }
  ctx.restore();
}

class EnergyParticles{
  constructor(count){this.items=Array.from({length:count},()=>({x:Math.random(),y:Math.random(),r:rand(.5,1.8),speed:rand(.000008,.000025),phase:rand(0,7)}));}
  draw(ctx,w,h,t){
    ctx.save();
    for(const p of this.items){
      const y=(p.y-t*p.speed+10)%1;
      ctx.globalAlpha=.13+.15*(.5+.5*Math.sin(t*.002+p.phase));
      ctx.fillStyle='#90e8ff';ctx.shadowColor='#00bfff';ctx.shadowBlur=8;
      ctx.beginPath();ctx.arc(p.x*w,y*h,p.r,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
}
class LightningEffect{
  constructor(){this.next=0;this.until=0;this.segments=[];}
  draw(ctx,w,h,t){
    if(t>this.next){
      this.next=t+rand(1900,3600);this.until=t+rand(190,330);
      const fromRight=Math.random()>.45;
      this.segments=[[fromRight?w*1.05:w*.35,rand(h*.18,h*.66),fromRight?w*.59:w*.75,rand(h*.35,h*.72)]];
    }
    if(t<this.until){
      const fade=Math.sin(Math.PI*(1-(this.until-t)/300));
      for(const [x1,y1,x2,y2] of this.segments) bolt(ctx,x1,y1,x2,y2,{alpha:Math.max(.08,fade*.35)});
    }
  }
}
class ElectricBackground{
  constructor(canvas){this.c=setupCanvas(canvas);this.visible=false;this.particles=new EnergyParticles(mobile.matches?12:27);this.lightning=new LightningEffect();}
  draw(t){if(!this.visible)return;const {ctx,width:w,height:h}=this.c;ctx.clearRect(0,0,w,h);this.particles.draw(ctx,w,h,t);this.lightning.draw(ctx,w,h,t);
    if(w>760) bolt(ctx,w*.5,h*.39,w*.95,h*.57,{alpha:.29});
    else bolt(ctx,w*.22,h*.64,w*.89,h*.72,{alpha:.21});
    ctx.save();ctx.globalAlpha=.3;ctx.strokeStyle='#0877d8';ctx.shadowColor='#0066ff';ctx.shadowBlur=14;ctx.lineWidth=1;
    for(let i=0;i<3;i++){ctx.beginPath();for(let x=0;x<w;x+=12){const y=h*(.72+i*.045)+Math.sin(x*.01+t*.0005+i)*17;if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}ctx.restore();
  }
}
class ElectricBorder{
  constructor(element){this.element=element;this.canvas=document.createElement('canvas');element.append(this.canvas);this.c=setupCanvas(this.canvas);this.visible=false;this.gold=element.classList.contains('plan-card--gold')||element.classList.contains('button--gold');}
  draw(t){if(!this.visible)return;const {ctx,width:w,height:h}=this.c;ctx.clearRect(0,0,w,h);const perimeter=2*(w+h);const p=(t*.08)%perimeter;const point=d=>{d=(d+perimeter)%perimeter;if(d<w)return [d,1];if(d<w+h)return [w-1,d-w];if(d<2*w+h)return [w-1-(d-w-h),h-1];return [1,h-1-(d-2*w-h)];};
    const segments=10;ctx.save();ctx.globalAlpha=.6;ctx.shadowColor=this.gold?'#ffc107':'#00bfff';ctx.shadowBlur=10;ctx.strokeStyle=this.gold?'#ffdd75':'#78dfff';ctx.lineWidth=1.2;ctx.beginPath();for(let i=0;i<=segments;i++){const [x,y]=point(p+i*7);if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x+rand(-1.5,1.5),y+rand(-1.5,1.5));}ctx.stroke();ctx.restore();}
}
class LogoEnergyAura{
  constructor(element){this.canvas=document.createElement('canvas');element.prepend(this.canvas);this.c=setupCanvas(this.canvas);this.visible=false;this.next=0;this.until=0;this.a=0;this.b=0;}
  draw(t){if(!this.visible)return;const {ctx,width:w,height:h}=this.c;ctx.clearRect(0,0,w,h);if(t>this.next){this.next=t+rand(2200,3400);this.until=t+320;this.a=rand(0,Math.PI*2);this.b=this.a+rand(.5,1.2);}if(t>this.until)return;const cx=w/2,cy=h/2,r=Math.min(w,h)*.43;bolt(ctx,cx+Math.cos(this.a)*r,cy+Math.sin(this.a)*r,cx+Math.cos(this.b)*r,cy+Math.sin(this.b)*r,{alpha:.25});}
}
class ElectricButton{
  constructor(element){element.addEventListener('pointerenter',e=>this.spark(element,e));element.addEventListener('pointermove',e=>{if(Math.random()<.08)this.spark(element,e)});}
  spark(element,e){if(reduced.matches)return;const box=element.getBoundingClientRect(),s=document.createElement('i');s.className='spark';s.style.left=`${e.clientX-box.left}px`;s.style.top=`${e.clientY-box.top}px`;s.style.setProperty('--dx',`${rand(-30,30)}px`);s.style.setProperty('--dy',`${rand(-30,30)}px`);element.append(s);setTimeout(()=>s.remove(),600);}
}

if(!reduced.matches && 'IntersectionObserver' in window){
  const effects=[...[...document.querySelectorAll('.electric-canvas')].map(c=>new ElectricBackground(c)),...[...document.querySelectorAll('.electric-border, .electric-button')].map(e=>new ElectricBorder(e)),...[...document.querySelectorAll('.logo-aura')].map(e=>new LogoEnergyAura(e))];
  document.querySelectorAll('.electric-button').forEach(e=>new ElectricButton(e));
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){const effect=effects.find(x=>x.c?.ctx?.canvas===entry.target || x.canvas===entry.target);if(effect)effect.visible=entry.isIntersecting;}},{rootMargin:'100px'});
  effects.forEach(effect=>observer.observe(effect.canvas||effect.c.ctx.canvas));
  let last=0;
  function frame(t){requestAnimationFrame(frame);if(document.hidden||t-last<33)return;last=t;for(const effect of effects)effect.draw(t);}
  requestAnimationFrame(frame);
}

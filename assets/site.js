
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
const progress=()=>{const max=document.documentElement.scrollHeight-innerHeight;root.style.setProperty('--progress',max?scrollY/max:0);document.querySelector('.nav')?.classList.toggle('scrolled',scrollY>18)};
addEventListener('scroll',progress,{passive:true});progress();

addEventListener('mousemove',e=>{root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px')});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -4% 0px'});
document.querySelectorAll('.reveal').forEach(x=>io.observe(x));

if(fine&&!reduce){
  const dot=document.querySelector('.cursor'),ring=document.querySelector('.cursor-ring');
  let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px'});
  (function loop(){rx+=(mx-rx)*.13;ry+=(my-ry)*.13;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop)})();
  document.querySelectorAll('a,button,.project-card').forEach(el=>{el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'))});
}

document.querySelectorAll('a[data-transition]').forEach(a=>a.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
  e.preventDefault();const href=a.href;const wipe=document.querySelector('.page-wipe');wipe.classList.add('go');setTimeout(()=>location.href=href,430);
}));

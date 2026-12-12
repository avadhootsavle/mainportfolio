// The browser keeps native scrolling. This controller maps its position to a
// continuous 0…1 camera timeline; it never captures the wheel or touch scroll.
export const storyState={progress:0,mode:'story',chapter:0};
const listeners=new Set();
export function onStoryChange(fn){listeners.add(fn);fn(storyState);return ()=>listeners.delete(fn);}
const root=document.querySelector('#story-scroll'),sticky=root.querySelector('.story-sticky');
const chapters=[...root.querySelectorAll('.story-chapter')],buttons=[...root.querySelectorAll('[data-story-jump]')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let queued=false,lastChapter=-1;
function emit(){for(const listener of listeners)listener(storyState);}
function update(){queued=false;const rect=root.getBoundingClientRect();const distance=root.offsetHeight-sticky.offsetHeight;const p=Math.max(0,Math.min(1,-rect.top/Math.max(1,distance)));storyState.progress=p;const section=Math.min(4,Math.floor(p*5));const local=Math.min(1,p*5-section);storyState.chapter=section;
 for(let i=0;i<chapters.length;i++){const active=i===section;const fadeIn=section===0?1:Math.min(1,local/.12);const fadeOut=section===4?1:Math.min(1,(1-local)/.16);chapters[i].style.opacity=active?(reduce.matches?1:Math.min(fadeIn,fadeOut)):0;chapters[i].style.transform=`translateY(${active&&!reduce.matches?(1-fadeIn)*18:0}px)`;if(section!==lastChapter){chapters[i].setAttribute('aria-hidden',String(!active));chapters[i].inert=!active;}}
 buttons.forEach((button,i)=>{if(i===section)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');button.style.setProperty('--chapter-progress',`${Math.max(0,Math.min(1,p*5-i))*100}%`);});
 document.querySelector('#story-position').textContent=`0${section+1} / 05`;
 root.dataset.chapter=String(section);root.style.setProperty('--story-progress',String(p));lastChapter=section;emit();}
function queue(){if(!queued){queued=true;requestAnimationFrame(update);}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);new ResizeObserver(queue).observe(root);
const modeButton=document.querySelector('#story-mode');
function setMode(mode){storyState.mode=mode;root.dataset.mode=mode;modeButton.textContent=mode==='story'?'Explore freely':'Resume story';modeButton.setAttribute('aria-pressed',String(mode==='explore'));emit();}
modeButton.addEventListener('click',()=>setMode(storyState.mode==='story'?'explore':'story'));
buttons.forEach(button=>button.addEventListener('click',()=>{setMode('story');const chapter=Number(button.dataset.storyJump);const top=scrollY+root.getBoundingClientRect().top;const distance=root.offsetHeight-sticky.offsetHeight;scrollTo({top:top+distance*((chapter+.22)/5),behavior:reduce.matches?'instant':'smooth'});}));
root.dataset.mode='story';update();

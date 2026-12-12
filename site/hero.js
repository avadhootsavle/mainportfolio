import * as THREE from 'three';
const canvas=document.querySelector('#cosmos-canvas'),hero=document.querySelector('.hero');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let renderer,scene,camera,material,frame=0,visible=true,warpStart=-10000,time=0;
const uniforms={uTime:{value:0},uSize:{value:new THREE.Vector2(1440,900)},uPointer:{value:new THREE.Vector2()},uGravity:{value:.45},uWarp:{value:0}};
try{
 renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));
 scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
 material=new THREE.ShaderMaterial({uniforms,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,1.);}`,fragmentShader:`
 precision highp float;varying vec2 vUv;uniform vec2 uSize;uniform vec2 uPointer;uniform float uTime,uGravity,uWarp;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+5.3;a*=.5;}return s;}
 void main(){
 vec2 uv=vUv;float aspect=uSize.x/uSize.y;bool mobile=aspect<.9;
 vec2 center=mobile?vec2(.62,.73):vec2(.73,.57);center+=uPointer*.012;
 vec2 p=(uv-center)*vec2(aspect,1.);float radius=mobile?.14:.205;radius*=.87+uGravity*.3;
 float r=length(p);float angle=atan(p.y,p.x);float t=uTime*.035;
 vec3 col=vec3(.013,.022,.034);
 float nebula=fbm(uv*4.+vec2(t*.1,0.));col+=vec3(.022,.032,.046)*nebula;
 // Star coordinates bend radially around the dark event horizon.
 vec2 lens=p*(1.+(radius*radius*.1)/(r*r+.012));vec2 starUV=lens+center;
 for(int i=0;i<3;i++){float fi=float(i);float scale=110.+fi*87.;vec2 q=starUV*scale;vec2 cell=floor(q);vec2 f=fract(q)-.5;float h=hash(cell+fi*54.);float star=(1.-smoothstep(0.,.06,length(f))) * step(.976,h);col+=star*(.25+fi*.25)*vec3(.75,.85,1.);}
 float ringR=radius*1.055;float band=abs(r-ringR);float halo=exp(-band*17.)*.095;
 col+=vec3(1.,.55,.23)*halo;
 float innerRing=exp(-band*240.);float corona=exp(-band*58.);
 float texture=fbm(vec2(angle*7.+t*4.,r*120.-t*3.));
 float upper=smoothstep(-.1,.2,p.y);float glow=(innerRing*1.4+corona*.48)*(0.5+.8*texture)*(0.5+.5*upper);
 col+=vec3(1.,.73,.43)*glow;
 // An inclined accretion disk, with the near half crossing the silhouette.
 vec2 d=p;d.y+=p.x*.045;float diskR=length(vec2(d.x,d.y*7.7));
 float diskMask=smoothstep(radius*.8,radius*1.3,diskR)*(1.-smoothstep(radius*2.,radius*3.7,diskR));
 float filaments=fbm(vec2(diskR*75.-t*4.,atan(d.y*7.7,d.x)*12.+t));
 float disk=exp(-abs(d.y)*100.)*diskMask*(.4+1.4*filaments);
 float wideDisk=exp(-abs(d.y)*39.)*diskMask*.17;
 float horizon=1.-smoothstep(radius*.97,radius*1.01,r);
 col=mix(col,vec3(.001,.002,.004),horizon);
 float front=1.-smoothstep(-.012,.009,d.y);
 float visibleDisk=max(front,1.-horizon);
 col+=vec3(1.,.65,.32)*(disk*1.6+wideDisk)*visibleDisk;
 col+=vec3(1.,.88,.68)*exp(-abs(d.y)*490.)*diskMask*.8*visibleDisk;
 // Distant photons curl above and below the black sphere.
 float arc=exp(-abs(length(vec2(p.x,p.y*.83))-radius*1.1)*160.);
 col+=vec3(1.,.62,.27)*arc*(.4+.5*texture)*(1.-horizon);
 float bloom=exp(-pow(d.y*7.,2.)-pow(d.x*1.4,2.))*.06;col+=vec3(1.,.48,.15)*bloom*(1.-horizon);
 if(uWarp>.0){float streak=pow(max(0.,sin(angle*147.+hash(vec2(floor(angle*94.),0.))*6.)),70.);float travel=pow(fract(r*2.5-uTime*1.2),8.);col+=vec3(.5,.8,1.)*streak*travel*uWarp*3.;col+=vec3(.1,.18,.26)*uWarp;}
 float vignette=1.-.35*length((uv-.5)*vec2(1.,.7));col*=vignette;col=vec3(1.)-exp(-col*1.3);gl_FragColor=vec4(col,1.);
 }`});scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),material));
 function resize(){renderer.setSize(hero.clientWidth,hero.clientHeight,false);uniforms.uSize.value.set(hero.clientWidth,hero.clientHeight);request();}new ResizeObserver(resize).observe(hero);resize();
 function draw(now){frame=0;time=now*.001;uniforms.uTime.value=reduced.matches?0:time;const elapsed=(now-warpStart)/2000;uniforms.uWarp.value=elapsed>=0&&elapsed<1?Math.sin(elapsed*Math.PI):0;renderer.render(scene,camera);if(visible&&!document.hidden&&(!reduced.matches||uniforms.uWarp.value>0))request();}
 function request(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);}
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)request();}).observe(hero);document.addEventListener('visibilitychange',request);
 hero.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=hero.getBoundingClientRect();uniforms.uPointer.value.set((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);request();});
 const gravity=document.querySelector('#gravity');gravity.addEventListener('input',()=>{uniforms.uGravity.value=Number(gravity.value)/100;document.querySelector('output[for="gravity"]').value=`${gravity.value}%`;request();});
 const warp=document.querySelector('#hero-warp');warp.onclick=()=>{if(reduced.matches){warp.textContent='Warp ready · reduced motion';setTimeout(()=>warp.textContent='Engage warp',1800);return;}warpStart=performance.now();request();};
}catch(error){console.error('Hero rendering unavailable',error);canvas.style.background='radial-gradient(ellipse at 75% 45%,#5b341a33,#05070b 60%)';document.querySelector('.lensing-control').hidden=true;document.querySelector('#hero-warp').hidden=true;}
// Audio only starts after an explicit user click; muted whenever the page is hidden.
let audioContext,gain,audioEnabled=false;const audioButton=document.querySelector('#audio-toggle');
audioButton.onclick=async()=>{try{if(!audioContext){audioContext=new AudioContext();gain=audioContext.createGain();gain.gain.value=0;gain.connect(audioContext.destination);for(const hz of [55,82.4,110.3]){const osc=audioContext.createOscillator();osc.type='sine';osc.frequency.value=hz;const voice=audioContext.createGain();voice.gain.value=.2;osc.connect(voice).connect(gain);osc.start();}}await audioContext.resume();audioEnabled=!audioEnabled;gain.gain.setTargetAtTime(audioEnabled?.045:0,audioContext.currentTime,.8);audioButton.textContent=`Audio: ${audioEnabled?'on':'off'}`;audioButton.setAttribute('aria-pressed',String(audioEnabled));audioButton.setAttribute('aria-label',audioEnabled?'Disable ambient audio':'Enable ambient audio');}catch{audioButton.textContent='Audio unavailable';audioButton.disabled=true;}};
document.addEventListener('visibilitychange',()=>{if(gain)gain.gain.setTargetAtTime(document.hidden?0:audioEnabled?.045:0,audioContext.currentTime,.2);});
function progress(){const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--progress',`${max>0?scrollY/max*100:0}%`);}addEventListener('scroll',progress,{passive:true});progress();

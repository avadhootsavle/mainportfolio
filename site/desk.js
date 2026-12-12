import { storyState, onStoryChange } from './story.js';
import { createSpaceEnvironment } from './space-effects.js';
import { wins, placeLabel } from './wins.js';
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
const stage=document.querySelector('#desk-stage'),status=document.querySelector('#scene-status'),hint=document.querySelector('#object-hint');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function showWin(id){
 const win=wins.find(w=>w.id===id);if(!win)return;
 const d=document.querySelector('#detail');document.querySelector('#detail-tag').textContent=`${placeLabel(win.place).toUpperCase()} PLACE / HACKATHON`;
 document.querySelector('#detail-title').textContent=win.title;
 const copy=document.querySelector('#detail-copy');copy.replaceChildren();
 const add=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;copy.append(node);};
 add('p',`${placeLabel(win.place)} place · ${win.college}${win.date?` · ${win.date}`:''}`);
 add('p',`${win.project}: ${win.summary}`);add('p',win.takeaway);
 if(win.teammate){const p=document.createElement('p');p.append('Built with ');const a=document.createElement('a');a.href=win.teammateUrl;a.target='_blank';a.rel='noopener';a.textContent=win.teammate;p.append(a);copy.append(p);}
 if(win.teammates?.length){const p=document.createElement('p');p.append('Team: ');win.teammates.forEach((person,i)=>{if(i)p.append(', ');if(person.url){const a=document.createElement('a');a.href=person.url;a.target='_blank';a.rel='noopener';a.textContent=person.name;p.append(a);}else p.append(person.name);});copy.append(p);}
 const a=document.querySelector('#detail-link');a.href='#wins';a.removeAttribute('target');a.textContent='See all our wins';d.setAttribute('aria-labelledby','detail-title');d.showModal();
}
let activate=key=>key.startsWith('win:')?showWin(key.slice(4)):key==='code'?openComputer():window.openDeskDetail(key);
const trophyButton=document.querySelector('[data-desk-action="wins"]');
for(const win of wins){const b=document.createElement('button');b.dataset.deskAction=`win:${win.id}`;b.textContent=`${placeLabel(win.place)} · ${win.title}`;trophyButton.before(b);}trophyButton.remove();
const stamp=document.querySelector('.stamp');stamp.firstChild.textContent=`${wins.length}×`;
const score=document.querySelector('.score');score.replaceChildren();score.append(document.createTextNode(String(wins.length).padStart(2,'0').slice(0,-1)));const digit=document.createElement('span');digit.textContent=String(wins.length).slice(-1);score.append(digit);const star=document.createElement('b');star.textContent='✳';score.append(star);
const winList=document.createElement('div');winList.className='win-collection';
for(const win of wins){const b=document.createElement('button');b.className=`win-ticket place-${win.place}`;b.dataset.deskAction=`win:${win.id}`;const rank=document.createElement('strong');rank.textContent=placeLabel(win.place);const text=document.createElement('span');text.textContent=win.title;const college=document.createElement('small');college.textContent=win.college;b.append(rank,text,college);const project=document.createElement('small');project.textContent=win.project;b.append(project);winList.append(b);}document.querySelector('.wins-grid').after(winList);
const storyWinHeading=document.querySelector('[data-story-win-heading]');if(storyWinHeading)storyWinHeading.textContent=`${wins.length} wins. Still going.`;
const storyWinSummary=document.querySelector('[data-story-win-summary]');if(storyWinSummary)storyWinSummary.textContent='From a six-hour blood-donor platform, to debugging under pressure, protecting people from phishing, and making government schemes easier to access. Four different problems; one reason to build: people.';
const storyMedals=document.querySelector('.story-medals');if(storyMedals){storyMedals.replaceChildren();wins.forEach(win=>{const row=document.createElement('span'),rank=document.createElement('b');rank.textContent=placeLabel(win.place);row.append(rank,document.createTextNode(win.project));storyMedals.append(row);});}
const baseReply=window.deskReply;window.deskReply=cmd=>cmd==='wins'?`${wins.length} hackathon wins: ${wins.map(w=>`${w.title} — ${placeLabel(w.place)} place${w.college?' at '+w.college:''}`).join('; ')}.`:baseReply(cmd);

const pc=document.createElement('dialog');pc.className='computer-dialog';pc.setAttribute('aria-labelledby','pc-title');pc.innerHTML=`<button class="close" aria-label="Close computer">×</button><span class="tiny">AVADHOOT'S DESKTOP / TERMINAL</span><h2 id="pc-title">Hello from inside the computer.</h2><div class="screen-output" role="log" aria-live="polite">Welcome, visitor. Type help to explore.\nYour commands also appear on the 3D monitor.</div><form><label for="pc-command">visitor %</label><input id="pc-command" autocomplete="off" spellcheck="false" aria-label="Computer terminal command" placeholder="try: whoami"><button>Run</button></form><div class="quick-commands"><button data-pc="whoami">whoami</button><button data-pc="skills">skills</button><button data-pc="wins">wins</button><button data-pc="help">help</button></div>`;document.body.append(pc);
let screenLines=['AVADHOOT / DESKTOP','', '> hello, world.','Full-stack developer.','Curious about everything.','','CLICK TO OPEN TERMINAL'],drawScreen=()=>{};
function openComputer(){if(!pc.open)pc.showModal();pc.querySelector('input').focus();}
function command(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;const out=pc.querySelector('.screen-output');if(cmd==='clear'){out.textContent='';screenLines=['AVADHOOT / DESKTOP',''];}else{const reply=window.deskReply(cmd);out.textContent+=`\n\nvisitor % ${raw.trim()}\n${reply}`;if(out.textContent.length>7000)out.textContent=out.textContent.slice(-6000);screenLines=['AVADHOOT / DESKTOP','',`> ${cmd}`,...(reply.match(/.{1,36}(?:\s|$)|.{1,36}/g)||[])].slice(0,10);}drawScreen();out.scrollTop=out.scrollHeight;}
pc.querySelector('.close').onclick=()=>pc.close();pc.querySelector('form').onsubmit=e=>{e.preventDefault();command(pc.querySelector('input').value);pc.querySelector('input').value='';};pc.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>command(b.dataset.pc));pc.addEventListener('click',e=>{if(e.target===pc){const r=pc.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pc.close();}});
document.querySelectorAll('[data-desk-action]').forEach(b=>b.onclick=()=>activate(b.dataset.deskAction));
try{init();}catch(error){console.error('Desk initialization failed:',error);stage.replaceChildren();const box=document.createElement('div');box.className='scene-fallback';box.innerHTML='<h3>The 3D view could not start.</h3><p>This browser may not support WebGL. You can still open the computer, trophy and notebook using the buttons below.</p><button>Retry 3D view</button>';box.querySelector('button').onclick=()=>location.reload();stage.append(box);status.textContent='3D unavailable — object details are still accessible';document.querySelectorAll('.desk-toolbar button,[data-desk-action="lamp"],[data-desk-action="coffee"]').forEach(b=>b.disabled=true);}
function init(){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.25:1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;stage.replaceChildren(renderer.domElement);renderer.domElement.setAttribute('aria-label','3D desktop with computer, trophy, notebook, lamp and coffee');
 const scene=new THREE.Scene();scene.background=new THREE.Color('#03070c');const space=createSpaceEnvironment(scene);const camera=new THREE.PerspectiveCamera(38,1,.1,300);const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,1.2,0);controls.enableDamping=true;controls.dampingFactor=.09;controls.enablePan=false;controls.minDistance=2.5;controls.maxDistance=90;controls.minPolarAngle=.18;controls.maxPolarAngle=Math.PI/2-.06;controls.autoRotateSpeed=.7;controls.zoomSpeed=.7;controls.rotateSpeed=.7;
 const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=pmrem.fromScene(room,.04).texture;scene.environmentIntensity=.62;room.dispose();pmrem.dispose();
 scene.add(new THREE.HemisphereLight(0x9fcfff,0x090d17,1.45));const sun=new THREE.DirectionalLight(0xffddaf,3.4);sun.position.set(-4,9,5);sun.castShadow=true;sun.shadow.mapSize.set(innerWidth<700?1024:2048,innerWidth<700?1024:2048);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.5,far:25});sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;sun.shadow.radius=4;scene.add(sun);
 const mats={cream:mat('#485665',.33,.55),orange:mat('#ef9f47',.3,.4),blue:mat('#2b5e7b',.3,.55),dark:mat('#080f18'),white:mat('#a9b7be',.45,.2),green:mat('#4c8068'),silver:mat('#cbd6e2',.2,.95),paper:mat('#b8c6c9'),gold:mat('#dca947',.2,.85)};
 const amber=new THREE.MeshStandardMaterial({color:'#f1a84b',emissive:'#ff9c2a',emissiveIntensity:2,roughness:.35});
 const cyan=new THREE.MeshStandardMaterial({color:'#70d8ff',emissive:'#22b9ff',emissiveIntensity:1.7,roughness:.35});
 const fill=new THREE.DirectionalLight('#6fbaf2',2.2);fill.position.set(5,4,-5);scene.add(fill);

 function mat(color,roughness=.58,metalness=0){return new THREE.MeshStandardMaterial({color,roughness,metalness});}
 function mesh(geometry,material,parent,x=0,y=0,z=0){const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
 function box(w,h,d,m,p,x=0,y=0,z=0,r=.08){return mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/3,h/3,d/3)),m,p,x,y,z);}
 function cyl(top,bottom,h,m,p,x=0,y=0,z=0){return mesh(new THREE.CylinderGeometry(top,bottom,h,40),m,p,x,y,z);}
 function sphere(r,m,p,x=0,y=0,z=0){return mesh(new THREE.SphereGeometry(r,24,16),m,p,x,y,z);}
 function group(key,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);g.userData.action=key;scene.add(g);return g;}
 function rod(a,b,r,m,parent){const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),v=bv.clone().sub(av);const o=cyl(r,r,v.length(),m,parent);o.position.copy(av.add(bv).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o;}
 function textTexture(text,bg='#eee6d3',fg='#202b32',w=512,h=128){const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);ctx.fillStyle=fg;ctx.font='bold 46px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,w/2,h/2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
 const rows=Math.max(1,Math.ceil(wins.length/3)), extra=(rows-1)*1.5;
 const wood=mat('#1b2936',.26,.65),edge=amber,teal=mat('#0c1823',.6,.2),metal=mat('#263943',.25,.75);
 const table=group(null);box(10.3,.32,5.2+extra,wood,table,-.3,.04,-extra/2,.15);box(10.38,.07,5.28+extra,edge,table,-.3,-.09,-extra/2,.035);box(9.8,.22,4.8+extra,metal,table,-.3,-.24,-extra/2,.08);
 // A layered walnut desk, metal legs, brass feet, and stitched desk mat.
 for(const x of [-4.55,3.95])for(const z of [-1.9-extra,1.9]){box(.24,1.35,.24,metal,table,x,-.91,z,.055);box(.28,.12,.28,mats.gold,table,x,-1.57,z,.035);}
 box(4.7,.035,3.45,mats.orange,table,.3,.219,.12,.12);box(4.57,.025,3.32,teal,table,.3,.244,.12,.1);
 for(let i=0;i<22;i++)box(.055,.008,.014,mats.paper,table,-1.85+i*.2,.261,1.7,.002);
 const deskBrand=mesh(new THREE.PlaneGeometry(2.9,.13),new THREE.MeshStandardMaterial({map:textTexture('AV / DEEP SPACE WORKSTATION','#1b2936','#c2e6fa',1024,128),roughness:.6}),table,-.3,.03,2.608);
 const floor=mesh(new THREE.CylinderGeometry(9.1,9.4,.22,96),mat('#101b27',.3,.65),scene,-.3,-1.8,-.5);floor.castShadow=false;
 const platformRim=mesh(new THREE.TorusGeometry(9.15,.025,8,128),cyan,scene,-.3,-1.68,-.5);platformRim.rotation.x=Math.PI/2;
 for(let i=0;i<8;i++){const a=i*Math.PI/4;rod([Math.cos(a)*5.7,-1.68,Math.sin(a)*5.7-.5],[Math.cos(a)*9,-1.68,Math.sin(a)*9-.5],.016,cyan,scene);}
 // Minimal observation-deck architecture frames the horizon without hiding it.
 for(const x of [-8.3,8.3]){box(.12,8.4,.18,metal,scene,x,2.4,-5.4);box(.025,7.8,.025,cyan,scene,x-.08,2.6,-5.27);}
 box(16.8,.12,.18,metal,scene,0,6.6,-5.4);
 for(const x of [-4.8,-4.35,-3.9,3.3,3.75,4.2])box(.24,.035,.015,cyan,table,x,.01,2.62,.004);
 box(.035,.05,4.5,cyan,table,4.82,.22,-.1,.01);

 const glow=new THREE.PointLight('#ffb16b',8,12);glow.position.set(-.3,-.5,0);scene.add(glow);

 const computer=group('code',0,.23,-.4);box(2.25,.5,1.5,mats.cream,computer,0,.25,0);box(1,.06,.03,mats.dark,computer,-.3,.27,.76,.01);cyl(.1,.1,.04,mats.orange,computer,.86,.25,.76).rotation.x=Math.PI/2;
 box(.5,.42,.55,mats.cream,computer,0,.66,-.1);box(2.35,1.85,1.3,mats.cream,computer,0,1.64,-.03,.21);box(2.02,1.5,.1,mats.dark,computer,0,1.65,.64,.12);
 const screenCanvas=document.createElement('canvas');screenCanvas.width=1024;screenCanvas.height=768;const ctx=screenCanvas.getContext('2d');const screenTexture=new THREE.CanvasTexture(screenCanvas);screenTexture.colorSpace=THREE.SRGBColorSpace;const screen=mesh(new THREE.PlaneGeometry(1.84,1.31),new THREE.MeshBasicMaterial({map:screenTexture}),computer,0,1.65,.702);screen.castShadow=false;
 drawScreen=()=>{ctx.fillStyle='#172a35';ctx.fillRect(0,0,1024,768);ctx.fillStyle='#ff9a65';ctx.font='bold 38px monospace';screenLines.forEach((line,i)=>{ctx.fillStyle=i<1?'#ff9a65':'#d8efda';ctx.fillText(line,40,75+i*58);});ctx.fillStyle='#ff9a65';ctx.fillRect(42,691,21,32);ctx.fillStyle='#ffffff05';for(let y=0;y<768;y+=5)ctx.fillRect(0,y,1024,1);screenTexture.needsUpdate=true;};drawScreen();
 for(let i=0;i<7;i++)box(.025,.56,.035,mats.dark,computer,-1.175,1.7,-.35+i*.12,.006);
 const keyboard=group('code',0,.29,1.18);keyboard.rotation.x=.08;box(2.65,.19,.95,mats.orange,keyboard);for(let row=0;row<4;row++)for(let col=0;col<11;col++){if(row===3&&col>2&&col<8)continue;box(.175,.09,.16,(col===10||col===0&&row===0)?mats.blue:mats.white,keyboard,-1.12+col*.223,.14,-.32+row*.21,.025);}box(.98,.09,.16,mats.white,keyboard,0,.14,.31,.025);
 const mouse=group('code',1.9,.35,1.18);const mouseBody=sphere(.32,mats.blue,mouse);mouseBody.scale.set(.78,.55,1.25);box(.02,.02,.23,mats.dark,mouse,0,.175,-.13,.006);
 const trophies=new Map();
 for(let row=0;row<rows;row++){
  box(3.4,.16,1.35,metal,table,-3.3,.3,-.65-row*1.5,.06);
  box(3.24,.035,1.2,mats.gold,table,-3.3,.397,-.65-row*1.5,.025);
 }
 wins.forEach((win,index)=>{
  const row=Math.floor(index/3),col=index%3,first=win.place===1;
  const trophy=group(`win:${win.id}`,-4.36+col*1.06,.42,-.65-row*1.5);
  const finish=first?mats.gold:mats.silver;const lift=first?.18:0;
  box(.85,.28+lift,.83,metal,trophy,0,(.28+lift)/2,0,.055);
  box(.87,.035,.85,finish,trophy,0,.28+lift,0,.015);
  const cup=new THREE.Group();cup.position.y=.3+lift;cup.scale.setScalar(first?.76:.65);trophy.add(cup);
  cyl(.3,.35,.12,finish,cup,0,.08,0);cyl(.09,.16,.32,finish,cup,0,.29,0);
  const points=[[.08,0],[.22,.08],[.38,.3],[.45,.58],[.44,.65],[.39,.65],[.36,.32],[.19,.12],[.07,.07]].map(p=>new THREE.Vector2(...p));
  mesh(new THREE.LatheGeometry(points,48),finish,cup,0,.45,0);
  for(const side of [-1,1]){const handle=mesh(new THREE.TorusGeometry(.25,.05,12,32),finish,cup,side*.43,.82,0);handle.scale.x=.65;}
  const medal=cyl(.13,.13,.022,mats.orange,cup,0,.74,.43);medal.rotation.x=Math.PI/2;
  mesh(new THREE.PlaneGeometry(.14,.14),new THREE.MeshBasicMaterial({map:textTexture(String(win.place),'#fa7948','#172a32',128,128)}),cup,0,.74,.446);
  mesh(new THREE.PlaneGeometry(.71,.18),new THREE.MeshStandardMaterial({map:textTexture(`${placeLabel(win.place).toUpperCase()} PLACE`,first?'#d8b56d':'#c1cbd3','#182b32'),roughness:.35}),trophy,0,.14+lift/2,.421);
  const titleTexture=textTexture(win.college||win.title,'#24404a','#f4ead5',1024,128);
  const label=mesh(new THREE.PlaneGeometry(.85,.13),new THREE.MeshBasicMaterial({map:titleTexture}),trophy,0,-.03,.67);label.rotation.x=-.28;
  trophies.set(win.id,{object:trophy,turn:0});
 });
 const notebook=group('security',-3.55,.29,1.26);notebook.rotation.y=.22;box(1.18,.14,1.48,mats.paper,notebook);box(1.24,.06,1.55,mats.blue,notebook,0,-.09,0);const hinge=new THREE.Group();hinge.position.set(-.62,.1,0);notebook.add(hinge);box(1.24,.06,1.55,mats.blue,hinge,.62,0,0);const noteLabel=mesh(new THREE.PlaneGeometry(.8,.64),new THREE.MeshBasicMaterial({map:textTexture('SECURITY','#315ea9','#ffffff',512,256)}),hinge,.62,.035,0);noteLabel.rotation.x=-Math.PI/2;
 for(let i=0;i<5;i++)box(.74,.004,.012,mats.blue,notebook,.05,.075,-.4+i*.18,.001);
 const lamp=group('lamp',3.6,.23,-.75);cyl(.48,.55,.16,mats.orange,lamp,0,.08,0);rod([0,.15,0],[.42,1.18,0],.085,mats.orange,lamp);rod([.42,1.18,0],[-.22,2.03,0],.085,mats.orange,lamp);for(const [x,y] of [[0,.18],[.42,1.18],[-.22,2.03]])sphere(.14,mats.cream,lamp,x,y,0);
 const shade=new THREE.Group();shade.position.set(-.4,1.98,.13);shade.rotation.z=-.45;lamp.add(shade);cyl(.15,.43,.5,mats.orange,shade);const bulbmat=new THREE.MeshStandardMaterial({color:'#fff3c9',emissive:'#ffd794',emissiveIntensity:2});const bulb=cyl(.37,.37,.025,bulbmat,shade,0,-.255,0);const light=new THREE.PointLight(0xffd69a,12,5,2);light.position.set(-.4,1.7,.3);lamp.add(light);
 const mug=group('coffee',-2.1,.25,1.25);const cupPoints=[[0,0],[.27,0],[.29,.43],[.26,.46],[.23,.43],[.22,.09],[0,.09]].map(p=>new THREE.Vector2(...p));mesh(new THREE.LatheGeometry(cupPoints,32),mats.white,mug);cyl(.23,.23,.015,mat('#5b3423'),mug,0,.36,0);mesh(new THREE.TorusGeometry(.18,.055,12,28),mats.white,mug,.29,.24,0).scale.x=.8;cyl(.39,.4,.035,mats.cream,mug,0,-.005,0);
 const steam=[];for(let i=0;i<3;i++){const s=sphere(.035,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false}),mug,-.1+i*.09,.55+i*.12,0);s.scale.set(1,2.5,1);steam.push(s);}
 const plant=group(null,1.65,.23,-.65);cyl(.29,.23,.46,mats.cream,plant,0,.23,0);cyl(.25,.25,.02,mat('#463629'),plant,0,.46,0);for(let i=0;i<9;i++){const a=i*2.4,leaf=sphere(.18,mats.green,plant,Math.sin(a)*.2,.65+(i%3)*.09,Math.cos(a)*.2);leaf.scale.set(.55,1.75,.75);leaf.rotation.z=Math.sin(a)*.6;leaf.rotation.x=Math.cos(a)*.6;}
 const disk=group(null,-4.7,.27,1.55);disk.rotation.y=-.24;box(.55,.07,.55,mats.orange,disk);box(.3,.01,.2,mats.silver,disk,0,.04,-.14,.015);
 let storyProgress=storyState.progress,storyMode=storyState.mode,lastStoryChapter=-1;
 let lampOn=true,steaming=true,noteOpen=false,hovered=null,auto=false,frame=0,visible=true,lastTime=0,coolMode=false,cameraFlight=null,warpStart=0;
 const labels={code:'Computer · open terminal',wins:'Trophy · three hackathon wins',security:'Notebook · open cybersecurity notes',lamp:'Lamp · toggle light',coffee:'Coffee · toggle steam'};
 for(const win of wins)labels[`win:${win.id}`]=`${placeLabel(win.place)} place · ${win.title}`;
 function setStatus(text){status.textContent=text;}
 activate=key=>{controls.autoRotate=false;auto=false;syncAuto();if(key==='code'){openComputer();setStatus('Computer terminal opened');}if(key.startsWith('win:')){const id=key.slice(4),entry=trophies.get(id);if(entry)entry.turn+=Math.PI*2;showWin(id);const win=wins.find(w=>w.id===id);setStatus(`${win.title}: ${placeLabel(win.place)} place`);}if(key==='security'){noteOpen=!noteOpen;window.openDeskDetail('security');setStatus(noteOpen?'Cybersecurity notebook opened':'Cybersecurity notebook closed');}if(key==='lamp'){lampOn=!lampOn;light.intensity=lampOn?12:0;bulbmat.emissiveIntensity=lampOn?2:0;const b=document.querySelector('[data-desk-action="lamp"]');b.textContent=`Lamp: ${lampOn?'on':'off'}`;b.setAttribute('aria-pressed',String(lampOn));setStatus(lampOn?'Desk lamp switched on':'Desk lamp switched off');}if(key==='coffee'){steaming=!steaming;const b=document.querySelector('[data-desk-action="coffee"]');b.textContent=`Coffee: ${steaming?'steaming':'still'}`;b.setAttribute('aria-pressed',String(steaming));setStatus(steaming?'Coffee steam on':'Coffee steam off');}requestRender();};
 const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();function pick(e){const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);raycaster.setFromCamera(pointer,camera);const first=raycaster.intersectObjects(scene.children,true)[0];if(!first)return null;let o=first.object;while(o){if(o.userData.action)return o.userData.action;o=o.parent;}return null;}
 let down=null;const pointers=new Set();let multi=false;renderer.domElement.addEventListener('pointerdown',e=>{pointers.add(e.pointerId);if(pointers.size>1)multi=true;else multi=false;down={x:e.clientX,y:e.clientY,time:performance.now()};});renderer.domElement.addEventListener('pointerup',e=>{pointers.delete(e.pointerId);if(down&&!multi&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<6&&performance.now()-down.time<700){const key=pick(e);if(key)activate(key);}down=null;});renderer.domElement.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);down=null;});renderer.domElement.addEventListener('pointermove',e=>{if(pointers.size)return;hovered=pick(e);hint.textContent=hovered?labels[hovered]:'';hint.classList.toggle('visible',!!hovered);renderer.domElement.style.cursor=hovered?'pointer':'grab';});renderer.domElement.addEventListener('pointerleave',()=>{hint.classList.remove('visible');});
 function orbit(delta){cameraFlight=null;controls.enabled=true;const v=camera.position.clone().sub(controls.target),s=new THREE.Spherical().setFromVector3(v);s.theta+=delta;camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(s));controls.update();requestRender();}
 function zoom(factor){cameraFlight=null;controls.enabled=true;const v=camera.position.clone().sub(controls.target);v.setLength(THREE.MathUtils.clamp(v.length()*factor,controls.minDistance,controls.maxDistance));camera.position.copy(controls.target).add(v);controls.update();requestRender();}
 function deskPosition(){const target=new THREE.Vector3(-.4,.9,-extra/2);const distance=Math.max(13+extra,10.8/(2*Math.tan(THREE.MathUtils.degToRad(19))*camera.aspect)*1.08);return {target,position:target.clone().add(new THREE.Vector3(2.2,4.7,11).normalize().multiplyScalar(distance))};}
 function home(){setPreset('view-desk');cameraFlight=null;controls.enabled=true;const home=deskPosition();controls.target.copy(home.target);camera.position.copy(home.position);camera.fov=38;camera.updateProjectionMatrix();controls.update();setStatus('Workstation view. Select an object or explore the observatory.');requestRender();}
 function flyTo(position,target,label){auto=false;controls.autoRotate=false;syncAuto();if(reduce.matches){camera.position.copy(position);controls.target.copy(target);controls.update();}else{cameraFlight={from:camera.position.clone(),fromTarget:controls.target.clone(),to:position,toTarget:target,start:performance.now()};controls.enabled=false;}setStatus(label);requestRender();}
 function setPreset(id){for(const key of ['view-desk','view-trophies','view-orbit']){const button=document.querySelector(`#${key}`);button?.classList.toggle('active',key===id);button?.setAttribute('aria-pressed',String(key===id));}}
 document.querySelector('#view-desk')?.addEventListener('click',()=>{setPreset('view-desk');const h=deskPosition();flyTo(h.position,h.target,'Camera tour: workstation. Explore the computer and objects.');});
 document.querySelector('#view-trophies')?.addEventListener('click',()=>{setPreset('view-trophies');flyTo(new THREE.Vector3(-3.4,3.3,5.4),new THREE.Vector3(-3.3,1,-.65),'Camera tour: trophy gallery. First place, second place, second place.');});
 document.querySelector('#view-orbit')?.addEventListener('click',()=>{setPreset('view-orbit');flyTo(new THREE.Vector3(0,7.7,14),new THREE.Vector3(-2,9,-35),'Camera tour: event horizon. Drag to look around the observatory.');});
 document.querySelector('#light-mode')?.addEventListener('click',e=>{coolMode=!coolMode;sun.color.set(coolMode?'#b1dfff':'#ffddaf');glow.color.set(coolMode?'#36bfff':'#ffb16b');amber.emissive.set(coolMode?'#159aca':'#ff9c2a');space.cool(coolMode);e.currentTarget.textContent=coolMode?'Lighting: ice':'Lighting: amber';e.currentTarget.setAttribute('aria-pressed',String(coolMode));setStatus(coolMode?'Ice-blue observatory lighting':'Warm amber observatory lighting');requestRender();});
 document.querySelector('#warp')?.addEventListener('click',()=>{if(reduce.matches){setStatus('Warp drive ready. Motion effects are disabled by your reduced-motion preference.');return;}if(warpStart)return;warpStart=performance.now();stage.classList.add('warping');setStatus('Warp drive engaged. Hold onto your ideas.');requestRender();});
 const fullButton=document.querySelector('#fullscreen'),fullWrap=document.querySelector('#desk-wrap');
 function syncFullscreen(){const expanded=!!document.fullscreenElement||fullWrap.classList.contains('expanded-observatory');fullButton?.setAttribute('aria-pressed',String(expanded));if(fullButton)fullButton.textContent=expanded?'Exit fullscreen':'Fullscreen';requestRender();}
 function fallbackFullscreen(value){fullWrap.classList.toggle('expanded-observatory',value);document.body.classList.toggle('observatory-expanded',value);syncFullscreen();setStatus(value?'Expanded observatory. Press Escape to return.':'Observatory viewport restored.');}
 fullButton?.addEventListener('click',async()=>{
  if(fullWrap.classList.contains('expanded-observatory')){fallbackFullscreen(false);return;}
  if(document.fullscreenElement){try{await document.exitFullscreen();}catch{fallbackFullscreen(false);}return;}
  try{if(!fullWrap.requestFullscreen)throw new Error('Native fullscreen unavailable');await fullWrap.requestFullscreen();syncFullscreen();setStatus('Fullscreen observatory. Press Escape to return.');}
  catch{fallbackFullscreen(true);}
 });
 document.addEventListener('fullscreenchange',syncFullscreen);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fullWrap.classList.contains('expanded-observatory')&&!document.querySelector('dialog[open]'))fallbackFullscreen(false);});
 syncFullscreen();
 controls.addEventListener('start',()=>{cameraFlight=null;controls.enabled=true;});

 function syncAuto(){const b=document.querySelector('#motion');b.textContent=`Auto rotate: ${auto?'on':'off'}`;b.setAttribute('aria-pressed',String(auto));}
 document.querySelector('#rotate-left').onclick=()=>orbit(-.25);document.querySelector('#rotate-right').onclick=()=>orbit(.25);document.querySelector('#zoom-in').onclick=()=>zoom(.85);document.querySelector('#zoom-out').onclick=()=>zoom(1.18);document.querySelector('#reset-view').onclick=()=>{auto=false;controls.autoRotate=false;syncAuto();home();};document.querySelector('#motion').onclick=()=>{auto=!auto;controls.autoRotate=auto;syncAuto();requestRender();};stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')orbit(-.2);if(e.key==='ArrowRight')orbit(.2);if(['+','=','ArrowUp'].includes(e.key))zoom(.9);if(['-','ArrowDown'].includes(e.key))zoom(1.1);if(e.key==='Home')home();}});
 function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();requestRender();}new ResizeObserver(resize).observe(stage);controls.addEventListener('change',requestRender);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)requestRender();},{rootMargin:'100px'}).observe(stage);document.addEventListener('visibilitychange',()=>{if(!document.hidden)requestRender();});
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();setStatus('3D graphics paused. Reload the page to restore the view.');});
 function requestRender(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render);}
 // The camera follows the scroll position, rather than a timed animation.
 // This makes reverse scrolling retrace the exact same journey.
 const storyPoses=[
  {position:[1.35,2.65,6.8],target:[0,1.55,-.15]},
  {position:[8,6.7,10.5],target:[-.4,.7,-.2]},
  {position:[-3.15,2.65,4.7],target:[-3.3,1.15,-.65]},
  {position:[-2.9,4.45,4.1],target:[-3.45,.65,1.05]},
  {position:[2.8,6.2,16],target:[-.6,1.45,-1]},
 ];
 const storyPosition=new THREE.Vector3(),storyTarget=new THREE.Vector3(),nextPosition=new THREE.Vector3(),nextTarget=new THREE.Vector3();
 const storyScreens=[['HELLO, WORLD','', '> what if I built it?','A love of coding.','One idea at a time.'],['FROM FRONT TO BACK','', '> connect the layers','Interface + logic','Full-stack development'],['BETTER TOGETHER','', `> ${wins.length} hackathon wins`,...wins.map(w=>`${placeLabel(w.place)} place / ${w.title}`)],['QUESTION EVERYTHING','', '> how could it break?','Ethical hacking course','Advanced cybersecurity'],['THE NEXT CHAPTER','', '> keep exploring','Still coding. Still learning.','What should we build next?']];
 function updateStoryCamera(dt){
  storyProgress=reduce.matches?storyState.progress:THREE.MathUtils.lerp(storyProgress,storyState.progress,1-Math.exp(-dt*13));
  const phase=Math.min(4,Math.floor(storyProgress*5)),local=Math.min(1,storyProgress*5-phase);
  const mix=reduce.matches?0:THREE.MathUtils.smoothstep(local,.58,1);
  const current=storyPoses[phase],next=storyPoses[Math.min(4,phase+1)];
  storyPosition.fromArray(current.position);storyTarget.fromArray(current.target);nextPosition.fromArray(next.position);nextTarget.fromArray(next.target);
  storyPosition.lerp(nextPosition,mix);storyTarget.lerp(nextTarget,mix);
  // A small scroll-linked orbit makes the held views feel dimensional.
  const offset=storyPosition.sub(storyTarget);if(!reduce.matches)offset.applyAxisAngle(new THREE.Vector3(0,1,0),Math.sin(local*Math.PI)*.08);
  const fit=THREE.MathUtils.clamp(1/Math.max(.55,camera.aspect),1,1.65);offset.multiplyScalar(fit);
  camera.position.copy(storyTarget).add(offset);controls.target.copy(storyTarget);camera.lookAt(storyTarget);
  if(lastStoryChapter!==phase){lastStoryChapter=phase;screenLines=storyScreens[phase];drawScreen();stage.dataset.storyChapter=String(phase);}
  stage.dataset.storyProgress=storyProgress.toFixed(3);
 }
 onStoryChange(state=>{
  const changed=storyMode!==state.mode;storyMode=state.mode;
  controls.enabled=storyMode==='explore';controls.enableZoom=storyMode==='explore';controls.enableRotate=storyMode==='explore';
  if(storyMode==='story'){cameraFlight=null;auto=false;controls.autoRotate=false;syncAuto();}
  else if(changed){controls.enableDamping=false;controls.update();controls.enableDamping=true;setStatus('Free exploration. Drag to orbit and scroll to zoom. Resume story at any time.');}
  requestRender();
 });
 function render(time){
  frame=0;const dt=Math.min((time-lastTime)/1000,.05);lastTime=time;
  if(storyMode==='story'){updateStoryCamera(dt);}
  if(storyMode==='explore'&&cameraFlight){const t=Math.min((time-cameraFlight.start)/1400,1),ease=t*t*(3-2*t);camera.position.lerpVectors(cameraFlight.from,cameraFlight.to,ease);controls.target.lerpVectors(cameraFlight.fromTarget,cameraFlight.toTarget,ease);if(t===1){cameraFlight=null;controls.enabled=true;}}
  if(storyMode==='explore')controls.update(dt);
  let warp=0;if(warpStart){const progress=(time-warpStart)/2600;if(progress>=1){warpStart=0;stage.classList.remove('warping');setStatus('Warp complete. Welcome back to the observatory.');}else warp=Math.pow(Math.sin(progress*Math.PI),2);camera.fov=38+warp*17;camera.updateProjectionMatrix();}
  space.update(time,camera,warp,reduce.matches);
  const target=(storyMode==='story'?storyState.chapter===3:noteOpen)?2.35:0;hinge.rotation.z=reduce.matches?target:THREE.MathUtils.lerp(hinge.rotation.z,target,.12);
  for(const entry of trophies.values())entry.object.rotation.y=reduce.matches?entry.turn:THREE.MathUtils.lerp(entry.object.rotation.y,entry.turn,.08);
  steam.forEach((s,i)=>{s.visible=steaming&&!reduce.matches;s.position.y=.48+((time*.00015+i*.22)%.65);s.position.x=Math.sin(time*.001+i)*.06;s.material.opacity=.32*(1-(s.position.y-.48)/.65);});
  renderer.render(scene,camera);renderer.domElement.dataset.camera=camera.position.toArray().map(n=>n.toFixed(2)).join(',');
  if(visible&&!document.hidden&&(auto||!reduce.matches||cameraFlight||warpStart||Math.abs(storyProgress-storyState.progress)>.0001||Math.abs(hinge.rotation.z-target)>.001))requestRender();
 }
 resize();if(storyMode==='explore')home();else updateStoryCamera(1);drawScreen();status.textContent='Scroll to follow my story. Choose Explore freely for manual controls.';stage.dataset.ready='true';
}

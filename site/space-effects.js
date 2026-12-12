import * as THREE from 'three';

// Procedural deep-space scenery: no image backgrounds or remote assets.
export function createSpaceEnvironment(scene) {
  const starsGeometry = new THREE.BufferGeometry();
  const positions = [], colors = [];
  let seed = 7319;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < 2300; i++) {
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    const radius = 65 + random() * 95;
    positions.push(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
    const warm = random() > .75;
    colors.push(warm ? 1 : .62, warm ? .7 : .78, warm ? .4 : 1);
  }
  starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  starsGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const starMaterial = new THREE.PointsMaterial({ size: .13, vertexColors: true, transparent: true, opacity: .86, sizeAttenuation: true, depthWrite: false });
  const stars = new THREE.Points(starsGeometry, starMaterial);
  stars.raycast = () => {};
  scene.add(stars);

  const uniforms = { uTime: { value: 0 }, uCool: { value: 0 } };
  const material = new THREE.ShaderMaterial({
    uniforms, side: THREE.DoubleSide, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform float uCool;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){
        vec2 p=(vUv-.5)*vec2(1.6,1.0);
        // A small camera tilt gives the disk its astronomical silhouette.
        p=mat2(.995,-.10,.10,.995)*p;
        float r=length(p);
        float horizon=.172;
        float edge=exp(-abs(r-.182)*210.0);
        float halo=exp(-abs(r-.188)*29.0)*.42;
        float angle=atan(p.y,p.x);
        float threads=.72+.28*sin(angle*53.0-uTime*.35+sin(angle*13.0)*3.0);
        float photon=exp(-abs(r-.190)*470.0)*1.7;
        float diskY=p.y*.92;
        // Light bends around the event horizon, joining the equatorial plane.
        float bend=exp(-pow(p.x/.19,2.0))*sign(p.y)*.145;
        float band=exp(-abs(diskY-bend)*190.0);
        float wide=exp(-abs(diskY-bend)*45.0)*.22;
        float radial=exp(-abs(p.x)*3.4)*(1.0-smoothstep(.12,.72,abs(p.x)));
        float stripes=.68+.32*sin(abs(p.x)*470.0+sin(p.x*93.0)*2.0-uTime*.4);
        float disk=(band*2.2+wide)*radial*stripes;
        float elliptic=length(vec2(p.x,p.y*5.9));
        disk+=exp(-abs(elliptic-.29)*60.0)*.38;
        float mask=smoothstep(horizon-.003,horizon+.004,r);
        float light=(edge*threads+photon+halo+disk)*mask;
        vec3 amber=vec3(1.0,.51,.20);
        vec3 cold=vec3(.22,.68,1.0);
        vec3 color=mix(amber,cold,uCool)*light;
        color+=vec3(1.0,.88,.65)*pow(max(light-.7,0.0),1.1)*.7;
        color+=mix(vec3(.16,.055,.022),vec3(.015,.06,.11),uCool)*exp(-r*3.0)*mask;
        float alpha=clamp(light*.7+halo+.05,0.,1.);
        // The opaque event horizon occludes distant stars.
        if(r<horizon){color=vec3(.0015,.002,.004);alpha=1.;}
        alpha*=(1.0-smoothstep(.53,.78,r));
        gl_FragColor=vec4(color,alpha);
      }`
  });
  const blackHole = new THREE.Mesh(new THREE.PlaneGeometry(68,42), material);
  blackHole.position.set(-2,10,-38);
  blackHole.raycast = () => {};
  blackHole.renderOrder = -1;
  scene.add(blackHole);
  const horizon = new THREE.Mesh(new THREE.SphereGeometry(7.18,48,32),new THREE.MeshBasicMaterial({color:'#000103'}));
  horizon.position.copy(blackHole.position);horizon.raycast=()=>{};scene.add(horizon);

  const linePositions=[];
  for(let i=0;i<280;i++){
    const a=random()*Math.PI*2, rad=4+random()*42, x=Math.cos(a)*rad,y=Math.sin(a)*rad,z=-6-random()*85;
    linePositions.push(x,y,z,x*1.04,y*1.04,z+3+random()*12);
  }
  const warpGeometry=new THREE.BufferGeometry();warpGeometry.setAttribute('position',new THREE.Float32BufferAttribute(linePositions,3));
  const warpMaterial=new THREE.LineBasicMaterial({color:'#b2e7ff',transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending});
  const streaks=new THREE.LineSegments(warpGeometry,warpMaterial);streaks.raycast=()=>{};scene.add(streaks);
  return {
    update(time,camera,warp=0,reduced=false){
      uniforms.uTime.value=reduced?0:time*.001;
      blackHole.lookAt(camera.position);
      stars.rotation.y=reduced?0:time*.000003;
      streaks.position.copy(camera.position);streaks.quaternion.copy(camera.quaternion);
      warpMaterial.opacity=warp*.76;
      streaks.scale.z=1+warp*1.6;
      starMaterial.opacity=.86-warp*.3;
    },
    cool(value){uniforms.uCool.value=value?1:0;}
  };
}

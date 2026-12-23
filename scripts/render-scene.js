// Original 3D concept renders. Run through render-assets.mjs in a WebGL browser.
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(720, 720);
renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
document.body.append(renderer.domElement);
const scene = new T.Scene();
const pmrem = new T.PMREMGenerator(renderer);
const room = new RoomEnvironment();
scene.environment = pmrem.fromScene(room, 0.035).texture;
room.dispose();
scene.environmentIntensity = 0.85;
scene.background = new T.Color(0x403531);
const camera = new T.OrthographicCamera(-3.7, 3.7, 3.7, -3.7, 0.1, 80);
camera.position.set(0, -1.15, 13);
camera.lookAt(0, 0, 0);
const fabric = document.createElement('canvas');
fabric.width = fabric.height = 1024;
const ctx = fabric.getContext('2d');
const gradient = ctx.createRadialGradient(380, 320, 20, 512, 512, 740);
gradient.addColorStop(0, '#54423b'); gradient.addColorStop(0.56, '#332622'); gradient.addColorStop(1, '#191415');
ctx.fillStyle = gradient; ctx.fillRect(0, 0, 1024, 1024);
const pixels = ctx.getImageData(0, 0, 1024, 1024);
let noise = 817;
for (let i=0;i<pixels.data.length;i+=4) {
  noise=(noise*1664525+1013904223)>>>0;
  const grain=((noise>>>28)-7)*0.42;
  for(let c=0;c<3;c++) pixels.data[i+c]+=grain;
}
ctx.putImageData(pixels,0,0);
const fabricMap = new T.CanvasTexture(fabric);
fabricMap.colorSpace = T.SRGBColorSpace;
const floor = new T.Mesh(new T.PlaneGeometry(7.4, 7.4),
  new T.MeshBasicMaterial({ map: fabricMap, toneMapped: false }));
floor.position.z = -0.19;
scene.add(floor);
const shadowFloor = new T.Mesh(new T.PlaneGeometry(7.4, 7.4),
  new T.ShadowMaterial({ opacity: 0.48 }));
shadowFloor.position.z = -0.185; shadowFloor.receiveShadow = true; scene.add(shadowFloor);
for (const [pos, color, intensity] of [
  [[-4, 4, 7], 0xffe5c3, 1.8], [[4, 1, 5], 0xd5e5ff, 0.9], [[0, -5, 4], 0xffe5c0, 0.7]
]) {
  const l = new T.DirectionalLight(color, intensity);
  l.position.set(...pos);
  if (pos[0] === -4) {
    l.castShadow = true;
    l.shadow.mapSize.set(1024, 1024);
    Object.assign(l.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.1, far: 25 });
    l.shadow.camera.updateProjectionMatrix();
    l.shadow.bias = -0.0005;
  }
  scene.add(l);
}
const materials = {
  gold: new T.MeshStandardMaterial({ color: 0xc68b29, metalness: 0.94, roughness: 0.24 }),
  edge: new T.MeshStandardMaterial({ color: 0xe9b958, metalness: 0.92, roughness: 0.19 }),
  ruby: new T.MeshPhysicalMaterial({ color: 0xa70c32, metalness: 0.15, roughness: 0.13, clearcoat: 1, flatShading: true }),
  green: new T.MeshPhysicalMaterial({ color: 0x087d46, metalness: 0.16, roughness: 0.12, clearcoat: 1, flatShading: true }),
  blue: new T.MeshPhysicalMaterial({ color: 0x244cbd, metalness: 0.17, roughness: 0.12, clearcoat: 1, flatShading: true }),
  clear: new T.MeshPhysicalMaterial({ color: 0xdcecf3, metalness: 0.3, roughness: 0.12, clearcoat: 1, flatShading: true }),
  pearl: new T.MeshPhysicalMaterial({ color: 0xf4e4cc, metalness: 0.22, roughness: 0.22, clearcoat: 0.5 })
};
const sphere = new T.SphereGeometry(1, 10, 7);
const gem = new T.OctahedronGeometry(1, 0);
const oval = new T.SphereGeometry(1, 20, 12);
const link = new T.TorusGeometry(1, 0.19, 8, 20);
const cut = new T.CylinderGeometry(0.57, 1, 0.55, 8, 1);
cut.rotateX(Math.PI / 2);
const group = new T.Group();
scene.add(group);
const v = (x,y,z) => new T.Vector3(x,y,z);
const tau = Math.PI*2;

function make(item, index) {
  group.traverse(o => { if (o.isMesh && o.userData.owned) o.geometry.dispose(); });
  group.clear();
  const tubes = {}, instances = {};
  let seed = 2166136261;
  for (const char of item.id) seed = Math.imul(seed ^ char.charCodeAt(0), 16777619) >>> 0;
  const style = seed % 7;
  const proportion = ((seed >>> 8) % 101) / 100;
  const detail = ((seed >>> 16) % 101) / 100;
  const text = (item.name + ' ' + item.stones).toLowerCase();
  const stone = /pearl cascade|pearl-tone/.test(text) ? 'pearl' : text.includes('sapphire') ? 'blue' :
    /diamond|polki/.test(text) ? 'clear' : /emerald|kundan/.test(text) ? 'green' :
    /ruby|kemp|coral/.test(text) ? 'ruby' : null;
  function inst(shape, mat, p, scale, rotation = 0) {
    const key = shape + ':' + mat;
    const obj = new T.Object3D();
    obj.position.set(...p); obj.scale.set(...scale); obj.rotation.z = rotation; obj.updateMatrix();
    (instances[key] ??= []).push(obj.matrix.clone());
  }
  function tube(points, radius, mat = 'gold', closed = false) {
    const curve = new T.CatmullRomCurve3(points.map(p => v(...p)), closed, 'centripetal');
    const geo = new T.TubeGeometry(curve, Math.max(12, points.length * 2), radius, 7, closed);
    (tubes[mat] ??= []).push(geo);
  }
  function ellipse(x,y,z,rx,ry,r,mat='gold') {
    tube(Array.from({length:32}, (_,i) => [x+rx*Math.cos(tau*i/32),y+ry*Math.sin(tau*i/32),z]),r,mat,true);
  }
  function bead(x,y,z,r,mat='edge',sx=1,sy=1,sz=1) {
    inst('sphere',mat,[x,y,z],[r*sx,r*sy,r*sz]);
  }
  function setting(x,y,z,rx,ry,angle=0,key=stone) {
    const pts = Array.from({length:20},(_,i) => {
      const a=tau*i/20, u=rx*Math.cos(a), w=ry*Math.sin(a);
      return [x+u*Math.cos(angle)-w*Math.sin(angle),y+u*Math.sin(angle)+w*Math.cos(angle),z];
    });
    tube(pts,0.032,'gold',true);
    if (key === 'pearl') bead(x,y,z+0.06,Math.min(rx,ry)*0.85,'pearl');
    else if (key) inst('cut',key,[x,y,z+0.045],[rx*0.89,ry*0.89,Math.min(rx,ry)*1.3],angle);
    else bead(x,y,z+0.025,Math.min(rx,ry)*0.78,'edge',1,1,0.55);
  }
  function flower(x,y,z,r) {
    ellipse(x,y,z,r*0.78,r*0.78,r*0.075);
    const n=6+style%3;
    for(let i=0;i<n;i++) {
      const a=tau*i/n;
      inst('oval','edge',[x+r*0.54*Math.cos(a),y+r*0.54*Math.sin(a),z+0.03],
        [r*0.32,r*0.14,r*0.12],a);
      bead(x+r*0.90*Math.cos(a),y+r*0.90*Math.sin(a),z+0.01,r*0.065);
    }
    setting(x,y,z+0.06,r*0.24,r*0.24);
  }
  function coin(x,y,z,r) {
    inst('oval','gold',[x,y,z],[r,r,r*0.22]);
    ellipse(x,y,z+r*0.15,r*0.88,r*0.88,r*0.07,'edge');
    ellipse(x,y,z+r*0.20,r*0.69,r*0.69,r*0.035,'gold');
    for(let i=0;i<16;i++) {
      const a=tau*i/16;
      bead(x+r*0.79*Math.cos(a),y+r*0.79*Math.sin(a),z+r*0.21,r*0.055);
    }
    for(let i=0;i<6;i++) {
      const a=tau*i/6;
      inst('oval','edge',[x+r*0.32*Math.cos(a),y+r*0.32*Math.sin(a),z+r*0.24],
        [r*0.29,r*0.095,r*0.08],a);
    }
    bead(x,y,z+r*0.29,r*0.17);
  }
  function shrine(x,y,z,r) {
    inst('oval','gold',[x,y,z],[r*0.77,r*0.95,r*0.19]);
    const outline = [[-0.78,-0.68],[-0.78,0.18],[-0.6,0.58],[0,0.94],[0.6,0.58],[0.78,0.18],[0.78,-0.68],[-0.78,-0.68]];
    tube(outline.map(([a,b])=>[x+a*r,y+b*r,z+r*0.15]),r*0.085,'edge');
    for(let i=0;i<3;i++) tube([[x-r*(0.8-i*0.08),y-r*(0.72+i*0.10),z+r*0.17],
      [x+r*(0.8-i*0.08),y-r*(0.72+i*0.10),z+r*0.17]],r*0.055,'edge');
    bead(x,y+r*0.32,z+r*0.25,r*0.17);
    inst('oval','edge',[x,y-r*0.16,z+r*0.25],[r*0.29,r*0.35,r*0.14]);
    bead(x,y-r*0.43,z+r*0.24,r*0.24,'edge',1.25,0.42,0.6);
    for(const s of [-1,1]) bead(x+s*r*0.34,y-r*0.1,z+r*0.21,r*0.12);
  }
  function fringe(x,y,z,r,n=5) {
    for(let i=0;i<n;i++) {
      const xx=x+r*(i-(n-1)/2)*0.36, len=r*(0.4+0.15*Math.cos((i-(n-1)/2)*0.8));
      tube([[xx,y,z],[xx,y-len,z]],0.022);
      bead(xx,y-len,z,0.045);
      bead(xx,y-len-r*0.1,z,r*0.11,'pearl',0.8,1.2,0.8);
    }
  }
  function motif(x,y,z,r) {
    if(/lakshmi|temple|addigai/.test(text)) shrine(x,y,z,r);
    else if(/kasu|coin/.test(text)) coin(x,y,z,r);
    else if(/mayura|peacock|manga/.test(text)) {
      for(let i=0;i<9;i++) {
        const a=0.14*Math.PI+0.72*Math.PI*i/8;
        const xx=x+r*0.75*Math.cos(a), yy=y+r*0.75*Math.sin(a);
        inst('oval','gold',[xx,yy,z],[r*0.37,r*0.14,r*0.12],a);
        setting(xx,yy,z+r*0.1,r*0.09,r*0.13,a);
      }
      setting(x,y+r*0.07,z+r*0.13,r*0.23,r*0.27);
    } else if(/navaratna/.test(text)) {
      ellipse(x,y,z,r*0.78,r*0.78,r*0.06);
      for(let i=0;i<8;i++) {
        const a=tau*i/8;
        setting(x+r*0.56*Math.cos(a),y+r*0.56*Math.sin(a),z+r*0.05,r*0.19,r*0.21,a,
          ['ruby','green','blue','clear'][i%4]);
      }
      setting(x,y,z+r*0.09,r*0.25,r*0.25,0,'ruby');
    } else flower(x,y,z,r);
  }
  function bell(x, base, radius, height) {
    const depth=radius*0.48, z=0.07;
    const positions=[], uv=[], indices=[];
    for(let j=0;j<=16;j++) for(let i=0;i<=32;i++) {
      const t=(Math.PI/2)*j/16, a=Math.PI*i/32;
      positions.push(x+radius*Math.sin(t)*Math.cos(a),base+height*Math.cos(t),z+depth*Math.sin(t)*Math.sin(a));
      uv.push(i/32,j/16);
      if(j<16 && i<32) {
        const p=j*33+i;
        indices.push(p,p+1,p+33,p+1,p+34,p+33);
      }
    }
    const shell=new T.BufferGeometry();
    shell.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    shell.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    shell.setIndex(indices); shell.computeVertexNormals();
    (tubes.gold ??= []).push(shell);
    const surface=(u,v) => [x+radius*u,base+height*v,z+depth*Math.sqrt(Math.max(0,1-u*u-v*v))+0.012];
    for(const h of [0.04,0.20,0.42,0.65]) {
      const span=Math.sqrt(1-h*h)*0.96;
      tube(Array.from({length:25},(_,i)=>surface(-span+2*span*i/24,h)),0.025,'edge');
    }
    for(let j=0;j<3;j++) {
      const h=0.12+j*0.21, span=Math.sqrt(1-h*h)*0.83;
      const n=7-j*2;
      for(let i=0;i<n;i++) {
        const u=-span+2*span*(i+0.5)/n, p=surface(u,h);
        bead(...p,0.043,'edge',1,1,0.7);
        if(j===0 && i%2===0 && stone) setting(p[0],p[1],p[2]+0.025,0.050,0.060,0,stone);
      }
    }
    for(let i=0;i<9;i++) {
      const u=-0.95+1.9*i/8, px=x+radius*u;
      const len=0.14+0.08*(1-u*u);
      tube([[px,base,z],[px,base-len,z]],0.018);
      bead(px,base-len-0.045,z,0.075+proportion*0.018,'pearl',0.82,1.18,0.82);
    }
  }
  const cat = item.category;
  if (['Harams','Necklaces','Chokers','Addigai','Bridal Sets','Gold Chains'].includes(cat)) {
    const short = ['Chokers','Addigai'].includes(cat);
    const coinDesign = /lakshmi relief|kasu|coin/.test(text);
    const temple = /temple|lakshmi|addigai/.test(text);
    const mango = /manga|mayura|peacock/.test(text);
    const rx=1.86+proportion*0.38, ry=short?0.96+style*0.035+detail*0.07:1.82+style*0.055+detail*0.20, cy=0.38;
    const rows=cat==='Gold Chains'?1:short?2+style%2:2+style%2;
    for(let row=0;row<rows;row++) {
      const pts=[];
      const count=short?48:76;
      for(let i=0;i<count;i++) {
        const a=0.10*Math.PI+(tau-0.20*Math.PI)*i/(count-1);
        const x=(rx-row*0.14)*Math.cos(a+Math.PI/2);
        const y=cy+(ry-row*0.14)*Math.sin(a+Math.PI/2);
        const z=0.035+row*0.035;
        pts.push([x,y,z]);
        const tangent=Math.atan2((ry-row*0.14)*Math.cos(a+Math.PI/2),
          -(rx-row*0.14)*Math.sin(a+Math.PI/2));
        inst('link',i%2?'gold':'edge',[x,y,z],[0.115,0.064,0.095],tangent);
        if(i%3===0 && cat!=='Gold Chains') bead(x,y,z+0.025,0.039);
      }
      if(row===0 && short) tube(pts,0.024);
    }
    if(cat!=='Gold Chains') {
      const y=cy-ry;
      motif(0,y,0.16,(short?0.37:0.46)+proportion*0.10);
      fringe(0,y-0.42,0.12,0.53,5);
      for(let j=1;j<=3+style%3;j++) for(const s of [-1,1]) {
        const a=j*(0.18+detail*0.045);
        const x=s*rx*Math.sin(a), yy=cy-ry*Math.cos(a);
        if(coinDesign) coin(x,yy,0.15,0.17);
        else if(temple && j%2===0) shrine(x,yy,0.15,0.16);
        else if(mango) {
          inst('oval','edge',[x,yy,0.15],[0.12,0.23,0.075],s*a);
          setting(x,yy,0.21,0.064,0.12,s*a);
        } else setting(x,yy,0.14,0.11,0.16,s*a);
      }
      for(let j=0;j<18;j++) {
        const a=-1.32+2.64*j/17, x=rx*Math.sin(a), yy=cy-ry*Math.cos(a);
        bead(x,yy-0.11,0.12,0.035,'edge');
      }
    }
    if(cat==='Bridal Sets') for(const x of [-2.8,2.8]) { flower(x,-0.9,0.14,0.22); fringe(x,-1.1,0.12,0.34,3); }
  } else if (['Earrings','Chandbalis','Stud Earrings','Drop Earrings','Ear Cuffs'].includes(cat)) {
    for(const x of [-1.07,1.07]) {
      if(cat==='Stud Earrings') { motif(x,0,0.16,0.64+proportion*0.23); continue; }
      motif(x,1.22,0.14,0.25+proportion*0.08);
      if(['Chandbalis','Ear Cuffs'].includes(cat) || /chandbali/.test(text)) {
        for(const r of [0.8,0.64]) tube(Array.from({length:35},(_,i)=>{
          const a=0.76*Math.PI+1.48*Math.PI*i/34;
          return [x+r*Math.cos(a),0.16+r*1.13*Math.sin(a),0.10];
        }),0.052);
        for(let j=0;j<9;j++) { const a=1.05*Math.PI+0.9*Math.PI*j/8; setting(x+0.72*Math.cos(a),0.16+0.82*Math.sin(a),0.14,0.10,0.13,a); }
        fringe(x,-0.76,0.10,0.61);
      } else if(cat==='Drop Earrings') setting(x,0.2,0.14,0.37,0.6);
      else {
        tube([[x,0.98,0.12],[x,0.70,0.12]],0.055);
        bell(x,-0.34,0.57+proportion*0.12,0.92+detail*0.14);
      }
    }
  } else if (['Rings','Engagement Rings','Nose Pins','Pendants'].includes(cat)) {
    if(['Rings','Engagement Rings'].includes(cat)) {
      for(const r of [1.01,1.11+proportion*0.07]) ellipse(0,-0.28,0.06,r,r*0.92,0.085);
      for(let j=0;j<34;j++) {const a=tau*j/34;bead(1.13*Math.cos(a),-0.28+1.04*Math.sin(a),0.10,0.042);}
      for(const s of [-1,1]) for(let j=0;j<3+style%3;j++) setting(s*(0.32+j*0.16),0.68-j*0.075,0.14,0.10,0.12);
      setting(0,0.91,0.23,0.32+proportion*0.12,0.35+detail*0.14,0,stone||'clear');
    } else {
      if(cat==='Pendants') ellipse(0,1.07,0.12,0.16,0.19,0.055);
      motif(0,0,0.15,cat==='Pendants'?0.73+proportion*0.18:0.37+proportion*0.10);
    }
  } else if (['Bangles','Kada Bracelets','Bracelets','Vankis','Armlets','Anklets','Oddiyanam','Vaddanam'].includes(cat)) {
    if(cat==='Anklets') {
      for(let row=0;row<2;row++) for(let j=0;j<65;j++) {
        const a=0.12*Math.PI+1.76*Math.PI*j/64;
        const x=(1.8+proportion*0.42-row*0.13)*Math.cos(a), y=(1.25+detail*0.45-row*0.14)*Math.sin(a);
        inst('link','gold',[x,y,0.05+row*0.03],[0.12,0.07,0.10],a+Math.PI/2);
        if(row===0 && j>34 && j%4===0) {
          bead(x,y-0.13,0.10,0.085+proportion*0.05,'gold',1,1.2,0.7);
          ellipse(x,y-0.20,0.11,0.11,0.035,0.025,'edge');
        }
      }
    } else if(cat==='Vankis') {
      for(let j=0;j<3;j++) tube([[-1.75,0.55+j*0.12,0.09],[0,-0.85+j*0.12,0.12],[1.75,0.55+j*0.12,0.09]],0.09);
      motif(0,-0.45,0.18,0.48+proportion*0.12);
      for(const s of [-1,1]) for(let j=1;j<=6;j++) setting(s*j*0.24,-0.58+j*0.18,0.16,0.09,0.13,s*0.5);
    } else if(['Oddiyanam','Vaddanam'].includes(cat)) {
      for(let j=0;j<3;j++) tube(Array.from({length:50},(_,i)=>{const x=-2.5+5*i/49;return [x,0.22+0.13*j-0.15*x*x,0.1];}),0.065);
      for(let j=0;j<13;j++) {const x=-2.35+j*4.7/12;flower(x,0.32-0.15*x*x,0.15,0.18);}
      motif(0,0.12,0.22,0.48+proportion*0.13); fringe(0,-0.3,0.15,0.65);
    } else {
      const count=cat==='Bangles'?2:1;
      for(let b=0;b<count;b++) {
        const cx=(b-(count-1)/2)*(1.85+detail*0.18), rx=count===2?0.78+proportion*0.12:1.38+proportion*0.38, ry=1.14+detail*0.40;
        for(const d of [-0.12,0.12]) ellipse(cx,0,0.07,rx+d,ry+d,0.085);
        const repeats=24+style*2;
        for(let j=0;j<repeats;j++) {
          const a=tau*j/repeats,x=cx+rx*Math.cos(a),y=ry*Math.sin(a);
          bead(x,y,0.12,0.09,'edge',1,1,0.65);
          if(j%4===0) setting(x,y,0.16,0.095,0.12,a);
        }
      }
    }
  } else {
    if(cat==='Maang Tikka') {
      for(let j=0;j<30;j++) {
        const y=0.1+j*0.079;
        inst('link','gold',[0,y,0.08],[0.095,0.055,0.08],Math.PI/2);
        if(j%4===0) bead(0,y,0.12,0.045);
      }
      motif(0,-0.40,0.15,0.48+proportion*0.24); fringe(0,-0.85,0.12,0.5);
    } else if(cat==='Rakodi') {
      motif(0,0,0.15,1.03+proportion*0.32);
      ellipse(0,0,0.08,1.38+detail*0.18,1.38+detail*0.18,0.065);
      for(let i=0;i<36;i++){const a=tau*i/36;bead((1.38+detail*0.18)*Math.cos(a),(1.38+detail*0.18)*Math.sin(a),0.11,0.055);}
    } else if(cat==='Jadai Accessories') {
      for(let i=0;i<5+style%3;i++) {
        const y=1.8-i*0.61;
        motif(0,y,0.15,0.26+proportion*0.10+i*0.015);
        if(i>0) fringe(0,y-0.16,0.12,0.32,3);
      }
    } else {
      const rx=1.38+proportion*0.36, ry=1.39+detail*0.37;
      ellipse(0,0.25,0.08,rx,ry,0.045);
      for(let i=0;i<40;i++){const a=tau*i/40;bead(rx*Math.cos(a),0.25+ry*Math.sin(a),0.10,0.047);}
      motif(0,-1.28,0.15,0.36+proportion*0.24); fringe(0,-1.63,0.12,0.5);
      if(cat==='Nethichutti'||cat==='Headpieces') for(const s of [-1,1]) motif(s*rx,0.15,0.12,0.18+detail*0.10);
    }
  }
  for(const [mat, geos] of Object.entries(tubes)) {
    const geo=mergeGeometries(geos); geos.forEach(g=>g.dispose());
    const mesh=new T.Mesh(geo,materials[mat]);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.owned=true;group.add(mesh);
  }
  for(const [key, matrices] of Object.entries(instances)) {
    const [shape,mat]=key.split(':');
    const mesh=new T.InstancedMesh({sphere,oval,gem,cut,link}[shape],materials[mat],matrices.length);
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));
    mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
  }
  camera.position.set(0,-1.15,13);
  camera.lookAt(0,0,0);
  renderer.render(scene,camera);
  const front = renderer.domElement.toDataURL('image/webp',0.9);
  camera.position.set(2.5,-3,13);
  camera.lookAt(0,0,0);
  renderer.render(scene,camera);
  const angle = renderer.domElement.toDataURL('image/webp',0.9);
  return [front, angle];
}
window.renderJewellery = make;

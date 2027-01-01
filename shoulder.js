'use strict';
// Forma · right glenohumeral rotation. Derived from Z-Anatomy 2023 / BodyParts3D.
// CC BY-SA 4.0. See sources in this viewer and tools/pack-anatomy.md.
const Shoulder=(()=>{
const GL=AnatomyGL;
const radians=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),sum=(a,b,k=1)=>a.map((v,i)=>v+k*b[i]);
const scaled=(p,k)=>p.map(a=>a*k),unit=p=>scaled(p,1/Math.hypot(...p));
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const toQ=(a,b)=>unit([...cross(unit(a),unit(b)),1+dot(unit(a),unit(b))]);
const mul=(q,p)=>[...sum(sum(cross(q,p),p.slice(0,3),q[3]),q.slice(0,3),p[3]),q[3]*p[3]-dot(q.slice(0,3),p)];
const rot=(q,v)=>sum(v,cross(q,sum(cross(q,v),v,q[3])),2);
const turn=a=>[0,0,Math.sin(a*radians/2),Math.cos(a*radians/2)];
// Atlas coordinates in metres. +X subject's left, +Y posterior, +Z superior.
// Align the humeral head -> elbow axis vertically, then bend at the elbow.
// Positive axial rotation sends the right forearm from -Y toward +X.
const S=[-.185,.028,1.378],E0=[-.276,.034,1.102],W0=[-.338,-.013,.861];
const E=sum(S,[0,0,-1],Math.hypot(...sum(E0,S,-1)));
const restUpper=toQ(sum(E0,S,-1),[0,0,-1]);
const restLower=mul(toQ(rot(restUpper,sum(W0,E0,-1)),[0,-1,0]),restUpper);
function pose(a){
 const upper=mul(turn(a),restUpper),lower=mul(turn(a),restLower);
 return {upper,lower,arm:p=>sum(S,rot(upper,sum(p,S,-1))),hand:p=>sum(E,rot(lower,sum(p,E0,-1)))}
}
const muscles=new Set([110,269,290,289,127,261,28,0,29,250]);
function kind(m){
 if(m.k>=0)return m.side==='r'&&muscles.has(m.k)?'muscle':null;
 if(m.k!==-1)return null;
 if(m.name==='Scapula.r')return 'blade';
 if(m.name==='Humerus.r')return 'arm';
 if(m.side==='r'&&m.box[0]<-.255&&m.box[5]>.62)return 'forearm';
 if(/rib\.|^Vertebra [CT]|sternum|Xiphoid|^Clavicle|^Scapula/.test(m.name))return 'thorax';
 return null
}
function selectBody(model){
 const meshes=model.meshes.filter(kind).map((m,i)=>({...m,i,group:kind(m)}));
 for(const group of ['blade','arm','forearm','thorax'])if(!meshes.some(m=>m.group===group))throw Error('Missing '+group);
 return {meshes,blend:model.blend}
}
// The same material-space fibre shader runs on the original and posed meshes.
// Blend unit quaternions across the muscle to leave scapular origins fixed.
// These regional weights illustrate tendon excursion, not measured tissue strain.
const spin='vec3 spin(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}';
const rig={
 uniforms:'shoulder elbow restElbow qArm qHand role tint',
 vertex:`
 uniform vec3 shoulder,elbow,restElbow;
 uniform vec4 qArm,qHand;
 uniform int role;
 out vec4 localQ;
 ${spin}
 float attachment(vec3 p){
  if(role==1)return 1.;
  if(role==269)return 1.-smoothstep(.009,.091,length((p-vec3(-.185,.001,1.377))*vec3(1.,.75,.68)));
  if(role==110||role==290)return 1.-smoothstep(.014,.104,length((p-vec3(-.21,.032,1.379))*vec3(1.,.9,.55)));
  if(role==29||role==250)return 1.-smoothstep(1.269,1.405,p.z);
  if(role==289||role==127)return 1.-smoothstep(.017,.105,length((p-vec3(-.204,.016,1.318))*vec3(1.,.92,1.)));
  if(role==261||role==28||role==3)return 1.-smoothstep(.018,.14,length((p-vec3(-.216,.008,1.324))*vec3(1.,.64,1.)));
  return 0.;
 }
 vec3 pose(vec3 p){
  if(role==2){localQ=qHand;return elbow+spin(qHand,p-restElbow);}
  float weight=attachment(p);
  localQ=normalize(mix(vec4(0.,0.,0.,1.),qArm,weight));
  vec3 moved=shoulder+spin(localQ,p-shoulder);
  if(role==269){
   // Approximate sliding along the costal surface. Blending a rigid
   // rotation alone would drive the tendon through the glenoid neck.
   float t=1.-smoothstep(.008,.078,length(p-vec3(-.185,.001,1.377)));
   vec3 insertion=vec3(-.186,-.002,1.376)-shoulder;
   vec3 slide=spin(qArm,insertion)-insertion;
   moved=mix(p+slide*t,moved,smoothstep(.974,1.,weight));
   moved.y-=.011*t*(1.-t)*max(0.,qArm.z*3.);
  }
  return moved;
 }`,
 fragment:`
 in vec4 localQ;
 uniform vec4 tint;
 ${spin}
 vec3 poseNormal(vec3 n){return spin(normalize(localQ),n);}
 vec3 paint(vec3 c,float tendon,float occ){
  if(tint.w>0.)return mix(tint.rgb,vec3(1.,.954,.875),.53*tendon)*mix(1.42,1.,occ);
  return tint.rgb;
 }`,
 bindPose(gl,u,state){
  for(const [n,p] of [['shoulder',S],['elbow',E],['restElbow',E0]])gl.uniform3fv(u[n],p);
  gl.uniform4fv(u.qArm,state.pose.upper);gl.uniform4fv(u.qHand,state.pose.lower);
  return m=>{
   gl.uniform1i(u.role,m.group==='arm'?1:m.group==='forearm'?2:m.k===0?3:m.k);
   const col=m.group==='muscle'?m.k===290?[.02,.71,.69,1]:m.k===110||m.k===250?[.039,.453,.838,1]:[.966,.276,.165,1]:
    m.group==='thorax'?[.797,.836,.884,0]:m.group==='arm'?[1.,.865,.641,0]:
    m.group==='forearm'?[1.,.931,.81,0]:[.99,.963,.896,0];
   gl.uniform4fv(u.tint,col)
  }
 }
};
const red='#c7492d',blue='#1265b5',cyan='#007e80',ink='#314861';
const directions=[
 {label:'内旋',color:red,tip:'前臂转向腹部',side:'肋骨面',sign:1,items:['sub','pec','lat','major','ant']},
 {label:'外旋',color:blue,tip:'前臂向外打开',side:'背面',sign:-1,items:['pair','infra','minor','post']}
];
// Anchor points and the direction of pull on the humerus are approximate.
const labels={
 sub:['肩胛下肌',[-.121,.059,1.336],[-.186,-.002,1.376],[-.124,.049,1.365],red],
 infra:['冈下肌',[-.128,.127,1.36],[-.209,.036,1.386],[-.154,.107,1.362],blue],
 minor:['小圆肌',[-.167,.105,1.328],[-.215,.034,1.368],[-.176,.094,1.34],cyan],
 major:['大圆肌',[-.161,.117,1.291],[-.209,.015,1.317],[-.171,.094,1.302],red],
 pec:['胸大肌',[-.106,-.146,1.281],[-.219,.005,1.324],[-.13,-.102,1.338],red],
 lat:['背阔肌',[-.13,.123,1.157],[-.205,.018,1.318],[-.167,.11,1.258],red],
 ant:['三角肌前束',[-.202,-.028,1.368],[-.247,.021,1.271],[-.21,-.023,1.345],red],
 post:['三角肌后束',[-.217,.121,1.342],[-.249,.051,1.262],[-.184,.121,1.372],blue]
};
const info={
 sub:{title:'肩胛下肌',ids:[269],names:['sub'],yaw:35,pitch:3,
  where:'肩胛骨前面 → 肱骨小结节',note:'肩胛下肌夹在肩胛骨和肋骨之间。它从肱骨头前方牵拉，带动上臂向内转。'},
 pair:{title:'冈下肌和小圆肌',ids:[110,290],names:['infra','minor'],yaw:-145,pitch:4,
  where:'肩胛骨背面 → 肱骨大结节',note:'上面宽的是冈下肌，下面窄的是小圆肌。两条肌腱从肩后方牵拉，让上臂向外转。'},
 infra:{title:'冈下肌',ids:[110],names:['infra'],yaw:-146,pitch:5,
  where:'肩胛骨冈下窝 → 肱骨大结节中部',note:'先找肩胛骨背面横着的骨脊。骨脊下方这片扇形肌肉向外汇成肌腱，牵拉肱骨外旋。'},
 minor:{title:'小圆肌',ids:[290],names:['minor'],yaw:-128,pitch:-5,
  where:'肩胛骨外侧缘 → 肱骨大结节下部',note:'小圆肌位于冈下肌下方，连到上臂后外侧。它和冈下肌一起外旋，也属于肩袖。'},
 major:{title:'大圆肌',ids:[289],names:['major'],yaw:-110,pitch:-10,
  where:'肩胛骨下角附近 → 肱骨结节间沟内侧唇',note:'大圆肌从肩胛骨背面绕到肱骨前内侧。它帮助内旋，与小圆肌的旋转方向相反，也不属于肩袖。'},
 pec:{title:'胸大肌',ids:[0,28,261],names:['pec'],yaw:-16,pitch:6,center:[-.127,-.035,1.309],span:.334,torso:true,
  where:'锁骨、胸骨和肋软骨等 → 肱骨结节间沟外侧唇',note:'胸大肌的肌束从胸前汇向上臂。它能把上臂拉向身体，也能带动肱骨内旋。这里单独展示旋转分量。'},
 lat:{title:'背阔肌',ids:[127],names:['lat'],yaw:-137,pitch:-5,center:[-.113,.055,1.179],span:.59,torso:true,
  where:'下背部和髂嵴等 → 肱骨结节间沟底',note:'背阔肌的肌腱绕向肱骨前面。虽然肌腹在后背，它仍可帮助内旋。拖动到侧面，观察腋下走向。'},
 ant:{title:'三角肌前束',ids:[29],names:['ant'],yaw:-39,pitch:2,center:[-.188,.02,1.337],span:.252,torso:true,
  where:'锁骨外侧段 → 肱骨三角肌粗隆',note:'前束从锁骨斜向下连到上臂外侧，在一些姿势下可协助内旋。三角肌的旋转作用会随臂位改变。'},
 post:{title:'三角肌后束',ids:[250],names:['post'],yaw:-138,pitch:0,center:[-.188,.055,1.33],span:.252,torso:true,
  where:'肩胛冈 → 肱骨三角肌粗隆',note:'后束盖在冈下肌和小圆肌外面，在一些姿势下可协助外旋。三角肌的旋转作用会随臂位改变。'}
};
const paths={
 play:'M7 4l13 8-13 8z',pause:'M8 5v14M16 5v14',back:'M20 12H4m7-7-7 7 7 7',
 reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',label:'M3 4h9l9 9-8 8-10-10z M8 8h.01',
 orbit:'M20 6v5h-5 M4 18v-5h5 M19.5 10a8 8 0 0 0-14.6-3 M4.5 14a8 8 0 0 0 14.6 3',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14'
};
const icon=id=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="${id==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${id==='pause'?3.5:1.8}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
const button=(key,txt,title='',attrs='')=>`<button type="button" data-sr="${key}" ${title?'title="'+title+'" aria-label="'+title+'"':''} ${attrs}>${txt}</button>`;
const link=(url,txt)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
const papers=`<details class="srSources"><summary>模型说明与参考资料</summary>
<p>演示的是右侧盂肱关节。肩胛骨与躯干固定，屈肘约 90°，前臂指向正前方时记作 0°。为便于比较，两边各演示 40°，不代表正常活动范围或训练目标。真实动作中，肩胛骨也会配合运动，多块肌肉能同时收缩、稳定肱骨头。</p>
<p>彩色只标出当前观察的肌肉。白箭头示意肌肉对肱骨的牵拉方向，圆点示意附着区。弧线表示转动。肌腱包绕、组织变形和旋转轴均作简化，模型没有测量肌肉激活或力的大小。主视图省略部分组织，肩袖特写移开胸廓和浅层肌肉。</p>
<p>${link('https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-and-shoulder-conditioning-program/','AAOS 的内旋与外旋示例（第 8、9 项）')} · ${link('https://www.ncbi.nlm.nih.gov/books/NBK546633/','NCBI 肩胛肱骨肌解剖')} · ${link('https://openstax.org/books/anatomy-and-physiology-2e/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs','OpenStax 肩带和上肢肌肉')} · ${link('https://pubmed.ncbi.nlm.nih.gov/21064160/','Ackland 与 Pandy，2011 年肩关节轴向旋转力臂研究')}。</p>
<p>人体来自 ${link('https://github.com/Z-Anatomy/Models-of-human-anatomy','Z-Anatomy 2023')}，作者 Kousaku Okubo、Gauthier Kervyn。原始数据 ${link('https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html','BodyParts3D © The Database Center for Life Science（CC BY 4.0）')}。Forma 筛选并调整网格，制作骨骼运动、肌腱形变、纤维纹理、标注与动画。模型、动画和专用阅读器依 ${link('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')} 共享。</p></details>`;
// Synchronized plan views of two simplified lines of action. The viewer
// looks down the right humeral axis. Medial is to the right in BOTH views.
function forceDiagram(i){
 const color=directions[i].color,id='srDiagram'+i,dy=i?-1:1;
 return `<figure style="--force:${color}">
 <figcaption>${i?'外旋 · 从转轴后方拉':'内旋 · 从转轴前方拉'}</figcaption>
 <svg viewBox="0 0 422 227" role="img" aria-label="${i?'从上方看，冈下肌和小圆肌从转轴的背侧拉向肩胛骨，肱骨顺时针转。':'从上方看，肩胛下肌从转轴的胸侧拉向肩胛骨，肱骨逆时针转。'}">
  <defs>
   <radialGradient id="${id}Bone" cx=".32" cy=".25" r=".85"><stop stop-color="#fff6e4"/><stop offset="1" stop-color="#e3c596"/></radialGradient>
   <linearGradient id="${id}Blade" x2="0" y2="1"><stop stop-color="#fffdf8"/><stop offset="1" stop-color="#e2ddcf"/></linearGradient>
  </defs>
  <g fill="#586b81" font-size="14" text-anchor="middle"><text x="109" y="23">后 · 背侧</text><text x="109" y="213">前 · 胸侧</text></g>
  <path d="M150 85 Q175 108 154 140 Q175 137 190 130 C237 112 306 103 373 75 Q381 70 373 64 Q344 53 308 61 L199 87 Q182 94 165 80 Q146 67 150 85Z" fill="url(#${id}Blade)" stroke="#c2b9a5" stroke-width="1.5"/>
  <text x="257" y="99" font-size="15" fill="#635943" text-anchor="middle" transform="rotate(-13 257 99)">肩胛骨</text>
  <circle cx="109" cy="112" r="47" fill="url(#${id}Bone)" stroke="#c4a774" stroke-width="1.7"/>
  <circle cx="109" cy="112" r="5" fill="#24394c" stroke="white" stroke-width="1.8"/>
  <text x="109" y="${i?137:98}" fill="#56452d" font-size="16" font-weight="600" text-anchor="middle">肱骨</text>
  <path d="M62 112H101" stroke="#746142" stroke-dasharray="3 4" stroke-width="1.6"/>
  <g class="srForceRadius"><path d="M65 112H99" stroke="#304861" stroke-width="3" stroke-linecap="round"/><circle cx="62" cy="112" r="4" fill="#304861"/></g>
  <g class="srForceDir" fill="none" stroke="${color}" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" transform="translate(109 112) scale(1 ${dy})">
   <path d="M-58-28 A65 65 0 0 0 -49 43 M-61 40 L-49 43 L-50 31"/>
  </g>
  <path class="srForceBand" fill="${color}" opacity=".19"/>
  <path class="srForceLine" stroke="${color}" stroke-width="4.1" stroke-linecap="round"/>
  <path class="srForceHead" d="M-10-6 L0 0 L-10 6" stroke="${color}" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle class="srForceDot" fill="${color}" r="5.8" stroke="white" stroke-width="2"/>
  <g font-size="17" font-weight="600" text-anchor="middle" fill="${color}">
   <text x="298" y="${i?26:171}">${i?'冈下肌和小圆肌':'肩胛下肌'}</text>
  </g>
 </svg>
 </figure>`
}
const comparison=`<section class="srForce">
 <h2>都往肩胛骨拉，为什么转向相反？</h2>
 <p>从上往下看右肩，圆心是肱骨转轴。两幅图的右侧都朝向身体中线。留意彩色箭头从转轴哪一侧经过，再看圆周上的深色标记。</p>
 <div class="srForcePair">${forceDiagram(0)}${forceDiagram(1)}</div>
 <small>俯视简图把肌肉的牵拉方向画成直线。两幅图同步比较相同幅度的内旋和外旋，回位时暂时隐藏拉力箭头。</small>
</section>`;
function updateForce(el,value,returning){
 el.dataset.returning=String(returning);
 el.querySelectorAll('figure').forEach((fig,i)=>{
  const get=name=>fig.querySelector('.srForce'+name);
  const a=value*radians,rx=109+47*Math.sin(a),ry=112+(i?-47:47)*Math.cos(a);
  const tx=325,ty=i?45:111;
  const x=rx+.73*(tx-rx),y=ry+.73*(ty-ry);
  get('Radius').setAttribute('transform','rotate('+(i?value:-value)+' 109 112)');
  const edge=i?' Q236 31 335 35 L359 60 Q339 55 308 61 L199 87 Q183 93 165 80 Z':
   ' Q161 143 190 130 C237 112 306 103 373 75 L355 110 Q273 135 205 143 Z';
  get('Band').setAttribute('d','M'+rx+' '+ry+edge);
  get('Dot').setAttribute('cx',rx);get('Dot').setAttribute('cy',ry);
  get('Line').setAttribute('d','M'+rx+' '+ry+' L'+x+' '+y);
  get('Head').setAttribute('transform','translate('+x+' '+y+') rotate('+Math.atan2(ty-ry,tx-rx)/radians+')')
 })
}

let active=null;
function page(solo=false){
 requestAnimationFrame(()=>mount(solo));
 const stage=(name,title,tools)=>`<section class="srPane sr-${name}"><div class="srPaneHead"><h2>${title}</h2><div>${tools}</div></div>
  <div class="srViewport"><canvas class="srModel" aria-label="${name==='body'?'右臂和胸廓':'右肩局部'}，拖动或用方向键旋转，双指或加减号缩放" tabindex="0"></canvas>
  <canvas class="srOverlay" aria-hidden="true"></canvas></div></section>`;
 return `<article id="srLesson" data-dir="0" aria-label="肩关节旋转演示">
  <header class="srHeader"><div class="srName">${solo?'<span class="srLogo"><svg viewBox="0 0 35 32" aria-hidden="true"><path d="M10 2H35L30.5 9H5.5ZM3.6 12H27L22.5 19H14L7.3 30H0L6.5 19H0Z" fill="#285BFF"/></svg>Forma</span>':'<a class="srBack" href="#anatomy">'+icon('back')+'3D 解剖</a>'}<h1>肩关节内旋与外旋</h1></div>
   <div class="srChoices" role="group" aria-label="选择旋转方向">${button('in','内旋')+button('out','外旋')+button('auto',icon('orbit')+'交替演示','交替演示内旋和外旋')}</div>
  </header>
  <div class="srSheet">
   <div class="srStory"><strong data-field="direction"></strong><span data-field="tip"></span><i></i><span class="srGuide">右肩 · 屈肘 90°</span><span class="srHint">拖动模型换视角</span></div>
   <div class="srStage">
    ${stage('body','<b>01</b> 看前臂',button('oblique','斜前方')+button('top','俯视'))}
    ${stage('detail','<b>02</b> <span data-field="group"></span>',button('face','肋骨面')+button('rear','背面')+button('reset',icon('reset'),'重置两个视角'))}
    <div class="srLoad" role="status">正在载入右肩模型…</div>
   </div>
   <div class="srTransport">
    ${button('play',icon('pause'),'暂停')}
    <div class="srTimeline"><div class="srCaption"><span data-field="phase"></span><output data-field="angle"></output></div><input type="range" min="0" max="40" step=".1" value="0" aria-label="转动角度"></div>
    ${button('slow','0.5×','半速播放')+button('labels',icon('label'),'显示或隐藏标注')}
   </div>
  </div>
  <div class="srRead">
   <section class="srText"><h2 data-field="where"></h2><p data-field="note"></p><div class="srChips" role="group" aria-label="选择观察的肌肉"></div></section>
   <section class="srKey"><h2>怎么看这两幅图</h2>
   <div><i class="srArc"></i><p>上臂骨绕长轴转，肘留在原处。前臂像指针，向腹部转是内旋，向外打开是外旋。</p></div>
   <div><i class="srPull"></i><p>白箭头表示肌肉牵拉肱骨的方向。颜色用来辨认肌肉，深浅不表示用力大小。</p></div></section>
  </div>
  ${comparison}${papers}</article>`
}

// Camera-matched overlays. All paths use the same projection as the 3D pass.
function annotations(v,a,p,angle){
 const c=v.overlay,w=v.width,h=v.height;
 const dpr=c.width/w,g=c.getContext('2d');
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 if(!a.show)return;
 const cam=v.cam,{x,y,z,d}=GL.basis(cam);
 const project=world=>{
  const rel=sum(world,cam.center,-1),s=h/cam.span/(1-dot(rel,z)/d);
  return [w*.5+s*dot(x,rel),h*.5-s*dot(y,rel)]
 };
 const dir=directions[a.dir],color=dir.color,k=clamp(Math.min(w/485,h/350),.78,1.23);
 const inside=([u,v])=>u>4&&v>4&&u<w-4&&v<h-4;
 g.lineCap='round';g.lineJoin='round';
 const line=(pts,stroke,l=1,dash=[])=>{
  g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);
  g.strokeStyle=stroke;g.lineWidth=l*k;g.setLineDash(dash.map(n=>n*k));g.stroke();g.setLineDash([])
 };
 const pin=(pos,r,fill,stroke='#fff',lw=1.7)=>{
  g.beginPath();g.arc(...pos,r*k,0,Math.PI*2);g.fillStyle=fill;g.fill();
  if(lw){g.lineWidth=lw*k;g.strokeStyle=stroke;g.stroke()}
 };
 const arrow=(pts,col,l=3,edge='#ffffffda',tip=9)=>{
  const to=pts.at(-1),from=pts.at(-2),beta=Math.atan2(to[1]-from[1],to[0]-from[0]);
  const head=b=>[to[0]-tip*k*Math.cos(beta+b),to[1]-tip*k*Math.sin(beta+b)];
  const wings=[head(.53),to,head(-.53)];
  line(pts,edge,l+2.5);line(wings,edge,l+2.5);line(pts,col,l);line(wings,col,l)
 };
 const boxes=[];
 const tag=(txt,pt,tx,ty,col=ink,fill=false)=>{
  if(!inside(pt))return;
  const font=Math.max(12,14*k);
  g.font='620 '+font+'px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif';
  const bw=Math.ceil(g.measureText(txt).width)+20*k,bh=font+12*k;
  const left=clamp(tx*w-bw/2,6,w-6-bw);
  let cy=clamp(ty*h,bh/2+6,h-bh/2-6);
  for(const b of boxes)if(b.l<left+bw+4&&b.l+b.w+4>left&&Math.abs(b.y-cy)<bh+6)cy=b.y+(b.y+1.5*bh+14<h?1:-1)*(bh+6);
  if(cy>h-bh/2||cy<bh/2)return;
  boxes.push({l:left,y:cy,w:bw});
  const end=pt[0]<left+bw*.5?left:left+bw,mid=[end+(pt[0]<end?-1:1)*12*k,cy];
  const lead=[pt,mid,[end,cy]];
  line(lead,'#ffffffd9',3.6);line(lead,col,1.3);pin(pt,3.8,col);
  g.beginPath();g.roundRect(left,cy-bh/2,bw,bh,6*k);g.fillStyle=fill?col:'#fffffff7';
  g.save();g.shadowColor='#1530501a';g.shadowBlur=7*k;g.shadowOffsetY=2*k;g.fill();g.restore();
  g.lineWidth=.8;g.strokeStyle=fill?col:'#dce3e9';g.stroke();
  g.textAlign='center';g.textBaseline='middle';g.fillStyle=fill?'white':col;g.fillText(txt,left+bw/2,cy+1*k)
 };
 const arc=(start,end,radius,center,n=34)=>Array.from({length:n+1},(_,i)=>project(sum(center,rot(turn(start+(end-start)*i/n),[0,-radius,0]))));
 if(!v.detail){
  const start=project(E),end=project(S),wrist=project(p.hand(W0)),neutral=project(sum(E,[0,-.25,0]));
  if(a.phase!=='turn'&&a.phase!=='settled'){
   const path=arc(0,dir.sign*40,.252,E);
   g.beginPath();g.moveTo(...start);for(const pt of path)g.lineTo(...pt);g.closePath();g.fillStyle=color+'17';g.fill();
   line([start,neutral],'#ffffffc7',3.7);line([start,neutral],'#556a84',1.6,[4,4]);
   line(path,color+'b0',2.25,[3.5,4.5]);
   if(Math.abs(angle)>1)line(arc(0,angle,.252,E),color,3);
   pin(neutral,3.3,'#fff','#657993',1.4);
   pin(wrist,6.1,color)
  }
  if(Math.abs(cam.pitch)<75){
   line([start,end],'#ffffffaa',4);line([start,end],ink,1.7,[5,5]);
   pin(end,5.2,'#fff',color,2.6);
   tag('肱骨长轴',sum(start,sum(end,start,-1),.59),.14,.29);
   tag('肘',start,.13,.55)
  }else{
   tag('肘',start,.14,.32)
  }
  pin(start,4.3,ink);
  if(a.phase==='turn'||a.phase==='settled')return;
  const ref=arc(-5*dir.sign,54*dir.sign,.179,E);
  if(a.phase!=='return')arrow(ref,color,3,'#ffffffea',10);
  else arrow(ref.reverse(),'#536b81',2.6);
 }else{
  if(a.phase==='turn')return;
  const cfg=info[a.key],scap=!cfg.torso;
  // If the viewer moves away from the teaching angle, only mark surfaces
  // actually visible in the depth-tested mesh ID buffer.
  if(!v.standard){
   if(v.pins)for(const [i,rec] of v.pins){
    const m=a.model.meshes[i],name=cfg.names[cfg.ids.indexOf(m.k)]||cfg.names[0];
    if(rec.n<50||!['muscle','arm','blade'].includes(m.group))continue;
    if(m.group==='muscle'&&m.k!==cfg.ids[0]&&a.key==='pec')continue;
    const mark=[rec.u*w,rec.v*h],x=rec.u<.5?.125:.875;
    if(m.group==='muscle')tag(labels[name][0],mark,x,name==='minor'?.56:.14,labels[name][4],true);
    else tag(m.group==='arm'?'肱骨':'肩胛骨',mark,x,.84)
   }
   return
  }
  const front=dot(z,[.57,-.82,0])>0;
  const anchor=p.arm([-.229,.028,1.282]),arm=project(anchor);
  const wouldSee=a.key==='sub'?front:['pair','infra','minor','post','lat'].includes(a.key)?!front:a.key==='major'?z[0]<-.28:z[1]<0;
  if(scap){
   const other=project(a.key==='major'?[-.1,.112,1.342]:[-.118,.116,1.267]);
   tag('肩胛骨',other,other[0]<w/2?.14:.86,.87);
   tag('肱骨',arm,arm[0]<w/2?.105:.895,.89);
  }
  // The near side of a ring around the moving bone, oriented in camera space.
  if(!cfg.torso&&a.phase!=='settled'){
   const axisZ=1.299;
   const middle=cam.yaw;
   const ring=arc(middle-92,middle+92,.031,[S[0],S[1],axisZ]);
   if(a.phase==='return'?a.dir===0:a.dir===1)ring.reverse();
   if(Math.abs(cam.pitch)<15)ring.forEach((pt,j)=>pt[1]+=k*11*Math.sin(j*Math.PI/(ring.length-1)));
   arrow(ring,a.phase==='return'?'#506980':color,3.15,'#fff',10);
   const theta=angle+(front?0:-152);
   const pos=project(sum([S[0],S[1],axisZ],rot(turn(theta),[0,-.032,0])));
   if(Math.abs(cam.pitch)<15)pos[1]+=11*k*Math.cos((theta-middle)*radians);
   if(Math.cos((theta-middle)*radians)>0)pin(pos,4,color)
  }
  if(!wouldSee)return;
  for(const name of cfg.names){
   const [txt,origin,insertion,along,tone]=labels[name];
   const start=project(p.arm(insertion)),to=project(along);
   const length=Math.hypot(...sum(to,start,-1));
   if(length>22&&a.phase!=='return'&&a.phase!=='settled'){
    const mid=sum(start,sum(to,start,-1),.78);
    arrow([start,mid],'#fff',2.8,'#182b456e',8.5);
    pin(start,4.8,'#fff',tone,1.6)
   }
   const marker=project(origin), isLower=name==='minor';
   const tx=scap?(isLower?.875:front?.84:.155):marker[0]<w*.5?.16:.84;
   const ty=scap&&isLower?.555:name==='lat'?.73:scap?.145:.21;
   tag(txt,marker,tx,ty,tone,true)
  }
 }
}
const duration=5500,turnTime=.285,smooth=t=>(1-Math.cos(clamp(t,0,1)*Math.PI))/2;
function sample(t){
 if(t<.08)return [0,'ready'];
 if(t<.50)return [40*smooth((t-.08)/.42),'go'];
 if(t<.66)return [40,'hold'];
 if(t<.94)return [40*(1-smooth((t-.66)/.28)),'return'];
 return [0,'settled']
}
function held(t){return t===0?0:.08+.42*Math.acos(1-t/20)/Math.PI}
const text=(a,k,str)=>{if(a.fields[k].textContent!==str)a.fields[k].textContent=str};
const find=(a,k)=>a.el.querySelector('[data-sr="'+k+'"]');
function press(a,k,on){find(a,k).setAttribute('aria-pressed',String(on))}
function updateControls(a){
 const play=find(a,'play'),title=a.play?'暂停':'播放';
 play.innerHTML=icon(a.play?'pause':'play');play.title=title;play.setAttribute('aria-label',title);
 press(a,'slow',a.slow);press(a,'labels',a.show);press(a,'auto',a.auto);
 press(a,'in',a.dir===0);press(a,'out',a.dir===1);
 for(const [k,v] of [['oblique',0],['top',0],['face',1],['rear',1]])press(a,k,a.views[v].preset===k)
}
function setView(v,preset,cfg){
 v.preset=preset;v.zoom=1;v.pins=null;
 if(!v.detail){
  v.cam=preset==='top'?{yaw:0,pitch:88,center:[-.157,-.14,1.19]}:{yaw:-12,pitch:36,center:[-.145,-.068,1.22]};
 }else{
  const isDefault=preset==='focus';
  if(isDefault)v.preset=cfg.torso||cfg===info.major?'focus':cfg===info.sub?'face':'rear';
  v.standard=isDefault||preset==='face'&&cfg===info.sub||preset==='rear'&&cfg===info.pair;
  v.cam={yaw:isDefault?cfg.yaw:preset==='face'?35:-145,pitch:isDefault?cfg.pitch:5,center:cfg.center||[-.139,.064,1.337]}
 }
}
function setMuscle(a,key){
 a.key=key;
 const dir=directions[a.dir],cfg=info[key];
 a.el.dataset.dir=a.dir;
 text(a,'direction',dir.label);text(a,'tip',dir.tip);
 text(a,'group',cfg.title);text(a,'where',cfg.where);text(a,'note',cfg.note);
 setView(a.views[1],'focus',cfg);
 const menu=a.el.querySelector('.srChips');
 if(menu.dataset.side!==String(a.dir)){
  menu.dataset.side=a.dir;
  menu.innerHTML=dir.items.map(k=>button('muscle-'+k,k==='pair'?'两肌同看':info[k].title)).join('')
 }
 dir.items.forEach(k=>press(a,'muscle-'+k,k===key));
 for(const v of a.views){
  v.hidden=new Set();v.turnHidden=new Set();
  for(const m of a.model.meshes){
   if(m.group==='muscle'?!cfg.ids.includes(m.k):v.detail&&(m.group==='forearm'||(!cfg.torso&&m.group==='thorax')))v.hidden.add(m.i);
   if(m.group==='muscle'?![269,110,290].includes(m.k):v.detail&&(m.group==='forearm'||m.group==='thorax'))v.turnHidden.add(m.i)
  }
 }
 updateControls(a)
}
function render(a,fast=false){
 const turning=a.t>=1;
 const [value,phase]=turning?[0,'turn']:sample(a.t),angle=value*directions[a.dir].sign,p=pose(angle);
 const dir=directions[a.dir];
 const returning=phase==='return'||phase==='settled';
 text(a,'direction',turning?'换面':returning?'回位':dir.label);
 text(a,'tip',turning?(a.dir?'从背面转到肋骨面':'从肋骨面转到背面'):returning?'前臂回到正前方':dir.tip);
 text(a,'group',turning?'肩袖前后对照':info[a.key].title);
 updateForce(a.force,value,returning);
 a.phase=phase;
 a.input.value=value;
 text(a,'angle',Math.round(value)+'°');
 const label=directions[a.dir].label;
 text(a,'phase',turning?'中立位 · 切换视角':phase==='ready'||phase==='settled'?'中立位 · 前臂朝前':phase==='return'?'回到中立位':label+(phase==='hold'?' · 示意终点':'中'));
 a.input.setAttribute('aria-valuetext',label+Math.round(value)+' 度');
 a.el.dataset.phase=phase;
 for(const v of a.views){
  const w=v.canvas.clientWidth,h=v.canvas.clientHeight;if(!w||!h)continue;
  v.width=w;v.height=h;
  const density=clamp(devicePixelRatio||1,1.65,2.5);
  const ow=Math.round(density*w),oh=Math.round(density*h);
  if(v.overlay.width!==ow||v.overlay.height!==oh){v.overlay.width=ow;v.overlay.height=oh}
  const base=info[a.key].span||.222;
  v.cam.span=(v.detail?Math.max(base,base*1.34*h/w):v.preset==='top'?Math.max(.739,.846*h/w):Math.max(.705,.826*h/w))/v.zoom;
  const cam=turning&&v.detail?{...v.cam,yaw:(a.dir?-145:35)-dir.sign*180*smooth((a.t-1)/turnTime),pitch:4}:v.cam;
  v.engine.render(v.asset,cam,{hidden:turning?v.turnHidden:v.hidden,selected:-1,mode:'normal',pose:p,density},fast);
  if(v.detail&&!v.standard&&!turning&&!fast)v.pins=v.engine.scan();
  annotations(v,a,p,angle)
 }
}
function tick(a,now){
 if(a!==active||!a.play)return;
 if(!a.previous||document.hidden)a.previous=now;
 const dt=now-a.previous;
 if(dt>=1000/32){
  a.previous=now;
  a.t+=Math.min(dt,140)/duration*(a.slow?.5:1);
  const period=a.auto&&!a.reduce?1+turnTime:1;
  if(a.t>=period){
   a.t%=period;
   if(a.auto){a.dir=1-a.dir;setMuscle(a,directions[a.dir].items[0])}
  }
  const phase=sample(a.t)[1];
  if(a.phase!==phase||phase==='go'||phase==='return'||a.t>=1)render(a,true)
 }
 a.frame=requestAnimationFrame(t=>tick(a,t))
}
function playback(a,on){
 cancelAnimationFrame(a.frame);a.play=on;a.previous=0;
 updateControls(a);render(a);
 if(on)a.frame=requestAnimationFrame(t=>tick(a,t))
}
function action(a,k){
 const [body,detail]=a.views;
 const cfg=info[a.key];
 if(a.t>=1&&!['play','slow','labels'].includes(k))a.t=0;
 switch(k){
 case 'in':case 'out':
  a.dir=Number(k==='out');a.auto=false;
  setMuscle(a,directions[a.dir].items[0]);if(a.play)a.t=0;break;
 case 'auto':
  a.auto=!a.play||!a.auto;if(a.auto){a.t=0;setMuscle(a,directions[a.dir].items[0]);a.play=true}break;
 case 'play':a.play=!a.play;break;
 case 'labels':a.show=!a.show;break;
 case 'slow':a.slow=!a.slow;break;
 case 'face':case 'rear':a.auto=false;setView(detail,k,cfg);break;
 case 'reset':setView(body,'oblique');setView(detail,'focus',cfg);break;
 case 'oblique':case 'top':setView(body,k);break;
 default:
  if(!k.startsWith('muscle-'))return;
  a.auto=false;setMuscle(a,k.slice(7))
 }
 playback(a,a.play)
}
function gestures(v,a){
 const el=v.canvas,points=new Map(),opts={signal:a.events.signal};
 let start=null;
 const measure=()=>{
  const p=[...points.values()];
  if(!p.length)return null;
  return p.length===1?{x:p[0][0],y:p[0][1]}:{size:Math.max(1,Math.hypot(...sum(p[0],p[1],-1)))}
 };
 const orbit=(dx,dy)=>{
  if(v.detail){a.auto=false;if(a.t>=1)a.t=0;v.standard=false;v.pins=null}
  v.cam.yaw-=dx;v.cam.pitch=clamp(v.cam.pitch+dy,-80,89);v.preset='free';
  updateControls(a)
 };
 function zoom(s){v.zoom=clamp(v.zoom*s,.6,2.5)}
 el.addEventListener('pointerdown',e=>{
  el.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);start=measure()
 },opts);
 el.addEventListener('pointermove',e=>{
  if(!points.has(e.pointerId))return;
  points.set(e.pointerId,[e.clientX,e.clientY]);const next=measure();
  if(start.size&&next.size)zoom(next.size/start.size);
  else orbit((next.x-start.x)*.52,(next.y-start.y)*.44);
  start=next;render(a,true)
 },opts);
 el.addEventListener('lostpointercapture',e=>{points.delete(e.pointerId);start=measure();render(a)},opts);
 el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001));render(a)},{...opts,passive:false});
 el.addEventListener('dblclick',()=>{setView(v,v.detail?'focus':'oblique',info[a.key]);updateControls(a);render(a)},opts);
 el.addEventListener('keydown',e=>{
  const delta={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,8],ArrowDown:[0,-8]}[e.key];
  if(delta)orbit(...delta);
  else if(['+','=','-'].includes(e.key))zoom(e.key==='-'?.9:1.1);
  else return;
  e.preventDefault();render(a)
 },opts)
}
function release(){
 if(!active)return;
 const a=active;active=null;
 a.events.abort();cancelAnimationFrame(a.frame);a.resize?.disconnect();
 for(const v of a.views)v.engine?.dispose()
}
async function mount(solo){
 const el=document.getElementById('srLesson');if(!el||active?.el===el)return;
 release();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const a=active={el,reduce,dir:0,key:'sub',t:reduce?.37:0,events:new AbortController(),frame:0,slow:false,auto:true,show:true,play:!reduce,views:[],
  force:el.querySelector('.srForce'),input:el.querySelector('input'),fields:Object.fromEntries([...el.querySelectorAll('[data-field]')].map(n=>[n.dataset.field,n]))};
 const loading=el.querySelector('.srLoad');
 try{
  const model=await (solo?GL.read('shoulder'):Volume.loadModel('body'));
  if(active!==a||!el.isConnected)return;
  a.model=selectBody(model);
  const opts={signal:a.events.signal};
  for(const canvas of el.querySelectorAll('.srModel')){
   const v={canvas,detail:a.views.length===1,overlay:canvas.nextElementSibling};
   a.views.push(v);v.engine=GL.make(canvas,rig);
   v.asset=v.engine.upload(a.model);gestures(v,a);
   canvas.addEventListener('webglcontextlost',()=>{
    if(active!==a)return;
    loading.hidden=false;loading.textContent='图形上下文已中断，请重新载入页面。';release()
   },opts)
  }
  setView(a.views[0],'oblique');setMuscle(a,'sub');
  el.addEventListener('click',e=>{const key=e.target.closest('[data-sr]')?.dataset.sr;if(key)action(a,key)},opts);
  a.input.addEventListener('input',()=>{a.t=held(+a.input.value);playback(a,false)},opts);
  document.addEventListener('visibilitychange',()=>a.previous=0,opts);
  a.resize=new ResizeObserver(()=>{if(active===a)render(a)});a.views.forEach(v=>a.resize.observe(v.canvas));
  playback(a,a.play);loading.hidden=true;el.dataset.ready='yes'
 }catch(err){
  if(active!==a)return;
  console.warn('Shoulder viewer',err);
  loading.textContent='3D 模型未能载入。请用支持 WebGL 2 和 gzip 解压的浏览器打开完整文件。';
  el.querySelectorAll('button,input').forEach(el=>el.disabled=true);
  release()
 }
}
// Deterministic position on one stroke and the following camera change.
// The silent animation exporter uses exactly the interactive geometry.
function seek(direction,seconds){
 const a=active;
 if(!a||!a.model)throw Error('Shoulder model unavailable');
 const key=directions[direction].items[0];
 if(a.dir!==direction||a.key!==key){a.dir=direction;setMuscle(a,key)}
 a.t=clamp(seconds*1000/duration,0,1+turnTime);
 playback(a,false)
}
return {page,release,kind,seek}
})();

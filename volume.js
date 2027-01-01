'use strict';
// Forma · anatomical exploration in real space. CC BY-SA 4.0. Attribution in credits().
const Volume=(()=>{
const GL=AnatomyGL,{names,tours}=Dissection;
const icons={
 window:'M20 12a8 8 0 1 1-8-8m0 0v3m0 10v3M4 12h3m10 0h3m-5-3 6-6m-5 0h5v5M12 10a2 2 0 1 0 .01 4 2 2 0 1 0-.01-4',
 cube:'M12 2 3.4 7v10L12 22l8.6-5V7L12 2ZM3.4 7l8.6 5 8.6-5M12 12v10M7.7 4.5l8.6 5',
 pin:'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 orbit:'M5 8.4C2.5 9.4 1.5 10.7 1.5 12c0 2.6 4.7 4.7 10.5 4.7S22.5 14.6 22.5 12c0-1.4-1.2-2.8-4.3-3.8M5 5.4v3.3H1.8M15.6 20.7c2.6-4.1 2.1-11-1.3-15.9-1.8-2.6-4.1-3.2-5.5-1.6-2.2 2.3-2.5 8-.2 13.1.9 2.4 2.2 4 3.6 4.9',
 labels:'M11 5H4v7l8 8a2 2 0 0 0 3 0l4.7-4.7a2 2 0 0 0 0-3ZM9 9a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 reveal:'M4 5h16M4 19h16M7 2l-3 3 3 3M17 16l3 3-3 3M7 12h10',
 solo:'M14 5h6v6M4 13v6h6m4 0h6v-5M4 10V5h6M12 8.7 15.3 12 12 15.3 8.7 12Z',
 undo:'M9 4 3 10l6 6M4 10h9a7 7 0 0 1 7 7v2',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
 restore:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
 eye:'M2 12q10-16 20 0-10 16-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 hide:'M2 2l20 20M5.4 7.2A15.6 15.6 0 0 0 2 12q6 9 14 6M9 5.4Q16 3 22 12a18 18 0 0 1-3 4M10 10a3 3 0 0 0 4 4',
 exit:'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6'
};
const icon=(id,n=18)=>icons[id]?'<svg class="icon" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.72" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+icons[id]+'"/></svg>':I(id,n);
const tool=(id,label,action,k='',on)=>btn(icon(id),action,k,'avIcon'+(on?' chosen':''),'title="'+label+'" aria-label="'+label+'"'+(on!=null?' aria-pressed="'+on+'"':''));
const chip=(html,action,id,on,cl='avSegment')=>btn(html,action,id,cl+(on?' chosen':''),'aria-pressed="'+!!on+'"');
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const norm=v=>(v%360+360)%360;
const heading=a=>['正面','左前','左侧','左后','背面','右后','右侧','右前'][Math.round(norm(a)/45)%8];
const dirNames=[['正面',0],['左侧',90],['背面',180],['右侧',270]];
const sideOf=m=>m.side==='l'?'左':m.side==='r'?'右':'';
const noSide=n=>n.replace(/\.[lr]$/,'');
const boneLabels={
 'Arytenoid cartilage':'杓状软骨','Atlas (C1)':'寰椎 C1','Axis (C2)':'枢椎 C2','Body of sternum':'胸骨体',Calcaneus:'跟骨','Capitate bone':'头状骨',Clavicle:'锁骨',Coccyx:'尾骨','Corniculate cartilage':'小角软骨','Cricoid cartilage':'环状软骨','Cuboid bone':'骰骨','Ethmoid bone':'筛骨',Femur:'股骨',Fibula:'腓骨','Frontal bone':'额骨','Hamate bone':'钩骨','Hip bone':'髋骨',Humerus:'肱骨','Hyoid bone':'舌骨',Incus:'砧骨','Inferior nasal concha bone':'下鼻甲','Intermediate cuneiform bone':'中间楔骨','Lacrimal bone':'泪骨','Lateral cuneiform bone':'外侧楔骨','Lateral process of nasal septal cartilage':'鼻中隔软骨外侧突','Lunate bone':'月骨','Major alar cartilage':'大翼软骨',Malleus:'锤骨',Mandible:'下颌骨','Manubrium of sternum':'胸骨柄',Maxilla:'上颌骨','Medial cuneiform bone':'内侧楔骨','Nasal bone':'鼻骨','Nasal septal cartilage':'鼻中隔软骨','Navicular bone':'足舟骨','Occipital bone':'枕骨','Palatine bone':'腭骨','Parietal bone':'顶骨',Patella:'髌骨','Pisiform bone':'豌豆骨','Scaphoid bone':'舟骨','Sesamoid bones of foot':'足籽骨','Sphenoid bone':'蝶骨',Radius:'桡骨',Sacrum:'骶骨',Scapula:'肩胛骨','Sinus of frontal bone':'额窦','Sinus of sphenoid bone':'蝶窦',Stapes:'镫骨',Talus:'距骨','Temporal bone':'颞骨','Thyroid cartilage':'甲状软骨',Tibia:'胫骨','Trapezium bone':'大多角骨','Trapezoid bone':'小多角骨','Triquetrum bone':'三角骨',Ulna:'尺骨',Vomer:'犁骨','Xiphoid process':'剑突','Zygomatic bone':'颧骨'
};
function boneTitle(original){
 const n=noSide(original),s=n.toLowerCase();
 if(boneLabels[n])return boneLabels[n];
 const pos=s.match(/vertebra ([ctl])(\d+)/);
 if(pos)return ({c:'颈椎',t:'胸椎',l:'腰椎'})[pos[1]]+' '+pos[1].toUpperCase()+pos[2];
 const ord='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth'.split(' ').findIndex(t=>s.split(' ').includes(t))+1;
 if(s.endsWith(' rib'))return '第'+ord+(s.includes('cartilage')?'肋软骨':'肋骨');
 if(s.includes('metacarpal')||s.includes('metatarsal'))return '第'+ord+(s.includes('carpal')?'掌骨':'跖骨');
 if(s.includes('phalanx'))return '第'+ord+(s.includes('hand')?'指':'趾')+({proximal:'近节',distal:'远节',middle:'中节'})[s.split(' ')[0]]+'骨';
 if(/^(upper|lower)/.test(s))return (s.startsWith('upper')?'上颌':'下颌')+(s.includes('incisor')?(s.includes('lateral')?'侧切牙':'中切牙'):s.includes('canine')?'尖牙':'第'+ord+(s.includes('premolar')?'前磨牙':'磨牙'));
 return n
}
const title=m=>m.k===-1?boneTitle(m.name):names.get(m.k).n;
const english=m=>m.k===-1?noSide(m.name):names.get(m.k).en;
const region=m=>m.k===-1?'骨性参照':depthRegions[names.get(m.k).g][0];
// These calibrated points are on real, consecutive surfaces along each starting line of sight.
const frames=[
 [155,5,.87,[0,.002,1.32],[.04795,.13147,1.33265]],
 [138,7,.43,[.169,.042,1.338],[.20456,.12078,1.36112]],
 [21,5,.5,[.078,-.064,1.321],[.11074,-.11420,1.33255]],
 [15,0,.461,[.246,.016,1.226],[.26801,-.01055,1.16311]],
 [46,5,.54,[.069,-.02,1.081],[.11143,-.04449,1.05964]],
 [162,3,.59,[0,.031,1.134],[.06131,.10202,1.11207]],
 [154,6,.498,[.056,.032,.845],[.12454,.08603,.89521]],
 [14,-2,.641,[.096,.002,.615],[.11901,-.06104,.592]],
 [168,0,.561,[.088,.049,.303],[.09216,.11211,.35224]]
];
const guidePaths=['scapula','shoulder','chest','arm','abdomen','back','hip','thigh','calf'];
function openGuideFromURL(){
 const [slug,view]=location.hash.split('/').slice(location.hash.startsWith('#muscles/')?2:1);
 const i=guidePaths.indexOf(slug);
 if(i===-1){
  if(s.route){s={...defaults(),selected:findMesh(views[0].ids[0]).i};snapshots=[]}
  return
 }
 const [yaw,pitch,span,center,point]=frames[i],keys=tours[i][2];
 const selected=findMesh(keys[0]);
 s={...defaults(),route:slug,overview:null,cam:{yaw,pitch,span,center:center.slice()},selected:selected.i,tour:i,anchor:point};
 snapshots=[];
 if(view==='window'){
  const [u,v]=project(point,s.cam,active.aspect);
  s.lens={u,v,size:.175,n:1}
 }else if(view==='bones'){
  const m=findMesh(keys[1]);
  s.anchor=null;s.selected=m.i;s.mode='solo';
  s.cam=findArea(m);s.cam.span=Math.min(.96,s.cam.span*1.18)
 }
 if(view==='window'||view==='bones')active.openAttachment=findMesh(keys[1]).i
}
// Each overview highlights both sides. Layer controls always operate on the indicated single part.
const views=[
 ['胸部','胸大肌','Pectoralis major',[261,28,0],12,.944,1.267],
 ['肩部','三角肌','Deltoid',[29,9,250],32,.78,1.345],
 ['背部','背阔肌','Latissimus dorsi',[127],168,1.025,1.228],
 ['手臂','肱二头肌','Biceps brachii',[137,238],7,.87,1.173],
 ['腹部','腹直肌','Rectus abdominis',[217],8,.67,1.103],
 ['臀部','臀大肌','Gluteus maximus',[86],159,.71,.864],
 ['大腿','股四头肌','Quadriceps femoris',[218,309,310,308],10,.77,.63],
 ['小腿','腓肠肌','Gastrocnemius',[151,124],166,.67,.318]
].map(([label,title,en,ids,yaw,span,z])=>({label,title,en,ids,keys:new Set(ids),pose:()=>({yaw,pitch:2,span,center:[0,0,z]})}));
const start=()=>views[0].pose();
const defaults=()=>({cam:start(),selected:-1,hidden:new Set(),mode:'normal',fascia:false,labels:true,pan:false,lens:null,tour:-1,anchor:frames[2][4],overview:0,full:false});
let s=defaults(),snapshots=[],active=null,pending=null;
const models=new Map();
const loadModel=key=>{
 if(!models.has(key))models.set(key,GL.read(key).catch(err=>{models.delete(key);throw err}));
 return models.get(key)
};
const mesh=i=>active?.model?.meshes[i];
const findMesh=(k,side='l')=>active.model.meshes.find(m=>m.k===k&&m.side===side)||active.model.meshes.find(m=>m.k===k);
// Bone landmarks for the 20 guided entries. Highlight complete reference bones only.
const bodyBones={
 45:['肩胛骨','T4-12'],221:['肩胛骨','T2-5'],250:['肩胛骨','肱骨'],110:['肩胛骨','肱骨'],
 261:['肱骨','胸骨柄','胸骨体','肋软骨2-6'],195:['肩胛骨','肋3-5'],137:['肩胛骨','桡骨'],23:['肱骨','尺骨'],
 66:['髋骨','肋5-12'],112:['髋骨','肋10-12'],301:['髋骨','肋软骨7-10'],
 127:['肱骨','髋骨','T7-12','肋9-12'],236:['T11-12','L1-2','肋9-12'],
 86:['髋骨','股骨','骶骨','尾骨'],87:['髋骨','股骨'],88:['髋骨','股骨'],
 218:['髋骨','髌骨','胫骨'],308:['股骨','髌骨','胫骨'],151:['股骨','跟骨'],240:['胫骨','腓骨','跟骨']
};
function compareBones(){
 const a=active,m=mesh(s.selected);
 if(s.mode!=='solo'||!bodyBones[m.k])return null;
 if(!a.bony)a.bony=new Map();
 if(a.bony.has(m.i))return a.bony.get(m.i);
 const wanted=new Set();
 for(const key of bodyBones[m.k]){
  const parts=key.match(/^([^0-9]+)(\d+)-(\d+)$/);
  if(!parts){wanted.add(key);continue}
  const [,group,lo,hi]=parts;
  for(let j=+lo;j<=+hi;j++)wanted.add(group==='肋'?'第'+j+'肋骨':group==='肋软骨'?'第'+j+'肋软骨':(group==='T'?'胸椎 T':'腰椎 L')+j)
 }
 const ids=new Set(a.model.meshes.filter(b=>b.k===-1&&(!b.side||b.side===m.side)&&wanted.has(title(b))).map(b=>b.i));
 a.bony.set(m.i,ids);return ids
}
function project(p,cam,aspect){
 const {x,y,z,d}=GL.basis(cam),rel=GL.plus(p,cam.center,-1),unit=cam.span*(1-GL.dot(rel,z)/d);
 return [.5+GL.dot(rel,x)/(unit*aspect),.5-GL.dot(rel,y)/unit]
}
function remember(){
 const {cam,selected,hidden,mode,fascia,tour,anchor,overview}=s;
 snapshots.push({cam:{...cam,center:cam.center.slice()},selected,hidden:new Set(hidden),mode,fascia,tour,anchor,overview,lens:s.lens?{...s.lens}:null});
 if(snapshots.length>45)snapshots.shift()
}
// Fit both the crest of the skull and the soles in the working area above the floating controls.
function fullPose(){
 const h=active.canvas.clientHeight||640;
 const top=18,bottom=s.full?126:72;
 const span=Math.min(3.3,1.78*h/Math.max(h-top-bottom,120));
 return {yaw:s.cam.yaw,pitch:0,span,center:[0,0,.855-(bottom-top)*span/(2*h)],whole:true}
}
function findArea(m){
 const delta={29:20,9:94,250:146,110:151,286:146,290:147,269:24,235:55,133:163,139:159,125:152,152:168,14:151,287:79,185:175,219:188,220:190,257:154,258:150,49:183,324:96,326:0,320:10,319:11,325:15,329:14,331:37};
 const preset={ant:8,ao:39,lat:87,ob:142,post:169};
 const skeletal=/Scapula|Sacrum|Coccyx|Occipital|vertebra/i.test(m.name)?159:/rib|Hip bone|Fibula|Humerus|Clavicle/i.test(m.name)?42:9;
 let yaw=delta[m.k]??(m.k===-1?skeletal:preset[depthRegions[names.get(m.k).g][1]]);
 if(m.side==='r')yaw=-yaw;
 const span=clamp(Math.max(m.dims[2]*1.66,Math.hypot(m.dims[0],m.dims[1])*1.66/active.aspect),.095,.96);
 return {center:m.mid.slice(),yaw,pitch:m.k===286?26:5,span}
}
function anchorFor(m,records){
 const r=records.get(m.i);
 if(!r)return null;
 return [r.u,r.v]
}
function sideTag(m,long=false){return sideOf(m)?sideOf(m)+(long?'侧':''):''}
// The dissection window removes the structures intersecting its central ray within a
// circular region only. This is an occlusion comparison, not a histological section.
function windowRadius(){
 return Math.max(38,s.lens.size*Math.min(active.canvas.clientWidth,active.canvas.clientHeight))
}
function windowAt(uv){
 if(!s.lens)return false;
 const a=active;
 return Math.hypot((uv[0]-s.lens.u)*a.canvas.clientWidth,(uv[1]-s.lens.v)*a.canvas.clientHeight)<windowRadius()
}
function aperture(asset){
 const a=active,out=$('#avWindow'),l=s.lens;
 out.hidden=!l;
 if(!l){a.aperture=null;return null}
 const {u,v}=l,r=windowRadius(),uv=[u,v];
 const ray=GL.layers(asset.model,s.cam,a.canvas.clientWidth/a.canvas.clientHeight,uv,s.fascia);
 const hits=ray.filter(h=>!s.hidden.has(h.id));
 const level=clamp(l.n,0,Math.max(0,hits.length-1)),front=hits[level];
 const ids=new Set(hits.slice(0,level).map(t=>t.id));
 const x=u*a.canvas.clientWidth,y=v*a.canvas.clientHeight;
 out.style.left=x+'px';out.style.top=y+'px';
 out.style.width=out.style.height=2*r+'px';
 out.classList.toggle('empty',!front);
 out.classList.toggle('flipX',x+r*.707>a.canvas.clientWidth-46);
 out.classList.toggle('flipY',y+r*.707>a.canvas.clientHeight-80);
 if(front){s.selected=front.id;s.anchor=front.point}
 a.aperture={u,v,r,ids,hits,ray,level,front};
 return a.aperture
}
function closeWindow(restore=true){
 if(!s.lens)return;
 if(restore&&active.aperture?.hits.length){
  const h=active.aperture.hits[0];s.selected=h.id;s.anchor=h.point
 }
 s.lens=null;active.aperture=null
}
actions.avWindow=()=>{
 const a=active;if(!a?.model)return;
 if(a.rotating||a.tween){stop();draw(false)}
 switchMode(()=>{
  if(s.lens){closeWindow();return}
  const pt=a.pin||anchorFor(mesh(s.selected),a.records);
  if(!pt){toast('先选中当前视角下可见的结构');return}
  const hits=GL.layers(a.model,s.cam,a.aspect,pt,s.fascia).filter(h=>!s.hidden.has(h.id));
  const n=hits.findIndex(h=>h.id===s.selected);
  s.mode='normal';
  s.lens={u:pt[0],v:pt[1],size:.175,n:Math.max(1,n)}
 })
};
actions.avDepth=step=>{
 if(!s.lens||!active.aperture)return;
 switchMode(()=>{s.lens.n=clamp(active.aperture.level+Number(step),0,Math.max(0,active.aperture.hits.length-1))})
};
function windowTools(){
 const a=active.aperture;
 return btn('浅一层','avDepth','-1','avSegment',a.level>0?'':'disabled')+
 btn('深一层','avDepth','1','avPrimary',a.level+1<a.hits.length?'':'disabled')+
 btn('关闭圆窗','avWindow','','avSegment')
}
function windowInfo(){
 const a=active.aperture;
 const caption=a.front?(a.ids.size?'窗内移开了'+Array.from(a.ids,t=>title(mesh(t))).join('、'):'窗内显示最浅层'):'将圆心移到模型上';
 return '<div class="avWindowHelp"><b>'+caption+'</b><div>拖动圆窗换位置，拖圆边按钮调大小。拖窗外旋转模型。</div>'+
 '<label>窗径<input aria-label="调节局部窗直径" type="range" min="8" max="38" value="'+Math.round(s.lens.size*100)+'" id="avDiameter"></label></div>'
}
function watched(){
 const a=active;if(!a?.model||!mesh(s.selected))return;
 if(a.aperture){
  a.layers=a.aperture.ray;a.visible=!!a.aperture.front;a.pin=a.visible?[a.aperture.u,a.aperture.v]:null;
  return
 }
 const sel=mesh(s.selected),base=anchorFor(sel,a.records);
 const fixed=s.anchor?project(s.anchor,s.cam,a.aspect):null;
 let uv=fixed&&fixed.every(v=>v>=0&&v<=1)?fixed:base;
 a.layers=[];a.visible=!!base;a.pin=null;
 if(!uv)return;
 let hits=GL.layers(a.model,s.cam,a.aspect,uv,s.fascia);
 if(base&&uv!==base&&hits.find(h=>!s.hidden.has(h.id))?.id!==s.selected&&s.mode==='normal'){
  uv=base;hits=GL.layers(a.model,s.cam,a.aspect,base,s.fascia)
 }
 const index=hits.findIndex(h=>h.id===s.selected);
 a.layers=hits;a.pin=index>=0?uv:base;
 if(index>=0&&s.mode==='normal'&&hits.find(h=>!s.hidden.has(h.id))?.id===s.selected)a.visible=true;
 if(!a.visible)a.pin=null
}
function markLabels(){
 const a=active,host=$('#avPins');if(!host||!a?.records)return;
 host.innerHTML='';if(!s.labels)return;
 const w=a.canvas.clientWidth,h=a.canvas.clientHeight,phone=w<555;
 const placed=[],selected=mesh(s.selected),box=host.getBoundingClientRect();
 const obstacles=$$('#avFrame .avGlass,.avCorner,.avOrientation,.avTop').map(el=>el.getBoundingClientRect())
   .filter(r=>r.width&&r.height&&r.right>box.left&&r.left<box.right)
   .map(r=>[r.left-box.left-8,r.top-box.top-8,r.right-box.left+8,r.bottom-box.top+8]);
 function place(m,uv,picked,flip=false){
  let x=uv[0]*w,y=uv[1]*h;
  if(y<22||y>h-33||x<4||x>w-4)return;
  const name=picked&&views[s.overview]?views[s.overview].title:title(m),size=name.length*(picked?14:13)+24;
  const preferLeft=picked&&x<size+34?false:picked&&x>w-size-34?true:x<=w*.5;
  const left=flip?!preferLeft:preferLeft;
  if(!picked&&size>w*.25)return;
  const end=left?12:w-12-size;
  const cx=left?Math.min(end+(phone?0:10),x-size-28):Math.max(end-(phone?0:10),x+28);
  const bx=clamp(cx,8,w-size-8);
  const ex=left?bx+size:bx;
  if(!picked&&Math.abs(ex-x)<38)return;
  let found=false;
  for(const offset of [-28,30,-54,57,0,-87,87,-116,116,-147,147]){
   const by=Math.round(y+offset);
   if(by<72||by>h-75||placed.some(q=>Math.abs(q[0]-bx)<Math.max(size,q[2])+8&&Math.abs(q[1]-by)<40))continue;
   if(obstacles.some(([l,t,r,b])=>bx<r&&bx+size>l&&by-16<b&&by+16>t))continue;
   if(!picked&&placed.some(q=>Math.abs(q[3]-x)<72&&Math.abs(q[4]-y)<48))continue;
   const bend=left?Math.min(x-12,ex+Math.abs(ex-x)*.62):Math.max(x+12,ex-Math.abs(ex-x)*.62);
   const stroke=picked?'#d92c39':'#748090';
   host.insertAdjacentHTML('beforeend',`<svg class="avLine" width="${w}" height="${h}" aria-hidden="true"><path d="M${x} ${y}L${bend} ${by}H${ex}" fill="none" stroke="#fff" stroke-opacity=".66" stroke-width="2.6"/><path d="M${x} ${y}L${bend} ${by}H${ex}" fill="none" stroke="${stroke}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${picked?4.8:3.6}" fill="${stroke}" stroke="white" stroke-width="2"/></svg>
   <button type="button" class="avPin ${picked?'selected':''}" style="top:${by}px;left:${bx}px;width:${size}px" data-do="avPin" data-id="${m.i}" title="${sideTag(m,true)}${name} · 定位">${name}</button>`);
   placed.push([bx,by,size,x,y]);found=true;break
  }
  if(!found&&picked&&!flip)return place(m,uv,true,true);
  return found
 }
 if(selected&&a.pin)place(selected,a.pin,true);
 if(a.references&&!phone&&s.labels){
  const labels=new Set();
  for(const r of [...a.records.values()].filter(r=>a.references.has(r.id)&&r.n>70).sort((x,y)=>y.n-x.n)){
   const b=mesh(r.id),family=title(b).replace(/\d+/g,'');
   if(labels.has(family))continue;
   if(place(b,[r.u,r.v],false))labels.add(family);
   if(labels.size>=3)break
  }
 }
 if(s.lens||s.mode!=='normal'||phone||s.cam.span<.26)return;
 // On the opening view put the four labels on opposite sides of the torso.
 if(s.overview===0&&Math.abs(norm(s.cam.yaw+180)-180)<29&&s.cam.span>.8&&s.cam.span<1.2){
  for(const [key,side] of [[29,'r'],[137,'r'],[217,'l']]){
   const m=findMesh(key,side),r=a.records.get(m.i);
   if(r?.n>50)place(m,[r.u,r.v],false)
  }
  return
 }
 const used=new Set(views[s.overview]?.ids||[selected?.k]);
 const candidates=[...a.records.values()].filter(r=>r.n>140&&mesh(r.id).k>=0&&r.v>.16&&r.v<.8).sort((a,b)=>b.n-a.n);
 for(const r of candidates){
  if(placed.length>=4)break;
  const m=mesh(r.id);if(used.has(m.k))continue;
  const side=r.u<.5;
  const count=placed.filter(t=>(t[3]<w*.5)===side).length;
  if(count>=2){
   const alt=candidates.find(t=>mesh(t.id).k===m.k&&(t.u<.5)!==side);
   if(alt&&placed.filter(t=>(t[3]<w*.5)!==side).length<2&&place(mesh(alt.id),[alt.u,alt.v],false))used.add(m.k);
   continue
  }
  if(place(m,[r.u,r.v],false))used.add(m.k);
  if(placed.length>=4)break
 }
}
const loadingText='正在载入立体模型…';
function info(){
 const a=active,m=mesh(s.selected);if(!m||!a)return;
 if(a.aperture&&!a.aperture.front){
  $('#avInfo').innerHTML='<div class="avMeta"><div class="avTitle"><h2>圆心在模型外</h2></div><div class="avModes cutaway">'+windowTools()+'</div>'+windowInfo()+'</div>';
  $('#avMini').innerHTML=windowTools();$('#avView').dataset.window='empty';
  return
 }
 const view=views[s.overview];
 const bone=m.k===-1,tone=m.k>=314?'筋膜':m.k===26?'肌腱':bone?'骨性参照':'肌肉';
 const item=typeof AtlasNotes!=='undefined'&&AtlasNotes.notes[m.k];
 if(a.lastID!==s.selected){a.lastID=s.selected;$('.avAside').scrollTop=0}
 const tag=sideTag(m,true),other=m.side&&a.model.meshes.find(t=>t.k===m.k&&noSide(t.name)===noSide(m.name)&&t.side&&t.side!==m.side);
 const mate=other?btn(icon('swap',14)+'换到'+sideTag(other,true),'avMate',other.i,'avText'):'';
 const lens=a.aperture;
 const tip=lens?'':s.mode==='solo'?(a.references?'红色为选中肌肉，暖色标出相关骨骼。具体附着位置见下方说明。':'单独显示选中结构，浅色骨架仅用于定位。'):s.mode==='xray'?'透视模式把选中结构显示在前方，切回实景查看遮挡。':!a.visible?'当前视角看不到所选结构。可点定位或切换透视。':'';
 const tier=(h,j)=>{
  const part=mesh(h.id),removed=s.hidden.has(h.id),inWindow=lens?.ids.has(h.id),selected=h.id===s.selected;
  return btn('<i>'+pad(j+1)+'</i><span>'+title(part)+'</span><small>'+(removed?'已移开':inWindow?'窗内移开':selected?'已选':(sideTag(part,true)||'中线'))+'</small>'+icon(removed?'undo':'next',14),'avLayer',h.id,'avTier'+(removed||inWindow?' muted':'')+(selected?' active':''),'aria-pressed="'+selected+'"')
 };
 const stop=a.layers.findIndex(h=>mesh(h.id).k<0);
 const n=lens?Math.max(3,a.layers.findIndex(t=>t.id===s.selected)+2):clamp(stop<0?3:stop+1,1,3);
 const source=item&&AtlasNotes.sources[item[2]];
 const attachments=typeof AtlasAttachments!=='undefined'&&AtlasAttachments[m.k];
 const boneView=attachments?'<details class="avAttach"'+(a.openAttachment===s.selected?' open':'')+'><summary>起点、止点与骨性标志</summary><dl><dt>起点</dt><dd>'+attachments[0]+'</dd><dt>止点</dt><dd>'+attachments[1]+'</dd></dl><p>'+attachments[2]+'</p><div>'+btn(s.mode==='solo'?'回到整体':'对照骨架','avCompare','','avText')+link(attachments[3],attachments[4])+'</div></details>':'';
 const trace=a.layers.length?`<div class="avTrace"><div class="avSubhead"><b>${lens?"圆心下的结构":"视线分层"}</b><small>由近到远</small></div>
 <div class="avTiers">${a.layers.slice(0,n).map(tier).join('')}</div>
 ${a.layers.length>n?'<details class="avFold"><summary>继续查看 '+(a.layers.length-n)+' 个投影</summary><div class="avTiers">'+a.layers.slice(n).map((h,j)=>tier(h,j+n)).join('')+'</div></details>':''}
 <p class="avFine">点下一层可移开遮挡。沿视线重叠的结构未必直接接触。</p></div>`:'';
 $('#avInfo').innerHTML=`<div class="avMeta"><div class="avOver"><span><i></i>${view?'双侧 · '+view.label:[tag,region(m),bone?'':tone].filter(Boolean).join(' · ')}</span>${view?btn('选择'+tag+(view.ids.length>1?'分部':''),'avPart',m.k,'avText'):mate}</div>
 <div class="avTitle"><div><h2>${view?view.title:title(m)}</h2><div lang="en">${view?view.en:esc(english(m))}</div></div>${tool('pin','定位选中结构','avFocus')}</div>
 ${view?(view.ids.length>1?'<div class="avParts">'+view.ids.map(k=>btn(names.get(k).n.replace(/^胸大肌·|^三角肌|^肱二头肌|^腓肠肌/,''),'avPart',k,'avPart','title="选择'+tag+names.get(k).n+'"')).join('')+'</div>':'')+'<div class="avTarget">当前观察点 · '+tag+title(m)+'</div>':''}
 <div class="avModes${lens?' cutaway':''}">${lens?windowTools():btn(icon('hide',15)+'移开','avHide',m.i,'avPrimary')+btn(icon('window',16)+'局部窗','avWindow','','avSegment avLocal','title="仅在圆窗内逐层观察"')+chip(icon('solo',15)+'单独看','avMode','solo',s.mode==='solo')+chip(icon('eye',15)+'透视','avMode','xray',s.mode==='xray')}</div>
 ${lens?windowInfo():''}
 ${tip?'<div class="avTip">'+tip+'</div>':''}
 ${s.hidden.size?'<div class="avUndo">'+btn(icon('undo',14)+'撤销','avUndo','','avText')+btn('已移开 '+s.hidden.size+' 项','avRemoved','','avText')+btn('全部放回','avRestore','','avText')+'</div>':''}
 </div>
 ${item?'<div class="avNotes"><p>'+item[0]+'</p><p>'+item[1]+'</p></div>':''}
 ${boneView}
 ${trace}
 ${!bone?'<div class="avLinks">'+Dissection.related(names.get(m.k))+'</div>':''}
 ${source?'<div class="avSource">'+link(source[0],source[1])+'</div>':''}`;
 const att=$('.avAttach');if(att)att.ontoggle=()=>{if(att.isConnected)a.openAttachment=att.open?s.selected:null};
 for(const b of $$('#avRegions button')){
  b.disabled=false;
  b.setAttribute('aria-pressed',String(+b.dataset.id===s.overview))
 }
 const quick=$('#avGuide');
 quick.innerHTML=`<span>${icon('layers',17)}分层导览</span><div>${tours.map(([txt],i)=>chip(txt,'avTour',i,s.tour===i)).join('')}</div>`;
 $('#avGuideNote').innerHTML=s.tour>=0?
 `<b>${tours[s.tour][2].map(k=>names.get(k).n).join(' → ')}</b><span>${tours[s.tour][4].replace('「移开一层」','「移开」')}</span>`:
 `<span>选择一个部位，回到能看清浅深关系的观察角度。点「移开」可逐块观察。</span>`;
 $('#avDrawer').innerHTML=tool('move',s.pan?'切回旋转':'平移模型','avPan','',s.pan)+tool('labels','显示或隐藏标注','avLabel','',s.labels)+tool(s.full?'exit':'expand',s.full?'退出大图':'放大工作区','avExpand');
 $('#avFascia').innerHTML=chip('<i></i>筋膜','avFascia','',s.fascia,'avSwitch');
 $('#avMini').innerHTML=lens?windowTools():btn(icon('hide',15)+'移开','avHide',m.i)+btn('局部窗','avWindow')+chip('单独看','avMode','solo',s.mode==='solo')+chip('透视','avMode','xray',s.mode==='xray');
 $('#avView').dataset.window=lens?String(lens.level):'off';
 $('#avUndoBtn').disabled=!snapshots.length;
 $('#avFrame').classList.toggle('isPan',s.pan);

 $('#avView').dataset.selected=String(s.selected);
 $('#avView').dataset.mode=s.mode;
 $('#avView').dataset.hidden=s.hidden.size;
 $('#avView').dataset.detail=a.hd?'high':'quick';
}
function compass(){
 const a=active;
 const h=norm(s.cam.yaw),t=Math.round(h)%360;
 $('#avAngle').textContent=heading(t)+' '+t+'°';
 $('#avDial').style.transform='rotate('+(-h)+'deg)';
 for(const b of $$('#avDirs [data-do=avDir]'))b.classList.toggle('chosen',Math.abs(norm(h-Number(b.dataset.id)+180)-180)<.6);
 $('#avScale').textContent=(fullPose().span/s.cam.span).toFixed(1)+'×';
 $('#avView').dataset.yaw=h.toFixed(2);$('#avView').dataset.pitch=s.cam.pitch.toFixed(2);
 $('#avView').dataset.span=s.cam.span.toFixed(4)
}
function clearHover(){
 if(!active)return;
 clearTimeout(active.hoverTask);
 const el=$('#avHover');if(el)el.hidden=true
}
function draw(fast=false){
 const a=active;if(!a?.model||!a.canvas.isConnected)return;
 clearHover();
 const asset=fast?(a.quick||a.hd):(a.hd||a.quick);
 if(s.cam.whole&&!a.tween){
  const fit=fullPose();s.cam.span=fit.span;s.cam.center=fit.center
 }
 // Relative coverage matters: even a thin exposed rim can be hundreds of pixels on a close-up.
 let standalone=0;
 if(!fast&&a.autoReveal&&s.mode==='normal'){
  if(a.engine.render(asset,s.cam,{...s,mode:'probe'},true))standalone=a.engine.scan().get(s.selected)?.n||0
 }
 const cut=aperture(asset);
 a.references=compareBones();
 const result=a.engine.render(asset,s.cam,{...s,aperture:cut,references:a.references,emphasis:views[s.overview]?.keys},fast);
 if(!result)return;
 a.aspect=result.aspect;
 compass();
 $('#avPins').hidden=fast;
 if(fast)return;
 a.records=a.engine.scan();
 if(a.autoReveal){
  a.autoReveal=false;
  if(s.mode==='normal'&&(!a.records.has(s.selected)||a.records.get(s.selected).n<Math.max(24,standalone*.5))){
   s.mode='xray';a.engine.render(asset,s.cam,s,false);a.records=a.engine.scan()
  }
 }
 watched();info();markLabels();
}
function frame(fast=true){
 const a=active;
 if(!a?.model)return;
 if(!fast)a.sharp=true;
 if(!a.raf)a.raf=requestAnimationFrame(()=>{
  if(active!==a)return;
  a.raf=0;const sharp=a.sharp;a.sharp=false;draw(!sharp)
 })
}
function stop(){
 const a=active;if(!a)return;
 cancelAnimationFrame(a.spinFrame);
 a.rotating=false;a.tween=false;
 const b=$('#avPlay');if(b){b.innerHTML=icon('play',15);b.setAttribute('aria-label','自动旋转');b.setAttribute('title','自动旋转');b.setAttribute('aria-pressed','false')}
}
function settle(ms=130){
 const a=active;
 clearTimeout(a.timer);a.timer=setTimeout(()=>{if(active===a&&!a.rotating&&!a.tween)frame(false)},ms)
}
function changePose(pose,instant=false){
 const a=active;if(!a?.model)return;
 stop();clearTimeout(a.timer);
 const c=s.cam,t={...pose,yaw:c.yaw+norm(pose.yaw-c.yaw+180)-180};
 const from=performance.now(),time=instant||matchMedia('(prefers-reduced-motion: reduce)').matches?0:365;
 if(!time){s.cam=t;frame(false);return}
 a.tween=true;
 const tick=now=>{
  if(active!==a||!a.tween)return;
  const u=clamp((now-from)/time,0,1),p=u*u*(3-2*u);
  const mix=(x,y)=>x+(y-x)*p;
  s.cam={yaw:mix(c.yaw,t.yaw),pitch:mix(c.pitch,t.pitch),span:mix(c.span,t.span),center:c.center.map((v,i)=>mix(v,t.center[i]))};
  if(u>=1){s.cam=t;a.tween=false;draw(false)}
  else{draw(true);a.spinFrame=requestAnimationFrame(tick)}
 };
 a.spinFrame=requestAnimationFrame(tick)
}
function switchMode(fn,undo=true){
 const a=active;if(!a?.model)return;
 stop();a.autoReveal=false;
 if(undo)remember();
 s.overview=null;fn();frame(false)
}
function pick(id,point){
 closeWindow(false);
 s.overview=null;s.selected=id;s.anchor=point||null;s.tour=-1;
 if(s.mode!=='normal')s.mode='normal';
 s.hidden.delete(id)
}
function hit(uv,zoom=false){
 const a=active;if(!a?.model)return;
 stop();
 if(s.lens){
  if(windowAt(uv)){
   if(zoom)actions.avFocus();
   else switchMode(()=>{[s.lens.u,s.lens.v]=uv});
   return
  }
  closeWindow()
 }
 let through=GL.layers(a.model,s.cam,a.aspect,uv,s.fascia).filter(h=>!s.hidden.has(h.id));
 let h=(s.mode!=='normal'&&through.find(h=>h.id===s.selected))||through.find(h=>s.mode!=='solo'||mesh(h.id).k<0);
 if(!h){frame(false);return}
 if(s.mode==='solo'&&s.selected!==h.id){jump(mesh(h.id));return}
 if(s.mode!=='normal'&&s.selected===h.id){s.anchor=h.point;frame(false)}
 else{remember();pick(h.id,h.point);frame(false)}
 if(zoom)actions.avFocus()
}
function jump(m,noTransition){
 if(!m)return;
 const a=active;stop();remember();pick(m.i);s.hidden.clear();s.fascia=m.k>=314;
 a.autoReveal=true;
 changePose(findArea(m),noTransition)
}
function peel(id){
 if(!mesh(id)||id!==s.selected)return;
 const a=active;
 if(a.rotating||a.tween){stop();draw(false)}
 switchMode(()=>{
  const line=a.layers;
  const idx=line.findIndex(h=>h.id===id);
  if(idx<0&&s.mode==='normal'&&!a.visible){toast('先定位选中的结构，再移开它。');actions.avFocus();return}
  const covered=idx>0&&line.slice(0,idx).some(h=>!s.hidden.has(h.id));
  s.hidden.add(id);
  s.mode='normal';
  const behind=line.slice(idx+1).find(h=>!s.hidden.has(h.id))||line.find(h=>!s.hidden.has(h.id));
  if(behind){
   if(covered&&line.indexOf(behind)>idx)s.mode='xray';
   s.selected=behind.id;s.anchor=behind.point;
   if(s.tour>=0&&!tours[s.tour][2].includes(mesh(s.selected).k))s.tour=-1
  }else{
   const other=[...a.records.keys()].filter(k=>mesh(k).k!==-2&&!s.hidden.has(k)).sort((x,y)=>a.records.get(y).n-a.records.get(x).n)[0];
   if(other!=null)pick(other);
   else{s.hidden.delete(id);toast('已是该位置最后一个可见结构。')}
  }
 })
}
actions.avHide=id=>peel(+id);
actions.avMode=k=>switchMode(()=>{s.mode=s.mode===k?'normal':k});
actions.avCompare=()=>{
 if(!active?.model)return;
 if(s.mode==='solo'){
  if(active.comparison&&active.comparison===snapshots.at(-1)){actions.avUndo();active.comparison=null}
  else actions.avMode('solo');
  return
 }
 remember();s.overview=null;active.comparison=snapshots.at(-1);closeWindow(false);s.mode='solo';s.anchor=null;active.autoReveal=false;
 const pose=findArea(mesh(s.selected));pose.span=Math.min(.96,pose.span*1.18);
 changePose(pose);
 if($('#avView').getBoundingClientRect().top< -35)$('#avView').scrollIntoView({block:'start',behavior:'instant'})
};
actions.avLayer=id=>{
 if(active?.rotating||active?.tween){stop();draw(false)}
 switchMode(()=>{
 const h=active.layers.findIndex(o=>o.id===+id);if(h<0)return;
 if(s.lens){
  s.hidden.delete(+id);
  s.lens.n=active.layers.slice(0,h).filter(o=>!s.hidden.has(o.id)).length;return
 }
 s.hidden.delete(+id);s.selected=+id;s.mode='normal';s.anchor=active.layers[h].point;
 if(s.tour>=0&&!tours[s.tour][2].includes(mesh(s.selected).k))s.tour=-1;
 for(const hit of active.layers.slice(0,h))s.hidden.add(hit.id)
 })
};
actions.avPin=id=>{
 if(+id===s.selected)actions.avFocus();
 else if(active.references?.has(+id))jump(mesh(+id));
 else switchMode(()=>pick(+id))
};
actions.avBrowse=()=>{
 if(!active?.model)return;
 stop();frame(false);
 const rows=tours.map(([topic,,keys],i)=>btn('<i>'+pad(i+1)+'</i><span><b>'+topic+'</b><small>'+keys.map(k=>names.get(k).n).join(' → ')+'</small></span>'+I('next',16),'avVisit',i,s.tour===i?'selected':'')).join('');
 openPanel(()=>['分层导览','<div class="avVisits">'+rows+'</div>','narrow'])
};
actions.avVisit=i=>{closePanels();actions.avTour(i)};
actions.avRegion=i=>{
 if(!active?.model||!views[i])return;
 const view=views[i];
 remember();closeWindow(false);active.autoReveal=false;
 s.hidden.clear();s.fascia=false;s.mode='normal';s.tour=-1;s.anchor=null;
 s.overview=+i;if(!+i)s.anchor=frames[2][4];s.selected=findMesh(view.ids[0]).i;active.openAttachment=null;
 $('.avAside').scrollTop=0;
 changePose(view.pose())
};
actions.avPart=k=>{
 if(!active?.model)return;
 const m=findMesh(+k);
 if(m&&active.records.get(m.i)?.n>20)switchMode(()=>pick(m.i));
 else if(m)jump(m)
};
actions.avTour=i=>{
 if(!active?.model)return;
 const [yaw,pitch,span,c,p]=frames[i];
 remember();closeWindow(false);active.autoReveal=false;
 s.hidden.clear();s.fascia=false;s.mode='normal';s.overview=null;s.tour=+i;s.anchor=p;
 s.selected=findMesh(tours[i][2][0]).i;
 changePose({yaw,pitch,span,center:c});
 if($('#avView').getBoundingClientRect().top<-35)$('#avView').scrollIntoView({block:'start',behavior:'instant'})
};
actions.avUndo=()=>{if(snapshots.length)switchMode(()=>Object.assign(s,snapshots.pop()),false)};
actions.avRestore=()=>switchMode(()=>{s.hidden.clear();s.mode='normal';closeWindow()});
actions.avRemoved=()=>{
 openPanel(()=>['已移开的结构','<div class="avRemoved">'+[...s.hidden].map(id=>btn('<span>'+sideTag(mesh(id),true)+' '+title(mesh(id))+'</span>'+icon('undo',16)+'放回','avReturn',id,'secondary')).join('')+'</div>','narrow'])
};
actions.avReturn=id=>{closePanels();switchMode(()=>pick(+id))};
actions.avFascia=()=>switchMode(()=>{
 s.fascia=!s.fascia;s.mode='normal';s.tour=-1;
 if(!s.fascia&&mesh(s.selected).k>=314){
  const below=active.layers.find(h=>mesh(h.id).k<314&&!s.hidden.has(h.id));
  if(below)pick(below.id,below.point);
  else pick(findMesh(45).i)
 }
});
actions.avFocus=()=>{
 if(!active?.model)return;
 const m=mesh(s.selected);
 if(s.mode==='normal')active.autoReveal=true;
 remember();s.overview=null;closeWindow(false);
 const {center,span}=findArea(m);
 s.anchor=null;s.tour=-1;
 changePose({...s.cam,center,span,whole:false})
};
actions.avMate=id=>{
 const m=mesh(+id);if(!m)return;
 remember();s.overview=null;closeWindow(false);s.selected=m.i;s.hidden.delete(m.i);s.anchor=null;s.tour=-1;
 if(s.mode==='normal')active.autoReveal=true;
 changePose({...s.cam,yaw:-s.cam.yaw,center:[-s.cam.center[0],s.cam.center[1],s.cam.center[2]]})
};
actions.avDir=v=>{if(active?.model)changePose({...s.cam,yaw:+v,pitch:0})};
actions.avBody=()=>{if(active?.model){closeWindow();s.anchor=null;s.tour=-1;changePose(fullPose())}};
actions.avReset=()=>{
 if(!active?.model)return;
 stop();const full=s.full;
 snapshots=[];s={...defaults(),full};s.selected=findMesh(views[0].ids[0]).i;active.autoReveal=false;frame(false)
};
actions.avLabel=()=>{if(active?.model){clearHover();s.labels=!s.labels;info();markLabels()}};
actions.avPan=()=>{if(active?.model){s.pan=!s.pan;info()}};
actions.avSpin=()=>{
 const a=active;if(!a?.model)return;
 if(a.rotating){stop();frame(false);return}
 stop();clearTimeout(a.timer);a.rotating=true;
 const b=$('#avPlay');b.innerHTML=icon('pause',15);b.setAttribute('aria-pressed','true');b.title='停止旋转';b.setAttribute('aria-label','停止旋转');
 let prev=performance.now();
 const run=now=>{
  if(active!==a||!a.rotating)return;
  if(!document.hidden&&!panel.open){s.cam.yaw-=Math.min(80,now-prev)*.021;draw(true)}
  prev=now;a.spinFrame=requestAnimationFrame(run)
 };
 a.spinFrame=requestAnimationFrame(run)
};
actions.avExpand=()=>{
 const el=$('#avView');if(!el)return;
 s.full=!s.full;
 document.documentElement.classList.toggle('avLocked',s.full);
 el.classList.toggle('expanded',s.full);
 if(active?.model)info();frame(false)
};
function spinOrPan(dx,dy,pan,startCam){
 const {clientHeight:h,clientWidth:w}=active.canvas;
 if(pan){
  s.cam.whole=false;
  const {x,y}=GL.basis(startCam),k=startCam.span/h;
  s.cam.center=GL.plus(GL.plus(startCam.center,x,-dx*k),y,dy*k);
  s.cam.center=s.cam.center.map((v,j)=>clamp(v,j===2?-.1:-.55,j===2?1.83:.55))
 }else{
  s.cam.yaw=startCam.yaw-dx/Math.min(w,820)*255;
  s.cam.pitch=clamp(startCam.pitch+dy/h*140,-89.9,89.9)
 }
}
function zoomAt(scale,u=.5,v=.5){
 const a=active;
 if(!a?.model)return;
 s.cam.whole=false;
 let span=clamp(s.cam.span*scale,.036,Math.max(2.18,fullPose().span));
 const {x,y}=GL.basis(s.cam),diff=s.cam.span-span;
 s.cam.center=GL.plus(GL.plus(s.cam.center,x,(u-.5)*a.aspect*diff),y,(.5-v)*diff);
 s.cam.span=span
}
actions.avZoom=dir=>{if(active?.model){stop();zoomAt(+dir===1?.73:1/.73);frame(false)}};
function attach(a){
 const el=a.canvas,pts=new Map(),off={signal:a.events.signal};
 let drag=null,last=null;
 const pair=()=>{
  const [p,q]=pts.values();
  return {x:(p.clientX+q.clientX)/2,y:(p.clientY+q.clientY)/2,d:Math.max(3,Math.hypot(p.clientX-q.clientX,p.clientY-q.clientY))}
 };
 const base=()=>({...s.cam,center:s.cam.center.slice()});
 const coords=e=>{
  const box=el.getBoundingClientRect();return [(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height]
 };
 const grip=$('#avGrip');
 function sizing(e){
  const r=el.getBoundingClientRect(),u=e.clientX-r.left-s.lens.u*r.width,v=e.clientY-r.top-s.lens.v*r.height;
  s.lens.size=clamp(Math.hypot(u,v)/Math.min(r.width,r.height),.08,.38);frame()
 }
 grip.addEventListener('pointerdown',e=>{
  if(!s.lens)return;stop();remember();grip.setPointerCapture(e.pointerId)
 },off);
 grip.addEventListener('pointermove',e=>{if(s.lens&&grip.hasPointerCapture(e.pointerId))sizing(e)},off);
 grip.addEventListener('lostpointercapture',()=>frame(false),off);
 grip.addEventListener('keydown',e=>{
  if(!s.lens||!e.key.startsWith('Arrow'))return;
  e.preventDefault();s.lens.size=clamp(s.lens.size+(['ArrowRight','ArrowUp'].includes(e.key) ? .025 : -.025),.08,.38);frame(false)
 },off);
 $('#avInfo').addEventListener('input',e=>{
  if(s.lens&&e.target.id==='avDiameter'){stop();s.lens.size=+e.target.value/100;frame()}
 },off);
 $('#avInfo').addEventListener('change',e=>{if(e.target.id==='avDiameter')frame(false)},off);
 el.addEventListener('pointerleave',clearHover,off);
 el.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons||a.tween||a.rotating||!a.model||!s.labels||drag)return;
  clearHover();
  a.hoverTask=setTimeout(()=>{
   if(active!==a||a.raf||a.tween||a.rotating||drag||panel.open||!s.labels)return;
   const [u,v]=coords(e),id=a.engine.identify(u,v),m=mesh(id);
   if(!m||m.k===-2||s.selected===id||(s.mode==='solo'&&m.k!==-1))return;
   const tip=$('#avHover'),x=u*el.clientWidth,y=v*el.clientHeight;
   tip.textContent=[sideTag(m,true),title(m)].filter(Boolean).join(' · ');
   tip.hidden=false;
   tip.style.left=clamp(x-tip.offsetWidth/2,6,el.clientWidth-tip.offsetWidth-6)+'px';
   tip.style.top=(y<72?y+21:y-tip.offsetHeight-13)+'px'
  },75)
 },off);
 el.addEventListener('contextmenu',e=>e.preventDefault());
 el.addEventListener('pointerdown',e=>{
  if(active!==a||!a.model||pts.size>1)return;
  clearHover();stop();clearTimeout(a.timer);el.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);
  if(pts.size===2)drag={pair:pair(),cam:base(),moved:true};
  else drag={x:e.clientX,y:e.clientY,moved:false,pan:s.pan||e.shiftKey||e.button!==0,cam:base(),
   window:windowAt(coords(e))&&!e.shiftKey&&e.button===0?{...s.lens}:null}
 });
 el.addEventListener('pointermove',e=>{
  if(!pts.has(e.pointerId)||!drag)return;
  pts.set(e.pointerId,e);
  if(drag.pair&&pts.size===2){
   const cur=pair(),start=drag.pair,r=el.getBoundingClientRect();
   s.cam={...drag.cam};
   spinOrPan(cur.x-start.x,cur.y-start.y,true,drag.cam);
   zoomAt(start.d/cur.d,(start.x-r.left)/r.width,(start.y-r.top)/r.height);
  }else if(!drag.pair){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(Math.hypot(dx,dy)<4&&!drag.moved)return;
   if(drag.window&&s.lens){
    if(!drag.moved){remember();s.tour=-1}
    const padX=21/el.clientWidth,padY=21/el.clientHeight;
    s.lens.u=clamp(drag.window.u+dx/el.clientWidth,padX,1-padX);
    s.lens.v=clamp(drag.window.v+dy/el.clientHeight,padY,1-padY)
   }else spinOrPan(dx,dy,drag.pan,drag.cam);
   drag.moved=true;
  }
  frame()
 });
 function end(e,cancel){
  if(!pts.has(e.pointerId))return;
  pts.delete(e.pointerId);
  if(pts.size&&drag){const one=[...pts.values()][0];drag={x:one.clientX,y:one.clientY,cam:base(),moved:true,pan:s.pan};return}
  const tap=drag&&!drag.moved&&!cancel&&e.button===0;drag=null;
  if(tap){
   const now=performance.now(),twice=last&&now-last.at<340&&Math.hypot(last.x-e.clientX,last.y-e.clientY)<14;
   last=twice?null:{at:now,x:e.clientX,y:e.clientY};
   hit(coords(e),twice)
  }else {last=null;frame(false)}
 }
 el.addEventListener('pointerup',e=>end(e,false));
 el.addEventListener('pointercancel',e=>end(e,true));
 el.addEventListener('lostpointercapture',e=>end(e,true));
 el.addEventListener('wheel',e=>{
  if(!a.model)return;
  if(Math.abs(e.deltaX)>Math.max(Math.abs(e.deltaY)*1.7,3)&&!e.ctrlKey){
   e.preventDefault();stop();s.cam.yaw+=e.deltaX*.28
  }else{
   if(!e.deltaY)return;
   if(!e.ctrlKey&&!s.full&&(s.cam.span>=Math.max(2.18,fullPose().span)&&e.deltaY>0||s.cam.span<=.036&&e.deltaY<0))return;
   e.preventDefault();stop();
   const step=e.deltaY*(e.deltaMode===1?15:1);
   zoomAt(Math.exp(clamp(step*(e.ctrlKey?.012:.0016),-.39,.39)),...coords(e))
  }
  frame();settle()
 },{passive:false});
 el.addEventListener('keydown',e=>{
  if(!a.model||e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.key.startsWith('Arrow')){
   e.preventDefault();stop();const sign=['ArrowRight','ArrowDown'].includes(e.key)?1:-1;
   if(/Left|Right/.test(e.key))s.cam.yaw+=sign*10;else s.cam.pitch=clamp(s.cam.pitch+sign*8,-89.9,89.9);
   frame(false)
  }else if(['+','=','-'].includes(e.key))actions.avZoom(e.key==='-'?-1:1);
  else if(e.key==='Home')actions.avReset()
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open){if(s.lens)actions.avWindow();else if(s.full)actions.avExpand()}},off);
 el.addEventListener('webglcontextlost',e=>{if(active!==a)return;e.preventDefault();stop();message('图形上下文已暂停。可以重载模型或切换到平面图版。')},off);
 a.resize=new ResizeObserver(()=>{
  if(active!==a)return;
  const aspect=el.clientWidth/el.clientHeight;
  if(s.lens&&a.aspect&&aspect>0&&Number.isFinite(aspect))s.lens.u=clamp(.5+(s.lens.u-.5)*a.aspect/aspect,.02,.98);
  a.aspect=aspect;frame(false)
 });a.resize.observe(el)
}
function dictionary(q='',bones=false){
 const norm=t=>t.toLowerCase().replace(/[\s·-]/g,'').replaceAll('拇','踇').replaceAll('冈','岗');
 let filter=norm(q);
 const list=bones?[...new Map(active.model.meshes.filter(m=>m.k===-1).sort((a,b)=>Number(a.side==='l')-Number(b.side==='l')).map(m=>[noSide(m.name),m])).values()]
  :depthNames.slice(1).map(([k])=>findMesh(k)).filter(Boolean);
 const byGroup=new Map();
 for(const m of list){
  const text=title(m),group=bones?('骨骼与软骨'):region(m);
  if(!norm(text+english(m)+group+(Dissection.alias[m.k]||'')).includes(filter))continue;
  if(!byGroup.has(group))byGroup.set(group,[]);
  byGroup.get(group).push(btn(text,'avPick',m.i,'dsChip'+(m.i===s.selected&&bones||!bones&&m.k===mesh(s.selected).k?' on':'')))
 }
 return Array.from(byGroup,([g,rows])=>'<section><h3>'+g+' <small>'+rows.length+'</small></h3><div class="dsChips">'+rows.join('')+'</div></section>').join('')||'<p>未找到条目，可换部位名或英文名，或切换肌肉与骨骼分类。</p>'
}
actions.avSearch=()=>{
 if(!active?.model)return;
 stop();frame(false);
 openPanel(()=>['查找解剖结构',`<div class="dsSearch avFind"><label class="mxSearch">${I('search',16)}<input id="avQuery" type="search" placeholder="输入名称、部位或英文名" aria-label="搜索三维结构"></label><div class="mxSwitch"><button type="button" class="ison" aria-pressed="true">肌肉与筋膜 · ${new Set(active.model.meshes.filter(m=>m.k>=0).map(m=>m.k)).size}</button><button type="button" aria-pressed="false">骨性参照</button></div><div id="avMatches">${dictionary()}</div></div>`]);
 const input=$('#avQuery');let bone=false;
 const update=()=>{$('#avMatches').innerHTML=dictionary(input.value,bone);$('.scrollbox',panel).scrollTop=0};
 input.addEventListener('input',update);
 const bs=$$('.avFind .mxSwitch button');
 bs.forEach((b,i)=>b.onclick=()=>{bone=!!i;for(const other of bs){other.classList.toggle('ison',other===b);other.setAttribute('aria-pressed',String(other===b))}update()});
 if(innerWidth>650)input.focus()
};
actions.avPick=id=>{closePanels();jump(mesh(+id))};
actions.avFlat=()=>{
 if(s.full)actions.avExpand();
 const k=mesh(s.selected)?.k;
 if(k!=null&&k>=0)actions.dsFlatHere(k);else go('muscles/plates')
};
actions.avRetry=()=>{release();go('anatomy')};
actions.avSearchHere=id=>{
 if(!GL.includes(+id)){toast('头部只展示外形，请在平面图版中查看这个结构。');return}
 pending=+id;go('anatomy')
};
function message(t){
 const el=$('#avLoading');if(!el)return;
 el.hidden=false;el.innerHTML='<p>'+t+'</p><div>'+btn('重新载入','avRetry','','secondary')+btn('查看平面图版','avFlat','','softbtn')+'</div>'
}
function release(){
 const a=active;if(!a)return;
 clearHover();stop();active=null;s.full=false;
 document.documentElement.classList.remove('avLocked');
 cancelAnimationFrame(a.raf);clearTimeout(a.timer);
 a.resize?.disconnect();a.events.abort();a.engine?.dispose()
}
async function mount(){
 const el=$('#avCanvas');if(!el||active?.canvas===el)return;
 release();
 const a=active={canvas:el,events:new AbortController(),raf:0,spinFrame:0,model:null,records:new Map(),layers:[],aspect:1};
 try{a.engine=GL.make(el)}
 catch(err){console.warn('Anatomy',err);message('当前环境未能开启 WebGL 2。请打开浏览器的图形加速，或使用平面图版。');return}
 attach(a);
 async function load(id){
  const model=await loadModel(id);
  if(active!==a||!el.isConnected)return;
  a.model=model;a[id==='body'?'hd':'quick']=a.engine.upload(model);
  a.aspect=el.clientWidth/el.clientHeight;
  if(s.selected===-1)s.selected=findMesh(views[0].ids[0]).i;
  if(!a.routeApplied&&pending===null)openGuideFromURL();
  a.routeApplied=true;
  if(pending!==null){const k=pending;pending=null;jump(findMesh(k),true)}
  $('#avLoading').hidden=true;
  $('.avSearch').disabled=false;
  $('#avQuality').textContent=a.hd?'精细模型':'载入精细模型…';$('#avQuality').classList.toggle('avReady',!!a.hd);
  if(!a.rotating&&!a.tween)draw(false)
 }
 try{await load('quick')}catch(e){console.warn('Anatomy preview',e)}
 if(active!==a)return;
 try{await load('body')}catch(e){
  if(active!==a)return;
  console.warn('Anatomy full',e);
  if(a.quick)$('#avQuality').innerHTML=btn('轻量模型 · 重试高清','avRetry','','avText');
  else message('暂时无法载入模型。请联网重试，或从完整离线单文件打开。')
 }
}
function credits(){
 return `<details class="avCredits"><summary>模型范围、来源与使用许可</summary>
 <p>模型含 177 个肌肉、分部或肌群条目、17 个筋膜或腱膜条目和跟腱。另有 207 个骨骼、软骨等参照网格。左右同名结构可分别选取。体型经过艺术调整，腹壁采用展开前鞘的示意。头部仅显示外形。放大手部可观察手型，点中手部结构后可查看内部。放大足部可查看足部结构。模型省略脂肪、内脏、神经血管及部分肌肉，仅供学习。</p>
 <p>肌束表面纹理按主要方向示意，不代表单根纤维或实时激活。分层按当前视线与模型相交的先后顺序排列。局部窗按圆心经过的结构，在窗内逐项隐藏，仅用于比较遮挡关系。暖色骨骼表示解剖参照，颜色范围不代表精确附着面。相邻组织不一定互相接触，源模型也有简化与交叉。透视和单独看模式下，选中结构优先显示在参照物前。</p>
 <p>源自 ${link('Z-Anatomy 2023','https://github.com/Z-Anatomy/Models-of-human-anatomy')}，人体模型作者 Kousaku Okubo、Gauthier Kervyn · ${link('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/')}。原始数据 BodyParts3D, © The Database Center for Life Science · ${link('CC BY 4.0','https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html')}。</p>
 <p>头部和双手基于 Dan Ulrich 的 ${link('Blender Studio · Human Base Meshes','https://www.blender.org/download/demo-files/')}（CC0）重新塑形。改编包括全身体型雕塑、手足外形、网格筛选与细分、斜方肌上下分部按所在位置订正、中文标注、光照遮蔽、肌腱混合、肌束方向示意。全精度模型有 3,469,903 个三角面，旋转预览使用精简网格。可查阅 ${link('OpenStax 肌束排列','https://openstax.org/books/anatomy-and-physiology-2e/pages/11-1-interactions-of-skeletal-muscles-their-fascicle-arrangement-and-their-lever-systems')}。模型与专用阅读器按 ${link('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/')} 共享。</p>
 <p>${window.EMBEDDED?'模型、标注与阅读器内嵌在当前文件中。':['anatomy-webgl.js','volume.js','volume.css','depth-data.js','anatomy-notes.js','fibers.js','dissection.js','assets/depth/body.f3','assets/depth/quick.f3'].map(t=>'<a href="./'+t+'" download>'+t.split('/').pop()+'</a>').join(' · ')}</p></details>`
}
function page(){
 requestAnimationFrame(mount);
 return `<div class="avWrap">
 <header class="avHead"><div class="avHeading"><h1>3D 解剖</h1><a class="srEntry" href="#anatomy/rotation">${I('play',14)}肩关节内旋与外旋</a></div><nav id="avRegions" aria-label="按身体部位浏览">${views.map((v,i)=>btn(v.label,'avRegion',i,'avRegion','aria-pressed="false" disabled')).join('')}</nav></header>
 <section class="avGrid card">
  <div id="avView">
   <canvas id="avCanvas" tabindex="0" aria-label="三维解剖模型，可拖动旋转、双指缩放或点选肌肉。键盘方向键旋转，加减号缩放。"></canvas>
   <div id="avWindow" hidden><i></i><button type="button" id="avGrip" aria-label="拖动调节圆窗大小" title="拖动调节圆窗大小"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M5 11V5h6m8 8v6h-6"/></svg></button></div>
   <div id="avPins"></div><span id="avHover" hidden></span>
   <div id="avFrame">
    <div class="avCorner"><button type="button" class="avGlass" data-do="avBrowse" aria-label="选择分层导览">${icon('cube',18)}<span><span>分层</span>导览</span>${I('down',12)}</button><span id="avQuality">加载中</span></div>
    <div id="avDrawer" class="avGlass"></div>
    <div class="avStack avGlass">${tool('plus','放大','avZoom','1')}
<span id="avScale">2.1×</span>${tool('minus','缩小','avZoom','-1')}<i></i>${tool('restore','重置视角与图层','avReset')}</div>
    <div id="avMini" class="avGlass"></div>
    <div class="avOrientation"><div id="avDial"><i></i></div><small id="avAngle">正面 12°</small></div>
    <div id="avDirs" class="avGlass"><button type="button" data-do="avSpin" id="avPlay" aria-label="自动旋转" aria-pressed="false" title="自动旋转">${I('play',15)}</button>${dirNames.map(([n,d])=>btn(n,'avDir',d,'avDir')).join('')}<i></i>${btn('全身','avBody','','avDir')}</div>
    <div class="avBack avGlass"><button type="button" aria-label="撤销上一步" title="撤销上一步" data-do="avUndo" id="avUndoBtn" disabled>${icon('undo',18)}</button><div id="avFascia"></div></div>
   </div>
   <div id="avLoading"><i></i><p>${loadingText}</p></div>
  </div>
  <aside class="avAside">
   <div class="avTop">${btn(I('search',17)+'<span>查找肌肉、筋膜或骨骼</span>'+I('next',15),'avSearch','','avSearch','disabled')}</div>
   <div id="avInfo"><div class="avSkeleton"></div></div>
  </aside>
 </section>
 <div class="avHint"><span>${icon('orbit',17)}<span class="avDesktop">悬停识别　拖动旋转　滚轮缩放　按住 Shift 拖动平移　双击聚焦</span><span class="avTouch">拖动旋转 · 双指缩放和平移 · 双击聚焦</span></span>${btn('平面图版 '+I('arrow',14),'avFlat','','avText')}</div>
 <section class="avBottom card"><div id="avGuide"></div><div id="avGuideNote"></div></section>
 ${credits()}</div>`
}
return {page,release,loadModel}
})();

'use strict';
// Forma · personal pose fitting. Adapted from Forma FiveRig, Z-Anatomy, BodyParts3D. CC BY-SA 4.0.
// Rest coordinates in metres. X points to anatomical left, Y posterior, Z upward.
const PoseBody=(()=>{
const rad=Math.PI/180,zero=[0,0,0],ident=[0,0,0,1];
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const add=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),sub=(a,b)=>add(a,b,-1);
const scale=(a,k)=>a.map(x=>x*k),unit=v=>scale(v,1/Math.hypot(...v));
const dot=(v,u)=>v.reduce((s,x,i)=>s+x*u[i],0);
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const rot=(q,v)=>add(v,cross(q,add(cross(q,v),v,q[3])),2);
const product=(q,p)=>[...add(add(cross(q,p),p.slice(0,3),q[3]),q.slice(0,3),p[3]),q[3]*p[3]-dot(q.slice(0,3),p)];
const turn=(axis,degs)=>[...scale(axis,Math.sin(degs*rad/2)),Math.cos(degs*rad/2)];
const X=t=>turn([1,0,0],t),Y=t=>turn([0,1,0],t),Z=t=>turn([0,0,1],t);
const to=(a,b)=>unit([...cross(unit(a),unit(b)),1+dot(unit(a),unit(b))]);
const perpendicular=(v,n)=>unit(add(v,n,-dot(v,n)));
function align(rest,reference,axis,toward){
 const first=to(rest,axis),before=perpendicular(rot(first,reference),axis),after=perpendicular(toward,axis);
 return product(turn(axis,Math.atan2(dot(cross(before,after),axis),dot(before,after))/rad),first)
}
// The atlas stores each muscle separately. Blend the rotations in joint space
// across elbows, scapular insertions and the abdominal wall. Skinning weights
// are illustrative and do not measure activation or individual tissue strain.
const spin='vec3 spin(vec4 q, vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}';
const shader={
 uniforms:'anchor joint elbowBase elbowNow qBlade qArm qFore qHead qTrunk root role lift profile widths gain headMove',
 vertex:`
 uniform vec3 anchor,joint,elbowBase,elbowNow,headMove;
 uniform float lift,gain;
 uniform vec4 widths,profile;
 uniform vec4 qBlade,qArm,qFore,qHead,qTrunk,root;
 uniform int role;
 out vec4 skinQ;
 ${spin}
 vec4 concat(vec4 q,vec4 p){return vec4(q.w*p.xyz+p.w*q.xyz+cross(q.xyz,p.xyz),q.w*p.w-dot(q.xyz,p.xyz));}
 vec4 blend(vec4 a,vec4 b,float t){return normalize(mix(a,dot(a,b)<0.?-b:b,t));}
 vec3 pose(vec3 p){
  const vec4 I=vec4(0.,0.,0.,1.);
  vec4 q=I;
  vec3 v=p;
  float x=abs(p.x);

  if(role==-10){
   q=qArm;v=joint+spin(q,p-anchor);
  }else if(role==-11){
   q=qFore;v=elbowNow+spin(q,p-elbowBase);
  }else if(role==-12){
   float w=1.-smoothstep(-.066,.07,p.z-elbowBase.z);
   q=blend(qArm,qFore,w);
   v=elbowNow+spin(q,p-elbowBase);
  }else if(role==-13){
   q=qBlade;v=joint+spin(q,p-anchor);
  }else if(role==-14||role==235||role==45||role==21||role==299||role==221||role==222||role==133||role==195||role==267){
   float w=smoothstep(.018,.136,x);
   if(role==235)w=smoothstep(.055,.13,p.y)*smoothstep(1.218,1.343,p.z)*.6;
   if(role==221||role==222||role==133)w=smoothstep(.018,.082,x);
   if(role==195)w=smoothstep(1.28,1.385,p.z);
   q=blend(I,qBlade,w);
   v=anchor+spin(q,p-anchor)+w*(joint-anchor);
   if(lift>0.&&(role==45||role==299)){
    // Glide over the posterior ribs as the distal attachments follow the blade.
    float canopy=smoothstep(.014,.067,x)*(1.-smoothstep(.085,.155,x));
    v.y+=lift*.017*canopy*smoothstep(1.165,1.281,p.z);
   }
  }else if(role==110||role==290||role==286||role==269||role==289){
   vec3 socket=vec3(sign(p.x)*.211,.03,1.377);
   if(role==269)socket=vec3(sign(p.x)*.185,.001,1.377);
   if(role==289)socket=vec3(sign(p.x)*.207,.016,1.318);
   float w=1.-smoothstep(.013,.1,length((p-socket)*vec3(1.,.9,.65)));
   q=blend(qBlade,qArm,w);v=joint+spin(q,p-anchor);
   if(lift>0.&&role==289){
    v=mix(v,joint+mix(spin(qBlade,p-anchor),spin(qArm,p-anchor),w),lift);
    v.y+=lift*.046*w*(1.-w);
   }
  }else if(role==29||role==9||role==250){
   float w=1.-smoothstep(1.26,1.424,p.z);
   q=blend(qBlade,qArm,w);v=joint+spin(q,p-anchor);
   if(lift>0.){
    // At high elevation the posterior deltoid wraps across the back
    // of the joint. Interpolating the two rotations alone folds it inward.
    float t=clamp((1.413-p.z)/.161,0.,1.)*smoothstep(.119,.213,x);
    vec3 scap=spin(qBlade,p-anchor),arm=spin(qArm,p-anchor);
    float arch=4.*t*(1.-t);
    vec3 rest=v; q=blend(q,blend(qBlade,qArm,t),lift);
    v=joint+mix(scap,arm,t);
    v.y+=arch*(role==29?.014:.030);
    v.z+=arch*(role==250?.016:.024);
    v.x-=sign(p.x)*arch*.009;
    v=mix(rest,v,lift);
   }
  }else if(role==127||role==261||role==28||role==0){
   float w=smoothstep(.097,.218,x)*smoothstep(1.19,1.317,p.z);
   if(role==127)w=smoothstep(.135,.212,x)*smoothstep(1.232,1.322,p.z);
   q=blend(I,qArm,w);v=mix(p,joint+spin(qArm,p-anchor),w);
   if(lift>0.){
    // Spread the insertion displacement over the fold at high elevation.
    vec3 h=role==127?vec3(sign(p.x)*.205,.018,1.318):vec3(sign(p.x)*.219,.005,1.324);
    float f=1.-smoothstep(.013,.195,length((p-h)*vec3(1.,1.,.9)));
    vec3 delta=joint+spin(qArm,h-anchor)-h;
    if(role==127){
     delta.z*=.74;
     v=mix(v,p+f*delta,lift);
    }else{
     vec3 raised=p;
     float t=smoothstep(.024,.217,x);
     raised.z+=t*(.036+.083*smoothstep(1.17,1.33,p.z))*(1.-.75*smoothstep(1.317,1.409,p.z));
     raised.x+=sign(p.x)*.011*t;
     raised.y-=.016*t;
     v=mix(v,raised,lift);
     q=blend(q,qBlade,lift*.87);
    }
   }
  }else if(role==-15){
   float w=1.-smoothstep(1.29,1.401,p.z);
   q=blend(qBlade,qArm,w);v=joint+spin(q,p-anchor);
   v=mix(v,joint+mix(spin(qBlade,p-anchor),spin(qArm,p-anchor),w),lift);
   float e=1.-smoothstep(1.035,1.169,p.z);
   if(e>0.){q=blend(q,qFore,e);v=elbowNow+spin(q,p-elbowBase);}
  }
  // Apply section scales to the trunk. Translate the arm with the shoulder
  // rather than stretching its length when the waist or pelvis changes.
  bool limb=(role<=-10&&role>=-13)||role==-15||role==29||role==9||role==250;
  float z=limb?1.38:p.z;
  float hip=smoothstep(.44,.81,z);
  float waist=smoothstep(.913,1.042,z);
  float ribs=smoothstep(1.044,1.273,z);
  float top=smoothstep(1.265,1.39,z);
  float neck=smoothstep(1.392,1.488,z);
  float width=mix(1.,mix(mix(widths.z,widths.y,waist),widths.x,ribs),hip);
  float depth=mix(1.,mix(mix(profile.y,profile.x,waist),profile.z,ribs),hip);
  width=mix(width,1.,neck);
  depth=mix(depth,1.,neck);
  float side=clamp(v.x,-.19,.19);
  v.x+=side*(width-1.)+clamp(v.x-side,-.09,.09)*top*(1.-neck)*(widths.w-1.);
  if(!limb)v.y=.015+(v.y-.015)*depth;
  else v.y+=(depth-1.)*(anchor.y-.015);
  if(!limb&&z>1.39){
   float w=role==-20?1.:smoothstep(1.39,1.51,z);
   vec3 pivot=vec3(0.,.012,1.565);
   vec4 h=blend(I,qHead,w);q=concat(h,q);v=pivot+spin(h,v-pivot)+w*headMove;
  }
  float weight=smoothstep(.867,1.32,z);
  vec3 hipAxis=vec3(0.,.019,.87);
  vec4 t=blend(I,qTrunk,weight);q=concat(t,q);v=hipAxis+spin(t,v-hipAxis);
  skinQ=concat(root,q);
  return spin(root,v)*gain;
 }`,
 fragment:`
 in vec4 skinQ;
 ${spin}
 vec3 poseNormal(vec3 n){return spin(normalize(skinQ),n);}
 vec3 paint(vec3 c,float tendon,float occ){return c;}
 `,
 bindPose(gl,u,state){
  const p=state.pose;let prev;
  for(const k of ['root','widths','profile'])gl.uniform4fv(u[k],p[k]);
  gl.uniform4fv(u.qHead,p.head);gl.uniform4fv(u.qTrunk,p.trunk);
  gl.uniform1f(u.gain,p.gain);gl.uniform3fv(u.headMove,p.move);
  return m=>{
   const a=p.arms[m.side==='l'?1:0];
   if(a!==prev){
    for(const [k,pt] of [['anchor',a.shoulder],['joint',a.centre],['elbowBase',a.elbow],['elbowNow',a.e]])gl.uniform3fv(u[k],pt);
    for(const [name,t] of [['qBlade',a.qb],['qArm',a.q1],['qFore',a.q2]])gl.uniform4fv(u[name],t);
    gl.uniform1f(u.lift,a.lift);prev=a
   }
   gl.uniform1i(u.role,m.role)
  }
 }
};
const category=new Map(depthNames.map(d=>[d[0],d[2]]));
function roleOf(m){
 const k=m.k,group=category.get(k),name=m.name;
 if(k===-2)return m.part==='palm'?-11:m.part==='shoe'?-1:-20;
 if(k===-1){
  if(name.startsWith('Scapula'))return -13;
  if(name.startsWith('Clavicle'))return -14;
  if(name.startsWith('Humerus'))return -10;
  if(name.startsWith('Radius')||name.startsWith('Ulna')||m.box[0]>.25||m.box[3]<-.25)return -11;
  return -1
 }
 if([7,8].includes(group)||k===14)return -12;
 if(group===9)return -11;
 if(group===6||[31,23].includes(k))return -15;
 return k
}

const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const mix=(a,b,t)=>a+(b-a)*t;
const isBack=i=>[0,4,6].includes(i),isSide=i=>[3,5,7,8].includes(i);
const viewOf=i=>isBack(i)?180:i===5?90:isSide(i)?-90:0;
const bones=new Map(depthNames.map(t=>[t[0],t[1]]));
function prepare(model){
 const meshes=model.meshes.map(item=>{
  const m={...item};
  if(m.part==='hand'||m.part==='foot'){
   m.side=m.name.split('.').at(-1);m.part=m.part==='hand'?'palm':'shoe'
  }
  m.role=roleOf(m);return m
 });
 return {...model,meshes}
}
// Preserve projected angles on the recorded plane. The depth of the elbow
// and the rotation about the shaft are regularized, not measured.
function arm(s,theta,beta,side,tilt,roll,neutral,projection){
 const shoulder=[s*.185,.028,1.378],elbow=[s*.276,.034,1.102],wrist=[s*.338,-.013,.861];
 if(neutral)return {shoulder,elbow,centre:shoulder,e:elbow,q1:ident,q2:ident,qb:ident,lift:0};
 const r=clamp(theta,-32,158),ratio=smooth((r-14)/135);
 const lift=side?0:smooth((r-58)/74);
 const centre=add(shoulder,[s*(.005*ratio),-.019*ratio,.044*ratio-s*tilt]);
 const qb=product(X(-6*ratio),product(Z(s*(-1+5*ratio)),Y(-s*(37*ratio+tilt*220))));
 let a,b,face,palm;
 if(!side){
  const dir=(deg,depth,ratio=1)=>{
   const w=ratio/Math.hypot(1,depth);
   return [s*Math.sin(deg*rad)*w,-Math.sqrt(1-w*w),-Math.cos(deg*rad)*w]
  };
  a=dir(r+s*roll,.036+.19*Math.sin(rad*r),projection);
  b=dir(clamp(beta,-16,242)+s*roll,.13+.18*Math.sin(rad*r));
  // Twist about the upper arm follows the elbow. The tangent stays
  // orthogonal even as the forearm passes through the vertical.
  const phi=(r+s*roll)*rad,flexion=smooth((beta-r-3)/66);
  face=add([0,-1,0],[s*Math.cos(phi),0,Math.sin(phi)],flexion*2.5);
  palm=add([0,-1,0],[s*Math.cos(beta*rad),0,Math.sin(beta*rad)],mix(-2.5,.55,smooth((r-20)/65)))
 }else{
  const flex=smooth((beta-r-22)/68);
  const dir=(angle,spread)=>[s*spread,-Math.sin(angle*rad)*Math.sqrt(1-spread**2),-Math.cos(angle*rad)*Math.sqrt(1-spread**2)];
  const aa=clamp(r,-26,66)-roll;
  a=dir(aa,.135-.103*flex);
  const bb=clamp(beta-roll,aa,Math.min(aa+112,151));
  b=dir(bb,-.027-.325*flex);
  face=[-s*.44*flex,-Math.cos(aa*rad),Math.sin(aa*rad)];
  palm=[-s*mix(2.7,1.4,flex),-Math.cos(bb*rad),Math.sin(bb*rad)]
 }
 const upper=sub(elbow,shoulder),lower=sub(wrist,elbow);
 const e=add(centre,a,Math.hypot(...upper));
 const q1=align(upper,[0,-1,0],a,face),q2=align(lower,[0,-1,0],b,palm);
 return {shoulder,elbow,centre,e,qb,q1,q2,lift}
}
function turning(t){
 // Coarse key poses only. The rotation cannot be triangulated.
 const keys=[[0,0],[.25,-88],[.49,0],[.74,86],[1,171]];
 for(let j=1;j<keys.length;j++){
  const [l,a]=keys[j-1],[r,b]=keys[j];
  if(t<=r)return mix(a,b,smooth((t-l)/(r-l)))
 }
 return 171
}
// Perspective can shorten one projected upper arm more than the other.
// Use a bounded, local ratio only when all four endpoints are visible.
// The sign of the out-of-plane component is still a modelling assumption.
function projectionRatio(c,t){
 let sum=0,weight=0;
 for(let d=-2;d<=2;d++){
  const p=c.frames[t+d]?.[1];
  if(!p||p.slice(0,4).some(x=>!x))continue;
  const l=Math.hypot(...sub(p[2],p[0])),r=Math.hypot(...sub(p[3],p[1]));
  if(Math.min(l,r)<35)continue;
  const w=[1,.56,.18][Math.abs(d)];
  sum+=clamp(Math.log(l/r),-.19,.19)*w;weight+=w
 }
 return weight>0?sum/weight:0
}
function estimate(m,i,f,neutral=false){
 const fit=m.fit3d,s=fit.shape;
 const track=fit.tracks[i],j=Math.floor(f),k=Math.min(j+1,track.length-1);
 const row=track[j].map((a,n)=>mix(a,track[k][n],f-j));
 const side=isSide(i),turningBody=i===6,back=isBack(i),sign=(back||i===5)?-1:1;
 const lean=mix(fit.lean[i][j],fit.lean[i][k],f-j);
 const roll=turningBody?0:sign*clamp(Math.atan(lean)/rad*.79,-6,6);
 const tilt=side||turningBody?0:clamp((row[4]*sign-roll)*rad*.172,-.024,.024);
 const diff=i<2?mix(projectionRatio(m.clips[i],j),projectionRatio(m.clips[i],k),f-j):0;
 const arms=[-1,1].map(x=>{
  const u=x===sign?1:0;
  const projection=Math.exp(Math.min(0,(u?-1:1)*diff)*smooth((row[u]-55)/65)*.92);
  return arm(x,row[u],row[u+2],side||turningBody,tilt,roll,neutral,projection)
 });
 // Normalize silhouette bands against the rest atlas. D is its model
 // shoulder-to-hip length. The estimated scales do not define girths.
 const D=.508;
 const shoulder=clamp(s[0]*D/.370,.84,1.14);
 const widths=[shoulder,clamp(s[2]*D/.239,.85,1.29),clamp(s[3]*D/.315,.86,1.2),clamp((s[1]-s[0])*D/.174,.73,1.22)];
 const profile=[clamp(s[4]*D/.201,.8,1.2),clamp(s[5]*D/.201,.83,1.21),clamp(.48+.52*shoulder,.91,1.09),1];
 const gain=m.height/169.824;
 if(neutral)return {arms,root:ident,trunk:ident,head:ident,move:zero,gain,widths:[1,1,1,1],profile:[1,1,1,1]};
 const yaw=turningBody?turning(f/(track.length-1)):0;
 const offset=clamp(row[5]*sign,-.28,.28);
 const gaze=side?-sign*(i===7?44:i===8?33:55):turningBody?clamp(-yaw*.16,-18,18):i===4?15:0;
 const move=side?[0,-clamp(.012+.17*offset,.003,.064),0]:[turningBody?0:clamp(.35*offset-.18*roll*rad,-.028,.028),-.016,0];
 const head=product(Z(gaze),X(i===0?-7:side?-2:-3));
 return {arms,root:Z(yaw),trunk:side?X(roll):Y(roll),head,move,gain,widths,profile}
}


const button=(k,label,hint='')=>`<button type="button" data-pb="${k}" ${hint?'aria-label="'+hint+'" title="'+hint+'"':''}>${label}</button>`;
function panel(ref,time){
 return `<div id="pb-stage">
 <div class="pb-bar"><div class="pb-group">${button('tissue','肌肉')+button('blade','肩带')+button('skeleton','骨架')}</div>
 <div class="pb-group">${button('region','上身')+button('full','全身')}</div></div>
 <div class="pb-scene">
 <canvas id="pb-model" tabindex="0" aria-label="三维姿态。拖动或方向键旋转，滚轮或双指缩放，按住 Shift 拖动平移。点击肌肉查看名称。"></canvas>
 <div class="pb-sign"><span class="ps-tc">${time} s</span><span class="pb-badge"></span></div>
 <div class="pb-tools">${button('plus','＋','放大')+button('minus','−','缩小')+button('pan','✥','切换平移与旋转')+button('reset','↺','恢复起始镜头')}</div>
 <button type="button" class="pb-ref" data-pb="source" title="恢复拍摄方向">${ref}<span>原片剪影</span></button>
 <div class="pb-picked" hidden></div><div class="pb-msg" role="status">正在载入三维网格…</div></div>
 <div class="pb-strip"><div class="pb-group">${button('front','正')+button('right','右侧')+button('back','背')+button('left','左侧')}</div>
 ${button('template','原始模板','与未拟合的解剖模型对照')+button('expand','⛶','展开三维视窗')}</div>
 </div>`
}
function notes(m,i){
 const [sj,sw,w,h,wd,hd]=m.fit3d.shape;
 const percent=x=>Math.round(x*100)+'%';
 const note=i===6?'这一段转身遮挡多。转动方向按原片分段设定，转角和双臂只作示意。':isSide(i)?'侧拍只跟踪靠近镜头的手臂，另一臂按近侧补全。头朝向参考画面，不能量颈部前伸。':i===1?'手腕在高位出了画面，前臂方向用轮廓和相邻帧补全。':i===0?'肘部短暂离开画面，缺失段结合轮廓和前后帧估计。':'模型保留镜头里看到的肩线和躯干偏移。镜头倾斜也会影响结果。';
 return `<div class="pb-foot"><span>拖动旋转 · 滚轮或双指缩放 · 点选肌肉</span>
 <div>${button('detail','高清网格')+button('save','导出当前姿态 ↓')}</div></div>
 <div class="pb-scale"><b>个人拟合</b><div><small>外肩宽 / 髋宽</small><strong>${(sw/h).toFixed(2)}</strong></div><div><small>腰宽 / 髋宽</small><strong>${(w/h).toFixed(2)}</strong></div><div><small>腰深 / 腰宽</small><strong>${(wd/w).toFixed(2)}</strong></div></div>
 <p class="pb-note">${note} 轮廓比例来自视频投影，均为估计值。肩胛运动、肌肉形状和下肢站姿由模板补全。</p>
 <details class="pb-why"><summary>哪些地方按我的视频做了调整？</summary>
 <p>先用正背面站姿和侧拍轮廓定形。以肩到髋的画面距离为 100%，两肩点间距约 ${percent(sj)}，外肩宽 ${percent(sw)}，腰宽 ${percent(w)}，髋宽 ${percent(h)}，腰深 ${percent(wd)}，髋深 ${percent(hd)}。各段用同一组比例，沿躯干平滑过渡。这些是投影宽度，不能换算成腰围或臀围。</p>
 <p>整体按 ${m.height} cm 缩放。体重 ${m.weight} kg 只存入档案，不推算肌肉量。原片提供肩线、头部相对位置、躯干偏移、上臂与前臂的画面方向。模型按固定骨段长度重建，补足遮挡和深度，再在相邻帧间插值。单机位不能还原精确三维关节角、骨骼排列、肌力或张力。</p>
 <p>点左下角剪影可回到拍摄方向。点「原始模板」可在当前角度查看调整前的网格。导出得到轻量 GLB 静态模型，包含当前图层的完整身体，文件仅在本机生成。红色表示选中的结构或肩带范围。</p>
 </details>`
}
const credits=`<p>三维解剖网格改编自 <a href="https://github.com/Z-Anatomy/Models-of-human-anatomy" target="_blank" rel="noopener noreferrer">Z-Anatomy 2023</a>（Kousaku Okubo、Gauthier Kervyn）。BodyParts3D © The Database Center for Life Science，<a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>。头和手基于 Dan Ulrich / Blender Studio（CC0）。网格经过分层、形状拟合和动作绑定，模型及专用阅读器以 <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> 提供。</p>`;
const qs=q=>document.querySelector(q);
let live=null,cached=null;
function release(){
 if(!live)return;
 const v=live;live=null;
 v.ro.disconnect();v.abort.abort();clearTimeout(v.hq);cancelAnimationFrame(v.request);
 v.engine?.dispose();document.body.classList.remove('pb-open')
}
function params(v,model){
 const area=[9,29,250,110,269,290,286,289,235,45,299,221,222,133];
 const blade=v.mode==='blade';
 const hidden=new Set(model.meshes.filter(m=>{
  if(v.mode==='skeleton')return m.k!==-1&&m.role!==-20;
  if(blade&&m.k>=0)return !area.includes(m.k);
  return false
 }).map(m=>m.i));
 const emphasis=new Set(blade?[110,269,290,286,289,235]:[]);
 return {mode:'normal',selected:v.selected,hidden,emphasis,fascia:false,pose:estimate(v.m,v.i,v.f,v.neutral)}
}
function paint(v,fast){
 if(v!==live||!v.quick||!v.canvas.isConnected)return;
 const asset=(!fast&&v.hd&&v.body)||v.quick;
 if(!v.state||v.state.asset!==asset){
  v.state={asset,...params(v,asset.model)}
 }else{
  v.state.pose=estimate(v.m,v.i,v.f,v.neutral);v.state.selected=v.selected
 }
 const aspect=v.canvas.clientWidth/Math.max(1,v.canvas.clientHeight);
 const h=v.m.height/169.824;
 const reach=v.i<=1;
 const span=v.full?(reach?2.34:1.89):reach?1.45:1.2;
 const width=reach?1.79:v.full?.94:.9;
 const cam={yaw:v.yaw,pitch:v.pitch,span:v.span=Math.max(span,width/aspect)*h/v.zoom,
  center:add([0,0,h*(v.full?(reach?1.03:.855):reach?1.36:1.193)],v.panOffset)};
 v.state.density=fast?1.05:Math.min(Math.max(1.65,window.devicePixelRatio||1),2,Math.sqrt(3200000/Math.max(1,v.canvas.clientWidth*v.canvas.clientHeight)));
 v.engine.render(asset,cam,v.state,fast);
 v.stage.dataset.ready='yes';
 v.stage.dataset.view=Math.round(v.yaw)+','+Math.round(v.pitch);
 v.stage.dataset.frame=v.f.toFixed(2);
 v.stage.dataset.mesh=asset===v.body?'body':'quick'
}
function render(v,fast=false){
 if(!v||v!==live)return;
 clearTimeout(v.hq);
 v.fast=fast;
 if(!v.request)v.request=requestAnimationFrame(()=>{v.request=0;paint(v,v.fast)});
 if(fast)v.hq=setTimeout(()=>render(v),170)
}
function marker(v,k,on){
 const b=v.stage.parentNode.querySelector('[data-pb="'+k+'"]')||qs('[data-pb="'+k+'"]');
 if(b)b.setAttribute('aria-pressed',String(on))
}
const directions={front:0,right:-90,back:180,left:90};
function sync(v){
 if(!v||v!==live)return;
 for(const k of ['tissue','blade','skeleton'])marker(v,k,k===v.mode);
 for(const [k,y] of Object.entries(directions))marker(v,k,Math.abs((v.yaw-y)%360)<.25&&Math.abs(v.pitch)<.1&&v.i!==6);
 for(const [k,on] of Object.entries({template:v.neutral,full:v.full,region:!v.full,pan:v.pan,detail:v.hd,expand:v.big}))marker(v,k,on);
 v.stage.querySelector('.pb-badge').textContent=v.neutral?'未拟合':v.i===6?'转身示意':'视频拟合';
 v.stage.querySelector('[data-pb=template]').textContent=v.neutral?'返回我的体态':'原始模板';
 const tip=v.stage.querySelector('.pb-picked');tip.hidden=v.selected<0;
 const m=v.quick?.model.meshes[v.selected];
 if(m)tip.textContent=m.k>=0?bones.get(m.k)||m.name:m.k===-1?m.name:'外形模板';
 const detail=qs('[data-pb=detail]');
 const save=qs('[data-pb=save]');if(save)save.disabled=v.neutral||!v.quick;
 if(detail)detail.textContent=v.loading?'载入中…':v.hd?'高清已开':'高清网格'
}
function reset(v,start=false){
 v.panOffset=[0,0,0];v.pan=false;v.zoom=1;
 v.yaw=start&&v.i===2?-26:viewOf(v.i);v.pitch=start&&v.i===2?3:0;
 sync(v);render(v)
}
function setFrame(f,fast=false){
 if(!live)return;
 live.f=f;
 if(live.neutral){live.neutral=false;sync(live)}
 render(live,fast)
}
function notice(v,text){
 const e=v.stage.querySelector('.pb-msg');e.hidden=!text;e.textContent=text
}
async function high(v){
 if(v.loading||!v.quick)return;
 if(v.body){v.hd=!v.hd;sync(v);return render(v)}
 v.loading=true;sync(v);
 try{
  const model=await AnatomyGL.read('body',v.abort.signal);
  if(v!==live)return;
  v.body=v.engine.upload(prepare(model));v.hd=true;render(v)
 }catch(e){
  if(v===live){notice(v,'高清暂不可用，已保留轻量网格');setTimeout(()=>notice(v,''),2600)}
 }finally{v.loading=false;sync(v)}
}

async function save(v){
 if(!v.quick)return;
 const model=v.quick.model,frame=Math.round(v.f),sec=v.m.clips[v.i].frames[frame][0]/1000;
 const name='Forma-'+(v.neutral?'template':sec.toFixed(1)+'s')+'-'+v.mode;
 try{
  const blob=await PoseExport.glb(model,shader,params(v,model),name);
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name+'.glb';
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 }catch(e){console.error(e);notice(v,'导出失败，请尝试使用支持 WebGL 2 的浏览器');setTimeout(()=>notice(v,''),3800)}
}
function expand(v){
 v.big=!v.big;document.body.classList.toggle('pb-open',v.big);
 v.stage.closest('.ps-video').classList.toggle('pb-wide',v.big);
 sync(v);render(v)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-pb]'),v=live;if(!b||!v)return;
 const k=b.dataset.pb;
 if(k==='save'){PoseLab.stop();setFrame(Math.round(v.f));return save(v)}
 if(k==='detail')return high(v);
 if(k==='expand')return expand(v);
 if(k==='template'){PoseLab.stop();v.neutral=!v.neutral;v.selected=-1}
 if(k==='pan')v.pan=!v.pan;
 if(k==='plus'||k==='minus')v.zoom=clamp(v.zoom*(k==='plus'?1.23:1/1.23),.6,5);
 if(k==='reset'||k==='source'){
  if(k==='source')v.neutral=false;
  v.selected=-1;return reset(v)
 }
 if(k==='region'||k==='full'){v.full=k==='full';v.zoom=1;v.panOffset=[0,0,0]}
 if(['tissue','blade','skeleton'].includes(k)){v.mode=k;v.selected=-1;v.state=null}
 if(Object.hasOwn(directions,k)){v.yaw=directions[k]+(v.i===6?turning(v.f/(v.m.clips[v.i].frames.length-1)):0);v.pitch=0;v.panOffset=[0,0,0]}
 sync(v);render(v)
});
function wire(v){
 const c=v.canvas,points=new Map();
 const on=(el,name,cb)=>el.addEventListener(name,cb,{signal:v.abort.signal,passive:false});
 const distance=()=>Math.hypot(...sub(...points.values()));
 const point=e=>[e.clientX,e.clientY];
 let delta=0,stamp=0;
 on(c,'pointerdown',e=>{
  if(!points.size){delta=0;stamp=performance.now()}
  points.set(e.pointerId,point(e));c.setPointerCapture(e.pointerId);e.preventDefault()
 });
 on(c,'pointermove',e=>{
  const before=points.get(e.pointerId);if(!before)return;
  const pinch=points.size===2?distance():0;
  const [dx,dy]=sub(point(e),before);points.set(e.pointerId,point(e));
  delta+=Math.abs(dx)+Math.abs(dy);
  if(pinch>3){v.zoom=clamp(v.zoom*distance()/pinch,.6,5);delta+=8}
  else if(v.pan||e.shiftKey||e.buttons===2){
   const {x,y}=AnatomyGL.basis(v),scale=(v.span||1)/c.clientHeight;
   v.panOffset=add(add(v.panOffset,x,-dx*scale),y,dy*scale).map(val=>clamp(val,-1.1,1.1))
  }else{
   v.yaw-=dx*.51;v.pitch=clamp(v.pitch+dy*.43,-81,81)
  }
  render(v,true)
 });
 on(c,'pointerup',e=>{
  points.delete(e.pointerId);
  if(!points.size&&v.quick&&delta<5&&performance.now()-stamp<600){
   const r=c.getBoundingClientRect(),id=v.engine.identify((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
   v.selected=v.selected===id?-1:id
  }
  sync(v);render(v)
 });
 on(c,'pointercancel',e=>{points.delete(e.pointerId);render(v)});
 on(c,'contextmenu',e=>e.preventDefault());
 on(c,'wheel',e=>{e.preventDefault();v.zoom=clamp(v.zoom*Math.exp(-.0017*e.deltaY),.6,5);render(v,true)});
 on(document,'keydown',e=>{
  if(v.big&&e.key==='Escape')return expand(v);
  if(e.target!==c)return;
  if(e.key==='Home')return reset(v);
  if(!e.key.startsWith('Arrow'))return;
  e.preventDefault();v.yaw+=e.key==='ArrowLeft'?-10:e.key==='ArrowRight'?10:0;
  v.pitch=clamp(v.pitch+(e.key==='ArrowUp'?7:e.key==='ArrowDown'?-7:0),-81,81);sync(v);render(v,true)
 });
 v.ro=new ResizeObserver(()=>render(v));v.ro.observe(c)
}
async function mount(m,i,f){
 const stage=qs('#pb-stage');if(!stage)return;
 if(live?.stage===stage){
  Object.assign(live,{m,i,f,selected:-1,neutral:false});return reset(live)
 }
 release();
 const canvas=stage.querySelector('canvas');
 const v=live={m,i,f,canvas,stage,mode:'tissue',selected:-1,abort:new AbortController(),hd:false,neutral:false,big:false,full:false};
 wire(v);reset(v,true);
 try{
  v.engine=AnatomyGL.make(canvas,shader);
  if(!cached)cached=prepare(await AnatomyGL.read('quick',v.abort.signal));
  if(v!==live)return;
  v.quick=v.engine.upload(cached);paint(v,false);sync(v);notice(v,'');
  if(window.innerWidth>=980&&window.EMBEDDED&&v===live)setTimeout(()=>{if(v===live&&!v.body&&!v.loading)high(v)},800)
 }catch(e){
  if(v!==live)return;
  console.error(e);notice(v,location.protocol==='file:'&&!window.EMBEDDED?'请打开内嵌模型的离线报告或网站，也可切换至二维剪影。':'三维网格未能载入，请检查 WebGL 2 支持或切换至二维剪影。')
 }
}
return {panel,notes,credits,mount,setFrame,release}
})();

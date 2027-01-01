'use strict';
// Forma anatomical 3D viewer. CC BY-SA 4.0. Z-Anatomy (2023), BodyParts3D.
// Coordinates are retained in the atlas system: +X subject's left, +Y dorsal, +Z superior, in metres.
const AnatomyGL=(()=>{
const rad=Math.PI/180;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const plus=(p,v,t=1)=>[p[0]+v[0]*t,p[1]+v[1]*t,p[2]+v[2]*t];
const minLen=(box,i)=>box[i+3]-box[i];
function basis(cam){
 const a=cam.yaw*rad,b=cam.pitch*rad,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 const x=[ca,sa,0],y=[-sa*sb,ca*sb,cb],z=[sa*cb,-ca*cb,sb];
 const d=1.12+cam.span*1.94;
 return {x,y,z,d,rotation:[x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]]}
}
function ray(cam,aspect,uv){
 const {x,y,z,d}=basis(cam);
 const delta=plus(x.map(n=>n*(uv[0]-.5)*cam.span*aspect),y,(.5-uv[1])*cam.span);
 return [plus(cam.center,delta),plus(z.map(n=>-n),delta,1/d)]
}
const valid=new Set([-2,...depthNames.filter(t=>(!(t[2]>=17&&t[2]<=20)||[186,262,263,293].includes(t[0]))&&t[0]!==331).map(t=>t[0])]);
async function read(id,signal){
 const url=assetUrl('assets/depth/'+id+'.f3');
 let stream;
 if(url.startsWith('data:')){
  // Avoid a second very large data URL and a full decoded string in offline documents.
  let cursor=url.indexOf(',')+1;
  stream=new ReadableStream({pull(control){
   if(cursor>=url.length){control.close();return}
   const part=url.slice(cursor,cursor+262144);cursor+=part.length;
   if(Uint8Array.fromBase64)control.enqueue(Uint8Array.fromBase64(part));
   else{
    const str=atob(part),out=new Uint8Array(str.length);
    for(let j=0;j<str.length;j++)out[j]=str.charCodeAt(j);
    control.enqueue(out)
   }
  }})
 }else{
  const response=await fetch(url,{signal});
  if(!response.ok)throw Error('Model HTTP '+response.status);
  stream=response.body
 }
 const buf=await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const dv=new DataView(buf);
 if(dv.getUint32(0)!==0x46413033)throw Error('Invalid atlas');
 const len=dv.getUint32(4,true),data=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,len)));
 let off=(8+len+3)&~3,triangles=0;
 const meshes=data.meshes.map((m,i)=>{
  const {k,box:b,nv,ni}=m;
  if(!valid.has(k)||!ni||ni%3||nv<3||b.length!==6||!b.every(Number.isFinite))throw Error('Invalid anatomy mesh');
  const verts=new Uint16Array(buf,off,nv*6);off+=nv*12;
  const indices=nv>65535?new Uint32Array(buf,off,ni):new Uint16Array(buf,off,ni);
  off=(off+indices.byteLength+3)&~3;triangles+=ni/3;
  const dims=[0,1,2].map(j=>minLen(b,j));
  const axis=typeof Fibers!=='undefined'?Fibers.axis(k,m.side,b):[0,0,1];
  return {...m,i,verts,indices,dims,axis,mid:dims.map((v,j)=>b[j]+v*.5),radius:Math.hypot(...dims)*.5,min:b.slice(0,3)}
 });
 const complete=id==='shoulder' ? data.region==='shoulder'&&[110,269,290].every(k=>meshes.some(m=>m.k===k&&m.side==='r'))
  : meshes.some(m=>m.part==='skin')&&new Set(meshes.map(m=>m.k)).size===valid.size;
 if(!data.athletic||!complete||off!==buf.byteLength||meshes.length>1023)throw Error('Model data incomplete');
 return {meshes,triangles,id,blend:!!data.blend}
}
// Project a single ray through all structures. Hit testing does not depend on visible colours or picking textures.
function intersect(m,o,d){
 let t0=-Infinity,t1=Infinity;
 for(let i=0;i<3;i++){
  if(Math.abs(d[i])<1e-9){if(o[i]<m.box[i]||o[i]>m.box[i+3])return Infinity;continue}
  const a=(m.box[i]-o[i])/d[i],b=(m.box[i+3]-o[i])/d[i];
  t0=Math.max(t0,Math.min(a,b));t1=Math.min(t1,Math.max(a,b));
  if(t0>t1)return Infinity
 }
 const v=m.verts,tr=m.indices,b=m.box,f=m.dims;
 // Use local integer coordinates to avoid allocating a second copy of the geometry.
 const ox=(o[0]-b[0])*65535/f[0],oy=(o[1]-b[1])*65535/f[1],oz=(o[2]-b[2])*65535/f[2],
 dx=d[0]*65535/f[0],dy=d[1]*65535/f[1],dz=d[2]*65535/f[2];
 let near=Infinity;
 for(let i=0;i<tr.length;i+=3){
  const a=tr[i]*6,j=tr[i+1]*6,k=tr[i+2]*6,ax=v[a],ay=v[a+1],az=v[a+2];
  const bx=v[j]-ax,by=v[j+1]-ay,bz=v[j+2]-az,cx=v[k]-ax,cy=v[k+1]-ay,cz=v[k+2]-az;
  const px=dy*cz-dz*cy,py=dz*cx-dx*cz,pz=dx*cy-dy*cx,det=bx*px+by*py+bz*pz;
  if(Math.abs(det)<1e-7)continue;
  const tx=ox-ax,ty=oy-ay,tz=oz-az,u=(tx*px+ty*py+tz*pz)/det;
  if(u<0||u>1)continue;
  const qx=ty*bz-tz*by,qy=tz*bx-tx*bz,qz=tx*by-ty*bx,w=(dx*qx+dy*qy+dz*qz)/det;
  if(w<0||u+w>1)continue;
  const dist=(cx*qx+cy*qy+cz*qz)/det;
  if(dist<near)near=dist
 }
 return near
}
function layers(model,cam,aspect,uv,fascia){
 const [o,d]=ray(cam,aspect,uv), hits=[];
 for(const m of model.meshes){
  if((!fascia&&m.k>=314)||m.part==='hand'||m.part==='foot')continue;
  const t=intersect(m,o,d);
  if(t!==Infinity)hits.push({id:m.i,t,point:plus(o,d,t)})
 }
 hits.sort((a,b)=>a.t-b.t);
 // A continuous portrait shell occludes structures, but is never an atlas selection.
 const shell=hits.findIndex(h=>model.meshes[h.id].k===-2);
 return shell<0?hits:hits.slice(0,shell)
}
// No external textures or network dependency. Surface detail stays in anatomical coordinates.
const surfaceVS=rig=>`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in float occlusion;
layout(location=3) in float material;
uniform mat3 view;
uniform vec3 dims,origin,center;
uniform vec3 scale;
out vec3 point,worldN;
out float ao,mat;
${rig?.vertex||''}
void main(){
 point=origin+position*dims;
 worldN=normal;ao=occlusion;mat=material;
 vec3 q=view*(${rig?'pose(point)':'point'}-center);
 gl_Position=vec4(q.x*scale.x,q.y*scale.y,-q.z*.29,1.-q.z*scale.z);
}`;
function surfaceFS(rig){
 const fibers=typeof Fibers==='undefined'?`
 vec3 fiberAxisAt(vec3 p,vec3 a,float k){return a;}
 vec3 fiberDetail(vec3 p,vec3 n,vec3 axis,float pixel){return vec3(1.,0.,0.);}`:Fibers.glsl;
 return `#version 300 es
 precision highp float;
 precision highp int;
 in vec3 point,worldN;
 in float ao,mat;
 uniform mat3 view;
 uniform vec3 axis;
 uniform float pixel;
 uniform vec4 info; // original anatomical key, mesh id, selection, render style
 uniform vec3 aperture; // viewport circle. Negative style is hidden only inside this circle.
 uniform int fast;
 layout(location=0) out vec4 ink;
 layout(location=1) out vec4 label;
 ${rig?.fragment||''}
 ${fibers}
 void main(){
  float key=info.x;
  bool inside=aperture.z>0. && distance(gl_FragCoord.xy,aperture.xy)<aperture.z;
  if(info.w<-.5 && inside)discard;
  bool portrait=key<=-2.,bone=key<0.,fascia=key>=314.,picked=info.z>0.5&&(aperture.z==0.||inside),ghost=info.w>0.5;
  float tendon=key==26.?1.:smoothstep(.12,.86,mat);
  vec3 wn=normalize(worldN);
  float hue=fract(key*.61803398875);
  vec3 color=mix(vec3(.876,.881,.898),vec3(.951,.952,.959),hue);
  float strand=1.,silk=0.;
  if(!bone && !fascia && !ghost){
   vec3 f=normalize(fiberAxisAt(point,axis,key));
   vec3 details=fiberDetail(point,wn,f,fast==1?pixel*1.2:pixel);
   vec3 side=cross(wn,f);
   side=side*inversesqrt(max(.002,dot(side,side)));
   wn=normalize(wn+details.y*side+details.z*cross(side,wn));
   strand=mix(1.+1.34*(details.x-1.),1.,.27*tendon);
   // Soft longitudinal sheen at tendinous insertions, oriented along the local bundle.
   vec3 tangent=f-wn*dot(wn,f);
   vec3 T=view*tangent*inversesqrt(max(.035,dot(tangent,tangent)));
   float oblique=dot(T,normalize(vec3(-.33,.44,1.)));
   silk=pow(max(0.,1.-oblique*oblique),9.)*(.019+.049*tendon);
  }
  vec3 N=normalize(view*${rig?'poseNormal(wn)':'wn'});
  if(N.z<0.)N=-N;
  vec2 eye=vec2(0.);
  if(portrait){
   color=vec3(.949,.948,.945)*(1.-.28*mat);
   if(point.z<.92&&point.z>.67){
    // Fade the distal tendons into the palmar folds. Both are model-space.
    float cuff=smoothstep(.835,.891,point.z);
    float g=(abs(point.x)+.18*point.z-.20*point.y)*1000.;
    color*=1.-.055*cuff;
    strand+=cuff*(.013*sin(2.75*g)+.009*sin(4.26*g+.44*cos(.23*g)));
   }
   if(key< -2.5){
    // The eyelid warp flattens the corneal cap. Recover iris roundness
    // and a continuous specular normal across the three eye surfaces.
    eye=vec2(point.x-sign(point.x)*.03055,point.z-1.59125)*1000.;
    float d=length(eye),a=atan(eye.y,eye.x+.00001);
    float radial=.021*sin(a*42.+.17*sin(a*9.))+.018*sin(a*65.+d*.49);
    float tone=.50-.135*smoothstep(4.1,5.51,d)+radial;
    tone=mix(.197,tone,smoothstep(2.14,2.48,d));
    tone=mix(tone,.852,smoothstep(5.35,5.77,d));
    color=vec3(tone,tone+.014,tone+.025)*(.98-.24*smoothstep(.1,3.8,eye.y));
    N=normalize(view*vec3(eye.x,-10.9,eye.y-1.4));
   }
  }else if(bone)color=mat>1.5?vec3(.8,.83,.86):vec3(.953,.941,.911);
  else if(fascia)color=vec3(.785,.849,.878);
  else color=mix(color,vec3(.991,.984,.974),tendon);
  if(info.w< -1.5)color=mix(vec3(.99,.82,.563),vec3(.999,.881,.702),mat>.5?1.:0.);
  if(ghost&&!portrait)color=info.w>1.5?vec3(.782,.802,.826):vec3(.83,.844,.858);
  if(picked)color=mix(vec3(.874,.147,.155),vec3(1.,.612,.59),tendon*.81);
  ${rig?'color=paint(color,tendon,ao);':''}
  vec3 keyL=normalize(vec3(-.49,.68,.61));
  float lit=max(dot(N,keyL)*.72+.28,0.);
  float fill=max(dot(N,normalize(vec3(.78,.12,.56))),0.);
  float rim=pow(max(0.,1.-N.z),3.);
  float spec=pow(max(0.,dot(N,normalize(keyL+vec3(0,0,1)))),bone?26.:43.);
  float broad=pow(max(0.,dot(N,normalize(vec3(.63,.37,1.)))),17.);
  float occ=mix(.16,1.,ao);
  float light=.326+.526*lit+.155*fill+.055*N.y;
  if(portrait)light=.295+.626*lit+.132*fill+.047*N.y;
  vec3 under=(picked?vec3(.063,.009,.019):vec3(.039,.045,.058))*(1.-lit);
  vec3 sum=(color*light+under)*strand;
  sum+=(vec3(1.,.975,.95)*spec*(bone?.06:.071)+broad*vec3(.068,.074,.081))*(portrait?.605:1.);
  sum+=vec3(.28,.297,.325)*rim*(.33+.67*max(0.,N.y))*(portrait?.46:1.);
  sum+=vec3(1.,.948,.903)*silk*lit;
  sum*=occ;
  if(key< -2.5){
   float glint=pow(max(0.,dot(N,normalize(vec3(-.161,.001,.987)))),241.);
   sum+=glint*vec3(.54,.564,.593);
  }
  if(ghost)sum=mix(sum,vec3(.97,.974,.985),info.w>1.5?.57:.42);
  ink=vec4(sum,1.);
  float id=info.y+1.;
  label=vec4(mod(id,256.)/255.,floor(id/256.)/255.,N.xy*.5+.5);
 }`
}
const quadVS=`#version 300 es
out vec2 uv;
void main(){
 vec2 q=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 uv=q;gl_Position=vec4(q*2.-1.,0.,1.);
}`;
const compositeFS=`#version 300 es
 precision highp float;
 precision highp sampler2D;
 uniform sampler2D colors,ids,depths;
 uniform vec2 px;
 uniform float meters,invD,selected;
 uniform int fast;
 in vec2 uv;
 out vec4 frag;
 float decode(vec2 e){return dot(round(e*255.),vec2(1.,256.))-1.;}
 float height(vec2 p){
  float z=texture(depths,p).r*2.-1.;
  return z>.9999?-4.:z/(z*invD-.29);
 }
 void main(){
  vec4 col=texture(colors,uv);
  if(col.a<.5){
   frag=vec4(0.);
   // Repair single subpixel pinholes between adjacent triangles. Preserve
   // open silhouettes, the gaps between fingers and the dissection aperture.
   if(fast==0){
    vec4 l=texture(colors,uv-vec2(px.x,0)),r=texture(colors,uv+vec2(px.x,0));
    vec4 t=texture(colors,uv-vec2(0,px.y)),b=texture(colors,uv+vec2(0,px.y));
    if(l.a+r.a+t.a+b.a>3.97)frag=(l+r+t+b)*.25;
   }
   return;
  }
  vec4 data=texture(ids,uv);
  float id=decode(data.xy);
  if(fast==0){
   float center=height(uv);
   vec2 n=data.zw*2.-1.;
   vec3 N=vec3(n,sqrt(max(0.,1.-dot(n,n))));
   float ao=0.,edge=0.;
   vec2 dir=vec2(.924,.383);
   float r=clamp(.014/meters,7.,56.);
   for(int i=0;i<12;i++){
    float u=(float(i)+.5)/12.;
    vec2 v=dir*(1.9+u*u*r);
    float h=height(uv+px*v)-center;
    vec3 dv=vec3(v*meters,h);
    float f=length(dv);
    ao+=max(0.,dot(dv,N)/f-.085)*(1.-smoothstep(.001,.039,f));
    if(i<4&&id!=decode(texture(ids,uv+px*dir*1.45).xy))edge+=.25;
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
   }
   col.rgb*=1.-min(.355,ao*.083);
   if(selected==id)col.rgb+=vec3(.084,.023,.022)*edge;
   else col.rgb*=1.-edge*.132;
  }
  frag=col;
 }`;
function make(canvas,rig=null){
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 if(!gl)throw Error('WebGL2 unavailable');
 const resources=[];
 const own=(kind,o)=>{resources.push([kind,o]);return o};
 function link(v,f,names){
  const program=own('Program',gl.createProgram());
  for(const [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
   const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader);gl.deleteShader(shader)
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  const uniforms=Object.fromEntries(names.split(' ').map(n=>[n,gl.getUniformLocation(program,n)]));
  return {program,...uniforms}
 }
 const surf=link(surfaceVS(rig),surfaceFS(rig),'view dims origin center scale info axis pixel fast aperture'+(rig?' '+rig.uniforms:''));
 const post=link(quadVS,compositeFS,'colors ids depths px meters invD selected fast');
 function upload(model){
  const vb=own('Buffer',gl.createBuffer()),ib=own('Buffer',gl.createBuffer()),arrays=[];
  gl.bindVertexArray(null);
  const sizes=model.meshes.reduce(([a,b],m)=>[a+m.verts.byteLength,b+m.indices.byteLength],[0,0]);
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,sizes[0],gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,sizes[1],gl.STATIC_DRAW);
  let base=0,offset=0;
  for(const m of model.meshes){
   const vao=own('VertexArray',gl.createVertexArray());
   gl.bindVertexArray(vao);
   gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferSubData(gl.ARRAY_BUFFER,base,m.verts);
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,offset,m.indices);
   const fields=[[3,gl.UNSIGNED_SHORT,true,0],[3,gl.BYTE,true,6],[1,gl.UNSIGNED_BYTE,true,9],[1,gl.UNSIGNED_BYTE,false,10]];
   if(model.blend&&m.k!==-1)fields[3][2]=true;
   fields.forEach(([size,type,normal,at],j)=>{gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,size,type,normal,12,base+at)});
   arrays.push({vao,offset,type:m.nv>65535?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT});
   base+=m.verts.byteLength;offset+=m.indices.byteLength
  }
  gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,null);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);
  return {model,arrays}
 }
 function image(w,h,isDepth=false){
  const t=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,isDepth?gl.DEPTH_COMPONENT24:gl.RGBA8,w,h);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  return t
 }
 const target=own('Framebuffer',gl.createFramebuffer()),small=own('Framebuffer',gl.createFramebuffer());
 let width=0,height=0,items=[],flat,sw=0,sh=0;
 const C=gl.COLOR_ATTACHMENT0;
 function resize(w,h){
  if(width===w&&height===h)return;
  width=canvas.width=w;height=canvas.height=h;
  items.forEach(t=>gl.deleteTexture(t));if(flat)gl.deleteTexture(flat);
  gl.activeTexture(gl.TEXTURE0);
  items=[image(w,h),image(w,h),image(w,h,true)];
  gl.bindFramebuffer(gl.FRAMEBUFFER,target);
  items.forEach((tex,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,i<2?C+i:gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0));
  gl.drawBuffers([C,C+1]);
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer');
  const ratio=Math.min(.55,360/Math.max(w,h));sw=Math.max(1,Math.round(w*ratio));sh=Math.max(1,Math.round(h*ratio));
  flat=image(sw,sh);
  gl.bindFramebuffer(gl.FRAMEBUFFER,small);gl.framebufferTexture2D(gl.FRAMEBUFFER,C,gl.TEXTURE_2D,flat,0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 }
 function render(asset,cam,state,fast=false){
  const {model,arrays}=asset;
  const cw=canvas.clientWidth,ch=canvas.clientHeight;
  if(!cw||!ch)return;
  const mobile=cw<590;
  const density=state.density||Math.min(Math.max(devicePixelRatio||1,1.7),mobile?2.5:2,Math.sqrt(2500000/(cw*ch)));
  // Reuse the same framebuffer during motion. The simpler shader and smaller mesh reduce GPU load.
  resize(Math.max(2,Math.round(cw*density)),Math.max(2,Math.round(ch*density)));
  const {x,y,z,d,rotation}=basis(cam),hh=cam.span/2,hw=hh*width/height;
  const aspect=width/height;
  gl.bindFramebuffer(gl.FRAMEBUFFER,target);gl.viewport(0,0,width,height);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS);gl.disable(gl.BLEND);gl.disable(gl.DITHER);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.useProgram(surf.program);
  gl.uniformMatrix3fv(surf.view,false,rotation);gl.uniform3fv(surf.center,cam.center);gl.uniform3f(surf.scale,1/hw,1/hh,1/d);
  gl.uniform1f(surf.pixel,cam.span/height);gl.uniform1i(surf.fast,fast?1:0);
  const prepare=rig?.bindPose(gl,surf,state);
  const select=state.selected,alone=state.mode==='solo',xray=state.mode==='xray',probe=state.mode==='probe';
  const cut=state.aperture;
  if(cut)gl.uniform3f(surf.aperture,cut.u*width,(1-cut.v)*height,cut.r*width/cw);
  else gl.uniform3f(surf.aperture,0,0,0);
  let faces=0;
  function draw(m,style){
   const {vao,offset,type}=arrays[m.i];
   gl.bindVertexArray(vao);gl.uniform3fv(surf.origin,m.min);gl.uniform3fv(surf.dims,m.dims);gl.uniform3fv(surf.axis,m.axis);
   const id=m.k===-2?({skin:-2,eye:-3,iris:-4,pupil:-5}[m.part]||-2):m.k;
   if(prepare)prepare(m);
   gl.uniform4f(surf.info,id,m.i,m.i===select||state.emphasis?.has(m.k)?1:0,style);
   gl.drawElements(gl.TRIANGLES,m.ni,type,offset);faces+=m.ni/3
  }
  // Bounding-sphere rejection before each draw. Complete unclipped anatomy is always available for picking.
  // The palm stays detailed at any zoom. Selecting a hand structure exposes its layers.
  const focus=model.meshes[select],part=depthNames.find(t=>t[0]===focus?.k)?.[2];
  const outline=state.mode==='normal'&&!cut&&!state.fascia&&!state.hidden.size;
  // A forearm flexor may be picked through its tendon in the palm.
  const inHand=p=>p&&Math.abs(p[0])>.244&&p[2]>.66&&p[2]<.902;
  const hands=outline&&part!==9&&!inHand(state.anchor)&&!inHand(focus?.mid);
  const feet=outline&&part!==16&&cam.span>.56;
  if(probe)draw(model.meshes[select],0);
  else for(const m of model.meshes){
   if((!hands&&m.part==='hand')||(!feet&&m.part==='foot'))continue;
   if(m.i===select&&(alone||xray))continue;
   if(state.hidden.has(m.i)||(!state.fascia&&m.k>=314)||(alone&&m.k>=0))continue;
   // Rest-pose boxes cannot reject parts articulated by an optional motion rig.
   if(prepare){draw(m,0);continue}
   const dx=m.mid[0]-cam.center[0],dy=m.mid[1]-cam.center[1],dz=m.mid[2]-cam.center[2];
   const r=m.radius,scale=1-(dx*z[0]+dy*z[1]+dz*z[2]-r)/d;
   if(Math.abs(dx*x[0]+dy*x[1])-r>hw*scale||Math.abs(dx*y[0]+dy*y[1]+dz*y[2])-r>hh*scale)continue;
   draw(m,cut?.ids.has(m.i)?-1:state.references?.has(m.i)?-2:alone?2:xray?1:0)
  }
  if((alone||xray)&&select>=0){gl.clear(gl.DEPTH_BUFFER_BIT);draw(model.meshes[select],0)}
  gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  if(probe)return {faces,aspect};
  gl.useProgram(post.program);
  items.forEach((tex,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex)});
  gl.uniform1i(post.colors,0);gl.uniform1i(post.ids,1);gl.uniform1i(post.depths,2);
  gl.uniform2f(post.px,1/width,1/height);gl.uniform1f(post.invD,1/d);gl.uniform1f(post.meters,cam.span/height);gl.uniform1f(post.selected,cut?-1:select);gl.uniform1i(post.fast,fast?1:0);
  gl.drawArrays(gl.TRIANGLES,0,3);
  return {faces,aspect}
 }
 function scan(){
  const pix=new Uint8Array(sw*sh*4);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,target);gl.readBuffer(C+1);
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,small);
  gl.blitFramebuffer(0,0,width,height,0,0,sw,sh,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER,small);gl.readBuffer(C);
  gl.readPixels(0,0,sw,sh,gl.RGBA,gl.UNSIGNED_BYTE,pix);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const records=new Map(),mask=new Int16Array(sw*sh);
  for(let i=0;i<mask.length;i++){
   const v=i*4,id=mask[i]=pix[v]+pix[v+1]*256-1;
   if(id<0)continue;
   let a=records.get(id);if(!a){a={id,n:0,x:0,y:0,best:Infinity};records.set(id,a)}
   a.x+=i%sw;a.y+=Math.trunc(i/sw);a.n++
  }
  for(const a of records.values()){a.x/=a.n;a.y/=a.n}
  for(let i=0;i<mask.length;i++){
   const id=mask[i];if(id<0)continue;
   const a=records.get(id),x=i%sw,y=Math.trunc(i/sw);
   let e=(x-a.x)**2+(y-a.y)**2;
   if(e>=a.best)continue;
   if(mask[i-2]!==id||mask[i+2]!==id||mask[i+2*sw]!==id||mask[i-2*sw]!==id)e+=1600;
   if(e<a.best){a.best=e;a.u=(x+.5)/sw;a.v=1-(y+.5)/sh}
  }
  return records
 }
 // Read just the pixel under a resting pointer, using the full-size, depth-tested ID attachment.
 const sample=new Uint8Array(4);
 function identify(u,v){
  if(!width||!height||u<0||u>=1||v<0||v>=1||gl.isContextLost())return -1;
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,target);gl.readBuffer(C+1);
  gl.readPixels(Math.floor(u*width),height-1-Math.floor(v*height),1,1,gl.RGBA,gl.UNSIGNED_BYTE,sample);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);
  return sample[0]+sample[1]*256-1
 }
 function dispose(){
  items.forEach(t=>gl.deleteTexture(t));if(flat)gl.deleteTexture(flat);
  for(const [kind,o] of resources.reverse())gl['delete'+kind](o);
  resources.length=0;
  gl.getExtension('WEBGL_lose_context')?.loseContext()
 }
 return {render,upload,scan,identify,dispose}
}
return {make,read,layers,basis,ray,plus,dot,includes:k=>valid.has(k)}
})();

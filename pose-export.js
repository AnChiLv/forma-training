'use strict';
// Snapshot the displayed anatomy in a separate WebGL2 context. No video, measurements,
// camera, or application state are embedded in the file. Adaptation under CC BY-SA 4.0.
globalThis.PoseExport=(()=>{
 const align4=n=>Math.ceil(n/4)*4;
 const credit='Forma · Z-Anatomy (2023), Kousaku Okubo and Gauthier Kervyn, adapted and posed under CC BY-SA 4.0. BodyParts3D © The Database Center for Life Science, CC BY 4.0. Blender Human Base Meshes, Dan Ulrich, CC0.';
 function context(){
  const options={depth:false,stencil:false,antialias:false,preserveDrawingBuffer:false};
  let gl;
  if(typeof OffscreenCanvas!=='undefined'){
   try{gl=new OffscreenCanvas(1,1).getContext('webgl2',options)}catch{}
  }
  if(!gl&&typeof document!=='undefined'){
   const c=document.createElement('canvas');
   c.width=c.height=1;
   gl=c.getContext('webgl2',options)
  }
  if(!gl)throw Error('GLB 导出需要 WebGL 2。');
  return gl
 }
 function feedbackProgram(gl,shader){
  const program=gl.createProgram();
  const vertex=`#version 300 es
  precision highp float;
  layout(location=0) in vec3 position;
  layout(location=1) in vec3 normal;
  layout(location=2) in float occlusion;
  layout(location=3) in float material;
  uniform mat3 view;
  uniform vec3 dims,origin,center,scale;
  out vec3 point,worldN;
  out float ao,mat;
  out vec3 exportPosition;
  ${shader.vertex}
  void main(){
   point=origin+position*dims;
   worldN=normal;ao=occlusion;mat=material;
   vec3 p=pose(point);
   // Atlas (+Z up, -Y anterior) to right-handed glTF (+Y up, +Z anterior).
   exportPosition=vec3(p.x,p.z,-p.y);
   gl_Position=vec4(0.,0.,0.,1.);
   gl_PointSize=1.;
  }`;
  const fragment=`#version 300 es
  precision highp float;
  out vec4 color;
  void main(){color=vec4(0.);}`;
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
   const sh=gl.createShader(type);
   gl.shaderSource(sh,source);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(program,sh);gl.deleteShader(sh)
  }
  gl.transformFeedbackVaryings(program,['exportPosition'],gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  const u={program};
  for(const name of ('origin dims '+shader.uniforms).trim().split(/\s+/))u[name]=gl.getUniformLocation(program,name);
  return u
 }
 function transform(meshes,blend,shader,state,positions){
  const gl=context();
  try{
   const u=feedbackProgram(gl,shader);
   gl.useProgram(u.program);
   const input=gl.createBuffer(),output=gl.createBuffer();
   // Input FA03 and output float3 records both occupy twelve bytes per vertex.
   gl.bindBuffer(gl.ARRAY_BUFFER,input);
   gl.bufferData(gl.ARRAY_BUFFER,positions.byteLength,gl.STATIC_DRAW);
   let offset=0;
   for(const m of meshes){
    gl.bufferSubData(gl.ARRAY_BUFFER,offset,m.verts);
    offset+=m.nv*12
   }
   gl.vertexAttribPointer(0,3,gl.UNSIGNED_SHORT,true,12,0);
   gl.vertexAttribPointer(1,3,gl.BYTE,true,12,6);
   gl.vertexAttribPointer(2,1,gl.UNSIGNED_BYTE,true,12,9);
   for(let i=0;i<4;i++)gl.enableVertexAttribArray(i);
   gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,output);
   gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,positions.byteLength,gl.STREAM_READ);
   gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,output);
   const bind=shader.bindPose(gl,u,state);
   gl.enable(gl.RASTERIZER_DISCARD);
   gl.beginTransformFeedback(gl.POINTS);
   let first=0;
   for(const m of meshes){
    gl.vertexAttribPointer(3,1,gl.UNSIGNED_BYTE,!!blend&&m.k!==-1,12,10);
    gl.uniform3fv(u.origin,m.min);gl.uniform3fv(u.dims,m.dims);
    bind(m);
    gl.drawArrays(gl.POINTS,first,m.nv);
    first+=m.nv
   }
   gl.endTransformFeedback();
   gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);
   gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,output);
   gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,positions);
   if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('未能读取当前姿态的顶点。')
  }finally{
   gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
 }
 // Area-weighted normals follow nonlinear deformation of each anatomical part.
 function geometry(m,p,n){
  const tr=m.indices;
  for(let j=0;j<tr.length;j+=3){
   const a=3*tr[j],b=3*tr[j+1],c=3*tr[j+2];
   const bx=p[b]-p[a],by=p[b+1]-p[a+1],bz=p[b+2]-p[a+2];
   const cx=p[c]-p[a],cy=p[c+1]-p[a+1],cz=p[c+2]-p[a+2];
   const x=by*cz-bz*cy,y=bz*cx-bx*cz,z=bx*cy-by*cx;
   n[a]+=x;n[a+1]+=y;n[a+2]+=z;
   n[b]+=x;n[b+1]+=y;n[b+2]+=z;
   n[c]+=x;n[c+1]+=y;n[c+2]+=z
  }
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<p.length;i+=3){
   const length=Math.hypot(n[i],n[i+1],n[i+2]);
   if(length<1e-15){n[i]=0;n[i+1]=1;n[i+2]=0}
   else{n[i]/=length;n[i+1]/=length;n[i+2]/=length}
   for(let k=0;k<3;k++){
    min[k]=Math.min(min[k],p[i+k]);max[k]=Math.max(max[k],p[i+k])
   }
  }
  if(!min.every(Number.isFinite)||!max.every(Number.isFinite))throw Error('无效的姿态坐标 · '+m.name);
  return {min,max}
 }
 function material(materials,palette,m,state){
  const selected=state.selected===m.i||state.emphasis?.has(m.k);
  const rgb=m.col?.[3]>=0?m.col:selected?[.87,.16,.16]:m.k===-1?[.95,.94,.9]:
   m.part==='pupil'?[.16,.15,.15]:m.part==='iris'?[.42,.43,.46]:m.k===-2?[.94,.94,.94]:[.86,.88,.91];
  const linear=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4);
  const color=[0,1,2].map(i=>linear(Math.max(0,Math.min(1,rgb[i]))));
  const key=color.join(',');
  if(!palette.has(key)){
   palette.set(key,materials.length);
   materials.push({doubleSided:true,pbrMetallicRoughness:{baseColorFactor:[...color,1],metallicFactor:0,roughnessFactor:.74}})
  }
  return palette.get(key)
 }
 function pack(doc,bin){
  const json=new TextEncoder().encode(JSON.stringify(doc)),size=align4(json.length);
  const header=new ArrayBuffer(20),dv=new DataView(header);
  dv.setUint32(0,0x46546c67,true);dv.setUint32(4,2,true);dv.setUint32(8,28+size+bin.byteLength,true);
  dv.setUint32(12,size,true);dv.setUint32(16,0x4e4f534a,true);
  const bh=new DataView(new ArrayBuffer(8));
  bh.setUint32(0,bin.byteLength,true);bh.setUint32(4,0x004e4942,true);
  return new Blob([header,json,new Uint8Array(size-json.length).fill(32),bh.buffer,bin],{type:'model/gltf-binary'})
 }
 function glb(model,shader,state,label='Forma'){
  const visible=model.meshes.filter(m=>m.k<314&&m.nv&&m.ni&&!state.hidden?.has(m.i));
  if(!visible.length)throw Error('请先显示至少一个结构。');
  const stride=visible.reduce((sum,m)=>sum+m.nv*12,0);
  const bin=new ArrayBuffer(2*stride+visible.reduce((sum,m)=>sum+align4(m.indices.byteLength),0));
  const positions=new Float32Array(bin,0,stride/4),normals=new Float32Array(bin,stride,stride/4);
  transform(visible,model.blend,shader,state,positions);
  const asset={version:'2.0',generator:'Forma · local anatomy pose export',copyright:credit,extras:{
   units:'metres',upAxis:'Y',description:'Video-guided pose on an anatomical template. Inferred depth, not a body scan.',
   license:'CC BY-SA 4.0',licenseURL:'https://creativecommons.org/licenses/by-sa/4.0/',
   sources:['https://github.com/Z-Anatomy/Models-of-human-anatomy','https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html','https://creativecommons.org/licenses/by/4.0/','https://www.blender.org/download/demo-files/']
  }};
  const doc={asset,scene:0,scenes:[{name:String(label),nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],
   buffers:[{byteLength:bin.byteLength}],bufferViews:[
    {buffer:0,byteOffset:0,byteLength:stride,byteStride:12,target:34962},
    {buffer:0,byteOffset:stride,byteLength:stride,byteStride:12,target:34962},
    {buffer:0,byteOffset:2*stride,byteLength:bin.byteLength-2*stride,target:34963}
   ]};
  const palette=new Map();
  let pos=0,offset=0;
  for(const m of visible){
   const name=m.name,base=doc.accessors.length,end=pos+3*m.nv;
   const bounds=geometry(m,positions.subarray(pos,end),normals.subarray(pos,end));
   const indices=m.indices;
   new Uint8Array(bin,2*stride+offset,indices.byteLength).set(new Uint8Array(indices.buffer,indices.byteOffset,indices.byteLength));
   const attrs={byteOffset:pos*4,componentType:5126,count:m.nv,type:'VEC3'};
   doc.accessors.push({bufferView:0,...attrs,...bounds},{bufferView:1,...attrs},
    {bufferView:2,byteOffset:offset,componentType:indices.BYTES_PER_ELEMENT===4?5125:5123,count:indices.length,type:'SCALAR'});
   const mat=material(doc.materials,palette,m,state);
   doc.scenes[0].nodes.push(doc.nodes.length);
   doc.nodes.push({name,mesh:doc.meshes.length});
   doc.meshes.push({name,primitives:[{attributes:{POSITION:base,NORMAL:base+1},indices:base+2,material:mat}]});
   pos=end;offset+=align4(indices.byteLength)
  }
  return pack(doc,bin)
 }
 return {glb}
})();

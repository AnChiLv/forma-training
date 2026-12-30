'use strict';
// Fixed 2D plates & reader CC BY-SA 4.0. Z-Anatomy 2023, after BodyParts3D.
// The only input is a per-pixel list of symbols ordered by depth, never a scene or a mesh.
const Dissection=(()=>{
const names=new Map(depthNames.map(([k,n,g,en],i)=>[k,{k,n,g,en,i:i+1}]));
const byCode=[null,...names.values()];
const views={ant:'正面',ao:'前斜',lat:'侧面',ob:'后斜',post:'背面'};
const more={
 '4-1':[21],'8-0':[299],'8-1':[45],'0-1':[29,9,250],'0-2':[222],'0-3':[221],'0-4':[195],'0-5':[235],
 '1-0':[286],'1-1':[110],'1-2':[290],'1-3':[289],'1-4':[139],'1-5':[125],
 '2-0':[217],'2-1':[66],'2-2':[112],'2-3':[301],'2-4':[28,261,0],'2-5':[127],
 '3-0':[86],'3-1':[87],'3-2':[88],'3-3':[198],'3-4':[138,239],'3-5':[218],'3-6':[309],'3-7':[310],
 '3-8':[95],'3-9':[209],'3-10':[214],'3-11':[12],'3-12':[10],'3-13':[13],
 '4-0':[260],'4-2':[257],'4-3':[133],'4-4':[227,228,229],'4-5':[181,182,219,220],'4-6':[157],
 '5-0':[238],'5-1':[137],'5-2':[23],'6-0':[151,124],'6-1':[240],'6-2':[294],'6-3':[72],'6-4':[295],'6-5':[201],'7-0':[269]};
for(const [a,keys] of Object.entries(more))for(const k of keys)names.get(k).atlas=a;
const tours=[
 ['肩胛内侧','post',[45,221],.34,'先看斜方肌下部的斜向纤维。点「移开一层」，大菱形肌从脊柱斜向外下，连到肩胛骨内侧缘。'],
 ['肩袖','post',[250,110],.27,'三角肌后束覆盖肩后外侧。移开后，在肩胛冈下方找冈下肌，沿它追向上臂。'],
 ['胸前','ant',[261,195],.32,'胸大肌覆盖胸小肌。两者在胸前重叠，胸大肌连向肱骨，胸小肌止于肩胛骨喙突。'],
 ['上臂','ant',[137,23],.26,'肱二头肌长头在浅面。肱肌贴近肱骨前面，向下越过肘关节，止于尺骨。'],
 ['腹壁','ao',[66,112,301],.33,'看腹壁外侧的三层。由外向内依次是腹外斜肌、腹内斜肌和腹横肌，腹直肌更靠近正中线。'],
 ['腰背','post',[127,236],.32,'背阔肌从腰背向腋下收窄。移开它可以看到下后锯肌向外上方连到下位肋骨。'],
 ['臀部','post',[86,87,88],.29,'这里三块臀肌重叠。臀大肌只盖住了部分臀中肌，臀小肌在臀中肌深面。换个角度看覆盖范围。'],
 ['大腿','ant',[218,308],.37,'股直肌位于大腿前侧中央。移开后看贴近股骨的股中间肌，两侧是股内侧肌和股外侧肌。'],
 ['小腿','post',[151,240],.33,'从腓肠肌内侧头向深面看比目鱼肌，向下看两者如何汇入跟腱。']
];
const alias={29:'锁骨',9:'肩峰',250:'肩胛冈',21:'上斜方肌',299:'中斜方肌',45:'下斜方肌',28:'上胸',261:'中胸',0:'下胸',139:'三头',209:'髂腰肌',95:'髂腰肌'};
for(const [word,ks] of Object.entries({'竖脊肌':[97,100,98,140,141,143,252,253,255],'股四头肌':[218,308,309,310],'腘绳肌':[138,234,230],'枕下肌':[219,220,182,181],'肩袖':[286,110,290,269]}))for(const k of ks)alias[k]=word;
// Adjacent-region guidance only for training areas without an individual teaching page.
function related(meta){
 if(meta.atlas)return btn('看起止点与作用','atlasPick',meta.atlas,'softbtn')+btn('看放松方法','knRelax',meta.atlas,'secondary');
 if([46,26,212].includes(meta.k))return '';
 const area=({152:'triceps',14:'triceps',31:'biceps',24:'biceps',193:'inner',1:'inner',89:'inner',226:'hip',295:'ankle',78:'ankle',81:'ankle'})[meta.k]||
 ['scap','shoulder','rib','core','back','turn',null,'wrist','wrist',null,'glute',null,'knee','ham','calf','ankle'][meta.g];
 return area?btn(Recovery.regions[area][0]+' · 区域放松','knArea',area,'secondary'):''
}
const name=k=>names.get(k).n;
const chip=(s,act,k,on=false,attr='')=>btn(s,act,String(k),'dsChip'+(on?' on':''),'aria-pressed="'+on+'" '+attr);
const credit=`<details class="dsCredit"><summary>图谱范围、原始数据与使用许可</summary>
<p>收录 230 个肌肉、肌群或分部条目，18 个筋膜或腱膜条目，以及跟腱。左右同名结构合并，骨骼作为一组参照。省略皮肤、脂肪、脏器、神经血管等结构。并未收齐人体全部肌肉及筋膜。细小结构和交界处受投影分辨率限制。</p>
<p>根据 ${link('Z-Anatomy 2023 的人体解剖数据','https://github.com/Z-Anatomy/Models-of-human-anatomy')} 筛选、翻译并生成五幅分层平面图。斜方肌上、下部按模型中的位置标注，修正了原文件中颠倒的方向名称。仅供学习。</p>
<p>Human anatomy · Kousaku Okubo, Gauthier Kervyn / Z-Anatomy · ${link('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/')}<br>BodyParts3D, © The Database Center for Life Science · ${link('CC BY 4.0','https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html')}</p>
<p>本模块的改编图版、标注与阅读器按 ${link('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/')} 共享。${window.EMBEDDED?'图版与阅读器内嵌在本文件中。':['dissection.js','depth-data.js','dissection.css',...Object.keys(views).map(v=>'assets/depth/'+v+'.f2')].map(f=>'<a download href="./'+f+'">'+f.split('/').pop()+'</a>').join(' · ')}</p></details>`;
let plate=null,events=null,loadToken=0,drag=null,s;
const reset=()=>({view:'post',k:45,spot:null,hidden:[],history:[],fascia:false,solo:false,tour:0,x:0,y:0,span:.34});
s=reset();
const isFas=k=>k>=314;
function pathAt(p){
 if(!plate||p===null)return [];
 const {offset,ids}=plate,res=[];
 for(let j=offset[p];j<offset[p+1];j++){
  const k=byCode[ids[j]].k;
  if(s.fascia||!isFas(k))res.push(k)
 }
 return res
}
const visible=stack=>stack.filter(k=>!s.hidden.includes(k));
function parse(buf,view){
 const dv=new DataView(buf),w=dv.getUint16(4,true),h=dv.getUint16(6,true),n=w*h,used=dv.getUint32(8,true);
 if(dv.getUint32(0)!==0x46413032||12+n+2*used!==buf.byteLength)throw Error('Bad plate');
 const counts=new Uint8Array(buf,12,n),offset=new Uint32Array(n+1),ids=new Uint8Array(buf,12+n,used),light=new Uint8Array(buf,12+n+used,used);
 for(let i=0;i<n;i++)offset[i+1]=offset[i]+counts[i];
 if(offset[n]!==used)throw Error('Bad index');
 const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
 const ink=sheet.getContext('2d'),pixels=ink.createImageData(w,h),front=new Uint8Array(n);
 return {view,w,h,n,offset,ids,light,front,sheet,ink,pixels}
}
// Choose a reproducible pixel within the actual overlap, favouring a near-side muscle belly.
function locate(ks){
 const {offset,ids,w,h,n}=plate,codes=ks.map(k=>names.get(k).i),c=codes[0];
 const hit=[],behind=[],partial=[];
 let x0=w,x1=0,y0=h,y1=0;
 const paired=ks.length>1;
 for(let i=0;i<n;i++){
  let rank=0,bone=false,seen=false,match=0;
  for(let j=offset[i];j<offset[i+1];j++){
   let b=ids[j];
   if(!s.fascia&&isFas(byCode[b].k))continue;
   if(paired&&b!==codes[match])break;
   if(b===1)bone=true;
   if(b===c){
    const y=Math.floor(i/w),x=i%w;
    if(y<y0)y0=y;if(y>y1)y1=y;const ax=Math.abs(x-w/2);if(ax<x0)x0=ax;if(ax>x1)x1=ax;
    seen=true
   }
   if(b===codes[match])match++;
   if(!seen&&!s.hidden.includes(byCode[b].k))rank++;
   if(match===codes.length){
    (bone&&c!==1?behind:rank===0?hit:partial).push(i);break
   }
  }
 }
 const a=hit.length>=40&&hit.length>partial.length*.1?hit:partial.length>hit.length?partial:hit.length?hit:behind;
 if(!a.length)return null;
 // A centroid can fall between the two limbs. Return a real pixel near one side's centre.
 let sx=0,sy=0,m=0;
 for(let p of a)if(p%w<=w/2){sx+=p%w;sy+=Math.floor(p/w);m++}
 if(m<a.length*.22){m=a.length;sx=sy=0;for(let p of a){sx+=p%w;sy+=Math.floor(p/w)}}
 sx/=m;sy/=m;
 let dist=Infinity,p=a[0];
 for(let i of a){
  const d=(i%w-sx)**2+(Math.floor(i/w)-sy)**2;
  if(d<dist){p=i;dist=d}
 }
 return {p,span:Math.min(.68,Math.max(.057,1.52*(y1-y0)/h,Math.min(.39,(x1-x0)*1.95/h)))}
}
function remember(){
 s.history.push({k:s.k,spot:s.spot,x:s.x,y:s.y,span:s.span,tour:s.tour,hidden:[...s.hidden],solo:s.solo,fascia:s.fascia});
 if(s.history.length>40)s.history.shift()
}
function reveal(k){
 const a=visible(pathAt(s.spot)),j=a.indexOf(k);
 if(j<0)return;
 s.k=k;s.solo=false;
 if(a.slice(0,j).includes(-1))s.solo=true;
 else s.hidden.push(...a.slice(0,j))
}
function focusTarget(kind){
 if(kind==='resume'){paint();return}
 let lesson=kind==='tour'?tours[s.tour]:null;
 const f=(lesson&&locate(lesson[2]))||locate([s.k]);
 if(!f){s.spot=null;fit();paint();return}
 s.spot=f.p;
 if(kind!=='full'&&!(kind==='angle'&&s.span>=1)){
  s.x=f.p%plate.w+.5;s.y=Math.floor(f.p/plate.w)+.5;
  s.span=lesson?lesson[3]:kind==='angle'?s.span:f.span;
  if(lesson&&s.view==='post'&&s.tour!==1)s.x=plate.w/2;
  if(!s.solo&&kind!=='angle')reveal(s.k)
 }else fit();
 paint()
}
function fit(){s.x=plate.w/2;s.y=plate.h/2;s.span=1.02}
async function show(view,kind){
 const token=++loadToken,canvas=$('#dsImage');if(!canvas)return;
 s.view=view;
 const loading=$('#dsLoading');drag=null;
 $('#dsViews').innerHTML=Object.entries(views).map(([v,t])=>chip(t,'dsView',v,s.view===v)).join('');
 if(!plate||plate.view!==view){
  s.spot=null;plate=null;canvas.width=1;
  loading.hidden=false;loading.textContent='正在载入'+views[view]+'图版…';
  $('#dsInfo').innerHTML='';$('#dsTools').innerHTML='';$('#dsTag').hidden=true;
  try{
   const response=await fetch(assetUrl('assets/depth/'+view+'.f2'));
   if(!response.ok)throw Error('missing');
   const buf=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
   if(token!==loadToken||!canvas.isConnected)return;
   plate=parse(buf,view)
  }catch{
   if(token===loadToken)loading.innerHTML='图版载入失败。请用新版 Safari 或 Chrome 打开，首次访问需要网络。'+btn('重新载入','dsRetry','','softbtn');
   return
  }
 }
 if(token!==loadToken||!canvas.isConnected)return;
 loading.hidden=true;
 focusTarget(kind);
}
function paint(){
 if(!plate||!$('#dsImage'))return;
 const {n,w,offset,ids,light,front,ink,pixels}=plate,rgba=pixels.data,target=names.get(s.k).i;
 const allowed=byCode.map((item,id)=>!!id&&(!isFas(item.k)||s.fascia)&&!s.hidden.includes(item.k)&&(!s.solo||id===1||id===target));
 const pal=byCode.map((e,id)=>{
  if(!id)return null;
  let picked=id===target,delta=(id*17%31)-15;
  const cols=[];
  for(let l=0;l<256;l++){
   const t=(l&127)/55,ten=(l&128)||e.k===26;
   let a=picked?(ten?[121,186,255]:[49,117,249]):id===1?(s.solo?[211,218,228]:[241,222,185]):isFas(e.k)?[102,195,184]:ten?[246,215,194]:[224+delta,119+delta,94+delta/2];
   const lo=picked?[16,37,116]:id===1?(s.solo?[159,170,190]:[131,109,85]):isFas(e.k)?[15,83,86]:ten?[108,65,60]:[78,24,31];
   cols.push(a.map((v,i)=>lo[i]+(v-lo[i])*(t-.21)*1.27))
  }
  return cols
 });
 let selected=0;
 for(let p=0;p<n;p++){
  const pos=p*4;
  let j=offset[p],end=offset[p+1];
  for(;j<end;j++){
   if(allowed[ids[j]])break
  }
  if(s.solo)for(let k=j+1;k<end;k++)if(ids[k]===target){j=k;break}
  if(j===end){front[p]=0;rgba[pos+3]=0;continue}
  const id=front[p]=ids[j],c=pal[id][light[j]];
  if(id===target)selected++;
  const edge=(front[p-1]!==id||front[p-w]!==id)?.76:1;
  rgba[pos]=c[0]*edge;rgba[pos+1]=c[1]*edge;rgba[pos+2]=c[2]*edge;rgba[pos+3]=id===1&&s.solo&&target!==1?178:255;
 }
 ink.putImageData(pixels,0,0);panelInfo(selected);draw()
}
function projection(){
 const el=$('#dsImage'),w=el.clientWidth,h=el.clientHeight;
 const z=h/(s.span*plate.h);
 // Keep anatomical landmarks on-screen at the edges while allowing a full-body view.
 const clamp=(x,max,d)=>d>=max/2?max/2:Math.max(d,Math.min(max-d,x));
 s.x=clamp(s.x,plate.w,w/z*.38);s.y=clamp(s.y,plate.h,h/z*.38);
 return {el,w,h,z,l:w/2-s.x*z,t:h/2-s.y*z}
}
function draw(){
 if(!plate||!$('#dsImage'))return;
 const {el,w,h,z,l,t}=projection(),d=Math.min(2.5,devicePixelRatio||1);
 if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){el.width=Math.round(w*d);el.height=Math.round(h*d)}
 const ctx=el.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 ctx.imageSmoothingQuality='high';
 ctx.drawImage(plate.sheet,l,t,plate.w*z,plate.h*z);
 const tag=$('#dsTag'),x=l+(s.spot%plate.w+.5)*z,y=t+(Math.floor(s.spot/plate.w)+.5)*z;
 tag.hidden=s.spot===null||x<0||x>w||y<0||y>h;
 if(!tag.hidden){
  ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fillStyle='#174ed8';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke();
  const front=visible(pathAt(s.spot))[0]??s.k;
  tag.textContent=(front!==s.k&&!s.solo?'表层 · '+name(front):name(s.k));
  tag.style.left=Math.max(6,Math.min(w-tag.offsetWidth-6,x-tag.offsetWidth/2))+'px';tag.style.top=(y<49?y+13:y-tag.offsetHeight-14)+'px'
 }
 $('#dsZoom').textContent=(1.02/s.span).toFixed(1)+'×';
 el.style.touchAction='none'
}
// Sample every ray through the selection, stopping at the first bone. Use the two
// most frequent near/far neighbours as *examples*, never as a clinical contact map.
function neighbours(){
 if(s.k===-1)return '';
 const {n,offset,ids,w}=plate,c=names.get(s.k).i,cacheKey=c+'-'+s.fascia;
 if(plate.relations?.key===cacheKey)return plate.relations.html;
 const options=[new Map(),new Map()];
 const record=(dir,id,p)=>{
  if(!id||id===1)return;
  const k=byCode[id].k;
  if(!options[dir].has(k))options[dir].set(k,[]);
  options[dir].get(k).push(p)
 };
 for(let p=0;p<n;p++){
  let near=0;
  for(let j=offset[p];j<offset[p+1];j++){
   const id=ids[j];if(id===1)break;
   if(!s.fascia&&byCode[id].k>=314)continue;
   if(near===c){record(1,id,p);break}
   if(id===c)record(0,near,p);
   near=id
  }
 }
 const cells=options.map((m,dir)=>{
  const top=[...m.entries()].filter(([,a])=>a.length>=10).sort((a,b)=>b[1].length-a[1].length).slice(0,2);
  if(!top.length)return '';
  return '<div class="dsChips"><small>'+(dir?'更远':'更近')+'</small>'+top.map(([k,a])=>{
   const left=a.filter(p=>p%w<w/2),ls=left.length>a.length*.26?left:a;
   const p=ls[Math.floor(ls.length*.46)],first=dir?s.k:k;
   return chip(name(k),'dsPair',p+'-'+first)
  }).join('')+'</div>'
 }).join('');
 const html=cells?'<div class="dsTrace dsPairs"><div class="dsLabel"><b>还有哪些局部重叠</b><small>'+views[s.view]+'投影</small></div>'+cells+'<p>点一项定位到两者重叠处，再移开一层对照。按当前方向选取部分示例。</p></div>':'';
 plate.relations={key:cacheKey,html};return html
}
actions.dsPair=id=>{
 const [p,k]=id.split('-').map(Number);if(!pathAt(p).includes(k))return;
 remember();s.tour=-1;s.spot=p;s.solo=false;s.hidden=[];
 s.span=Math.min(.28,s.span);s.x=p%plate.w+.5;s.y=Math.floor(p/plate.w)+.5;
 reveal(k);paint()
};
function panelInfo(count){
 const meta=names.get(s.k),layer=pathAt(s.spot),stack=visible(layer),front=stack[0],next=stack[1],back=layer.indexOf(-1);
 const covered=front!==undefined&&front!==s.k&&!s.solo;
 const local=back<0?layer:layer.slice(0,back+1),end=Math.max(4,local.indexOf(s.k)+2);
 const course=tours[s.tour],expl=course&&course[2].includes(s.k)?course:null;
 const picks=items=>items.map(k=>chip(name(k),'dsLayer',k,k===s.k,s.hidden.includes(k)?'data-removed="1" title="点按放回"':'')).join('');
 const fascia=s.fascia,canPeel=front!==undefined&&front!==-1&&next!==undefined;
 $('#dsTools').innerHTML=`<div class="dsBar">
 ${btn(s.solo?'回到分层':covered?'显露选中结构':'移开一层',s.solo?'dsSolo':covered?'dsLayer':'dsPeel',s.k,'primary',(!s.solo&&!covered&&!canPeel)?'disabled':'')}
 ${btn('撤销','dsUndo','','secondary',!s.history.length?'disabled':'')}
 ${chip('筋膜','dsFascia','',fascia)}
 ${chip('单独看','dsSolo','',s.solo)}
 ${btn('复原','dsReset','','textbtn blue')}</div>`;
 $('#dsInfo').innerHTML=`<div class="dsName" aria-live="polite">
 <span>${meta.g===-1?'骨性参照':depthRegions[meta.g][0]} · ${views[s.view]}${s.solo?' / 单独投影':covered?' / 此处被遮挡':''}</span>
 <h2>${meta.n}</h2><small>${meta.en}</small></div>
 ${s.solo?'<p class="dsHint">单独看时把选中结构投影在骨架上方。切回分层可核对遮挡顺序。</p>':covered?'<p class="dsHint">此处最靠近你的是'+name(front)+'。点击「显露选中结构」查看深面。</p>':!count?'<p class="dsHint">当前视角看不到这块结构。可切换方向或单独看。</p>':''}
 <div class="dsTrace"><div class="dsLabel"><b>这条视线穿过什么</b><small>近 → 远</small></div>
 <div class="dsChips">${picks(local.slice(0,end))}</div>
 ${local.length>end?'<details><summary>沿视线继续看 '+(local.length-end)+' 项</summary><div class="dsChips">'+picks(local.slice(end))+'</div></details>':''}
 ${back>=0&&back<layer.length-1?'<details><summary>骨骼后方还有 '+(layer.length-back-1)+' 项</summary><div class="dsChips">'+picks(layer.slice(back+1))+'</div></details>':''}
 <p>点名称可显露该层。划线表示已移开。投影重叠不代表直接接触。</p>
 ${s.hidden.length?'<details><summary>已移开 '+s.hidden.length+' 项 · 点按放回</summary><div class="dsChips">'+picks(s.hidden)+'</div></details>':''}</div>
 ${expl?'<div class="dsLesson"><b>'+expl[0]+' · '+expl[2].map(name).join(' → ')+'</b><p>'+expl[4]+'</p></div>':''}
 <div class="dsRelated">${related(meta)}</div>${neighbours()}`;
 $('#dsTours').innerHTML=tours.map(([t],i)=>chip(t,'dsTour',i,s.tour===i)).join('');
}
function choosePoint(p){
 const a=visible(pathAt(p));
 if(!a.length||!plate.front[p])return;
 const k=byCode[plate.front[p]].k;
 if(s.solo&&k!==s.k)return;
 s.k=k;s.spot=p;paint()
}
function changeView(v){
 if(!views[v]||plate?.view===v)return;
 s.history=[];show(v,'angle')
}
function centerOn(k){
 const meta=names.get(k);if(!meta)return;
 const v=[125,139,152,14,250,110,286,290,219,220,182,181,257,258,49,185,134,136].includes(k)?'post':[29,269,320,319,326,329,325,260].includes(k)?'ant':k===235?'ao':depthRegions[meta.g]?.[1]||'post';
 s={...reset(),k,tour:-1,fascia:isFas(k)};
 show(v,'target')
}
actions.dsView=changeView;
actions.dsRetry=()=>show(s.view,s.tour>=0?'tour':'target');
actions.dsTour=i=>{const t=tours[i];if(!t)return;s={...reset(),tour:+i,k:t[2][0]};show(t[1],'tour')};
actions.dsLayer=id=>{
 if(!plate)return;
 let k=+id;remember();
 s.hidden=s.hidden.filter(a=>a!==k);
 reveal(k);paint()
};
actions.dsPeel=()=>{
 if(!plate)return;
 const list=visible(pathAt(s.spot));
 if(list.length<2||list[0]===-1)return;
 remember();s.hidden.push(list[0]);s.k=list[1];paint()
};
actions.dsReset=()=>{
 if(!plate)return;
 s.hidden=[];s.solo=false;s.fascia=false;s.history=[];
 s.k=pathAt(s.spot)[0]??s.k;
 if(isFas(s.k))s.k=45;
 paint()
};
actions.dsUndo=()=>{if(s.history.length){Object.assign(s,s.history.pop());paint()}};
actions.dsFascia=()=>{
 if(!plate)return;remember();s.solo=false;s.fascia=!s.fascia;s.hidden=s.hidden.filter(k=>!isFas(k));
 s.k=visible(pathAt(s.spot))[0]??s.k;paint()
};
actions.dsSolo=()=>{if(plate){remember();s.solo=!s.solo;paint()}};
actions.dsZoom=i=>{
 if(!plate)return;
 if(i==='all')fit();
 else{s.span=Math.max(.033,Math.min(1.02,s.span*(+i>0?.7:1/.7)));if(+i>0&&s.spot!=null&&!$('#dsTag').hidden){s.x=s.spot%plate.w;s.y=Math.floor(s.spot/plate.w)}}
 draw()
};
function results(q=''){
 const clean=t=>t.toLowerCase().replace(/[ ·]/g,'').replaceAll('拇','踇');
 const groups=depthRegions.map(([t],g)=>{
  const list=[...names.values()].filter(m=>m.g===g&&clean(m.n+t+m.en+(alias[m.k]||'')).includes(clean(q)));
  if(!list.length)return '';
  return '<section><h3>'+t+' <small>'+list.length+'</small></h3><div class="dsChips">'+list.map(m=>chip(m.n,'dsPick',m.k,m.k===s.k)).join('')+'</div></section>'
 });
 return groups.join('')||'<p>没有收录这个名称。可以试试部位名或英文名。</p>'
}
actions.dsSearch=()=>{
 openPanel(()=>['按部位找结构','<div class="dsSearch"><label class="mxSearch">'+I('search',17)+'<input id="dsField" type="search" placeholder="肌肉、肌群、部位或英文名" aria-label="搜索解剖结构"></label><div id="dsList">'+results()+'</div></div>']);
 $('#dsField').addEventListener('input',e=>{$('#dsList').innerHTML=results(e.target.value);$('.scrollbox',panel).scrollTop=0})
};
actions.dsPick=id=>{closePanels();centerOn(+id)};
actions.dsBridge=k=>{
 const id=k==='0-0'?45:more[k]?.[0];
 if(id!=null){s={...reset(),k:id,tour:-1};pending=id;actions.avSearchHere(id)}
 else go('muscles/explore')
};
actions.dsFlatHere=id=>{pending=id;go('muscles/plates')};
actions.dsVolume=()=>s.k>=0?actions.avSearchHere(s.k):go('muscles/explore');
let pending=null;
function mount(){
 const el=$('#dsImage');if(!el)return;
 if(events)events.disconnect();
 events=new ResizeObserver(draw);events.observe(el);
 const contacts=new Map();
 function touchLine(){
  const [a,b]=contacts.values(),r=el.getBoundingClientRect();
  return {x:(a.clientX+b.clientX)/2-r.left,y:(a.clientY+b.clientY)/2-r.top,d:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}
 }
 el.addEventListener('pointerdown',e=>{
  if(!plate||e.button!==0||contacts.size>1)return;
  el.setPointerCapture(e.pointerId);contacts.set(e.pointerId,e);
  if(contacts.size===2){
   const t=touchLine(),{l,t:top,z}=projection();
   drag={pinch:true,x:(t.x-l)/z,y:(t.y-top)/z,d:t.d,span:s.span,moved:true};return
  }
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,cx:s.x,cy:s.y,moved:false}
 });
 el.addEventListener('pointermove',e=>{
  if(!plate||!drag||!contacts.has(e.pointerId))return;
  contacts.set(e.pointerId,e);
  if(drag.pinch&&contacts.size===2){
   const t=touchLine();
   s.span=Math.min(1.02,Math.max(.033,drag.span*drag.d/t.d));
   const {z,w,h}=projection();s.x=drag.x-(t.x-w/2)/z;s.y=drag.y-(t.y-h/2)/z;draw();return
  }
  if(drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(Math.hypot(dx,dy)<5&&!drag.moved)return;
  drag.moved=true;
  const {z}=projection();s.x=drag.cx-dx/z;s.y=drag.cy-dy/z;draw()
 });
 el.addEventListener('pointercancel',()=>{drag=null;contacts.clear()});
 el.addEventListener('pointerup',e=>{
  contacts.delete(e.pointerId);
  if(!plate||drag?.id!==e.pointerId){if(!contacts.size)drag=null;return}
  const {moved}=drag;drag=null;if(moved)return;
  const {z,l,t}=projection(),r=el.getBoundingClientRect(),x=Math.floor((e.clientX-r.left-l)/z),y=Math.floor((e.clientY-r.top-t)/z);
  if(x>=0&&x<plate.w&&y>=0&&y<plate.h)choosePoint(y*plate.w+x)
 });
 if(pending!==null){const id=pending;pending=null;centerOn(id)}
 else show(s.view,plate&&s.spot!==null?'resume':s.tour>=0?'tour':'target')
}
function page(){
 requestAnimationFrame(mount);
 return `<section class="card dsCard">
 <div class="dsHead"><div><h2>分层解剖 · 图版</h2><p>点图识别，拖动或双指缩放。</p></div>
 ${btn(I('search',17)+'查找 249 个结构','dsSearch','','softbtn')}</div>
 <div class="dsToggle3">${btn("切换到 3D 自由旋转","dsVolume","","textbtn blue")}</div>
 <div class="dsScroll" id="dsTours" aria-label="分层导览"></div>
 <div class="dsLayout"><div class="dsLeft"><div id="dsTools"></div>
 <div class="dsStage"><div id="dsViews" class="dsAngles" role="group" aria-label="观察方向"></div>
 <div class="dsFrame"><canvas id="dsImage" aria-label="人体分层图，点选结构，或使用查找按钮按名称选择"></canvas><div id="dsTag" hidden></div><div id="dsLoading">载入图版…</div></div>
 <div class="dsScale">${btn('全身','dsZoom','all')}${btn('−','dsZoom','-1','','aria-label="缩小"')}<span id="dsZoom"></span>${btn('＋','dsZoom','1','','aria-label="放大"')}</div></div>
 </div><div id="dsInfo"></div></div>
 ${credit}</section>`
}
return {page,alias,names,related,tours}
})();

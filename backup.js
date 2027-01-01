'use strict';
// Import data fields only, and rebuild each stored record before merging.
// Never import an in-progress workout or overwrite a record the user edited here.
let pendingBackup;
const ensure=b=>{if(!b)throw new Error('Invalid backup')};
const validDate=d=>typeof d==='string'&&/^20\d\d-\d\d-\d\d$/.test(d)&&day(d)===d;
const num=(v,min,max)=>{ensure(Number.isInteger(v)&&v>=min&&v<=max);return v};
const plain=(v,len=80)=>{ensure(typeof v==='string'&&v.length<=len);return v};
const known=(keys,k)=>{ensure(keys.includes(k));return k};
function importMovement(raw,history,fromLocal=false){
 const id=known(Object.keys(ex),raw.id);
 if(!history&&!fromLocal)ensure(!wristMoves.has(id)&&(!limited||id!=='roman'));
 const m=mv(id,num(raw.sets,1,8),plain(raw.reps,20),num(raw.rest,0,600));
 if(!history)return m;
 m.part=num(raw.part,0,2);
 ensure(raw.done.length<=m.sets);
 m.done=raw.done.map(d=>{
  const o={unit:known([' 秒',' 分钟',' 次'],d.unit),rir:known(['','0','1','2','3','4+'],d.rir)};
  for(const k of ['reps','kg']){
   ensure(d[k]===''||typeof d[k]==='string'&&Number.isFinite(+d[k])&&+d[k]>=0&&+d[k]<=999);
   o[k]=d[k]===''?'':String(Number(d[k]));
  }
  return o
 });return m
}
function cleanRule(r){
 ensure(validDate(r.start));
 return {start:r.start,length:known([4,5],r.length),first:known(['P','L','D','R'],r.first),legGap:!!r.legGap}
}
function cleanRotation(r,plans){
 const out={...cleanRule(r),events:{},changes:[]};
 for(const [d,k] of Object.entries(r.events)){
  ensure(validDate(d)&&(k!=='X'||plans[d]));out.events[d]=known(['X','K','F','P','L','D','S','R'],k)
 }
 for(const c of r.changes||[]){ensure(c.start>(out.changes.at(-1)?.start||r.start));out.changes.push(cleanRule(c))}
 return out
}
function cleanLifts(raw){
 ensure(raw&&typeof raw==='object'&&!Array.isArray(raw));
 const clean={};
 for(const k of referenceLifts){
  if(raw[k]==null)continue;
  ensure(Number.isFinite(raw[k])&&raw[k]>=.1&&raw[k]<=500);
  clean[k]=raw[k]
 }
 return clean
}
function cleanLocal(raw){
 const safe=(s,n=1000)=>{plain(s,n);ensure(!/[<>]/.test(s));return s};
 const safeKeys=key=>{ensure(/^[a-zA-Z0-9_-]{1,45}$/.test(key)&&!['__proto__','prototype','constructor'].includes(key));return key};
 const safeObj=(item,props)=>Object.fromEntries(props.map(k=>[k,safe(item[k])]));
 const p=raw.profile;
 const result={profile:{...safeObj(p,['title','summary','notes','history','nutrition']),goals:[safe(p.goals[0]),safe(p.goals[1])]},sources:{},restrictions:{},history:{},plans:{},guides:[]};
 if(raw.liftRefs)result.liftRefs=cleanLifts(raw.liftRefs);
 if(raw.shoulderDaily)result.shoulderDaily=ShoulderDay.validate(raw.shoulderDaily);
 if(raw.poseLab!=null)result.poseLab=PoseLab.validate(raw.poseLab);
 if(p.measurementDate!=null){
  ensure(validDate(p.measurementDate)&&Number.isFinite(p.height)&&p.height>=50&&p.height<=270&&Number.isFinite(p.weight)&&p.weight>=10&&p.weight<=500);
  result.profile.measurementDate=p.measurementDate
 }
 for(const k of ['measurements','posture'])if(p[k]!=null)result.profile[k]=safe(p[k]);
 for(const k of ['age','height','weight'])if(Number.isFinite(p[k]))result.profile[k]=p[k];
 for(const [id,v] of Object.entries(raw.restrictions)){
  if(!Object.hasOwn(ex,id))continue;
  result.restrictions[id]=[known(['free','conditional','loaded'],v[0]),safe(v[1])]
 }
 for(const [d,p] of Object.entries(raw.plans)){
  ensure(validDate(d));
  let x={...safeObj(p,['name','short','focus','reason','explanation','tip','brief']),icon:'target',time:p.time.map(v=>num(v,0,100))};
  ensure(x.time.length===3);
  for(const k of phaseKeys){
   ensure(Array.isArray(p[k])&&p[k].length<=30);
   x[k]=p[k].map(m=>{ensure(['conditional','free'].includes(result.restrictions[m.id]?.[0]));return {...importMovement(m,false,true),cue:safe(m.cue||'')}});
  }
  result.plans[d]=x
 }
 for(const [d,v] of Object.entries(raw.history)){
  ensure(validDate(d));const r={};for(const k of ['memo','type','intensity'])if(v[k])r[k]=safe(v[k],300);result.history[d]=r
 }
 for(const [key,v] of Object.entries(raw.sources)){
  const url=new URL(safe(v.url));ensure(url.protocol==='https:'&&!/["'<>]/.test(v.url)&&!url.username&&!url.password);
  result.sources[safeKeys(key)]={...safeObj(v,['title','note']),url:url.href}
 }
 for(const g of raw.guides){
  const id=known(['wrist','pelvis','tension','shoulder','growth','warmup','safety'],g.id);
  const sections=g.sections.map(s=>({...safeObj(s,['heading','text']),refs:s.refs.map(k=>{ensure(Object.hasOwn(SOURCES,k)||Object.hasOwn(result.sources,k));return safeKeys(k)})}));
  result.guides.push({id,...safeObj(g,['title','summary']),sections})
 }
 ensure(result.guides.some(g=>g.id==='wrist'));result.rotation=cleanRotation(raw.rotation,result.plans);return result
}

// An updated private profile may be applied on a device with its own workout history.
// Do not replace training rules, local edits or meal settings with template defaults.
function mergeMeasurements(raw,merged){
 if(raw?.profile?.measurementDate==null&&raw?.poseLab==null)return;
 const incoming=cleanLocal(raw),current=merged.local;
 const date=incoming.profile.measurementDate;
 if(date&&(date>=(current.profile.measurementDate||''))){
  for(const k of ['height','weight','measurementDate','summary','measurements','posture']){
   if(incoming.profile[k]!=null)current.profile[k]=incoming.profile[k]
  }
  merged.profile=current.profile;
  const growth=incoming.guides.find(g=>g.id==='growth');
  if(growth)current.guides=current.guides.map(g=>g.id==='growth'?growth:g)
 }
 if(incoming.poseLab&&(!current.poseLab||date>=(current.profile.measurementDate||'')))current.poseLab=incoming.poseLab
}
function readBackup(o){
 ensure(o.schema===1&&Array.isArray(o.training)&&Array.isArray(o.saved));
 const merged=structuredClone(db);
 const updatingTemplate=limited&&o.local?.profile?.measurementDate&&o.rotationChanged!==true;
 if(!merged.liftRefs&&(o.liftRefs||o.local?.liftRefs))merged.liftRefs=cleanLifts(o.liftRefs??o.local.liftRefs);
 if(limited&&o.local)mergeMeasurements(o.local,merged);
 if(o.local&&!limited){
  ensure(!merged.active);
  merged.local=cleanLocal(o.local);merged.profile=merged.local.profile;
  merged.daily={...merged.local.history,...merged.daily};merged.custom={};merged.venues={};
  merged.rotation=cleanRotation(o.rotation||o.local.rotation,merged.local.plans);
  merged.rotationChanged=o.rotationChanged===true
 }else if(o.rotation&&(!limited||o.local)&&!merged.rotationChanged&&!updatingTemplate){
  merged.rotation=cleanRotation(o.rotation,merged.local?.plans||{});
  merged.rotationChanged=o.rotationChanged===true
 }
 const dates=merged.local?.plans||datePlans;
 for(const [d,k] of Object.entries(o.venues||{})){ensure(validDate(d));if(!merged.venues[d])merged.venues[d]=known(['gym','home'],k)}
 const ids=new Set(db.training.map(t=>t.id||String(t.started)));
 for(const r of o.training){
  ensure(validDate(r.date)&&Number.isSafeInteger(r.started)&&Number.isSafeInteger(r.ended));
  const id=plain(r.id||String(r.started));if(ids.has(id))continue;
  const code=known([...Object.keys(sessions),'X'],legacy[r.code]||r.code);
  ensure(r.lines.length>0&&r.lines.length<100);
  const lines=r.lines.map(l=>importMovement(l,true));
  const name=code==='X'?(dates[r.date]?.name||'当天计划'):sessions[code].name;
  merged.training.push({id,date:r.date,started:r.started,ended:r.ended,code,name,lines,memo:plain(r.memo||'',300),partial:!!r.partial});
  ids.add(id)
 }
 merged.training.sort((a,b)=>b.started-a.started);
 for(const [d,r] of Object.entries(o.daily)){
  ensure(validDate(d));
  if(merged.daily[d]&&JSON.stringify(merged.daily[d])!==JSON.stringify(merged.local?.history?.[d]))continue;
  const clean={};
  for(const k of ['neck','hip','weight','waist','sets','sit','sleep']){
   if(!have(r[k]))continue;
   ensure(typeof r[k]==='string'&&Number.isFinite(+r[k])&&+r[k]>=0&&+r[k]<=1440);
   clean[k]=String(Number(r[k]))
  }
  for(const k of ['memo','type','wrist','legs','intensity','breaks'])if(r[k])clean[k]=plain(r[k],k==='memo'?300:25);
  merged.daily[d]=clean
 }
 for(const [d,value] of Object.entries(o.cycles||{})){
  ensure(validDate(d)&&d===monday(d)&&typeof value==='string'&&/^[ABKFSRUVX]{7}$/.test(value));
  [...value].forEach((k,i)=>{const dt=day(d,i);if(sport(k)&&!merged.rotation.events[dt])merged.rotation.events[dt]=k})
 }
 for(const [d,p] of Object.entries(o.custom||{})){
  ensure(validDate(d.replace(/@home$/,'')));if(merged.custom[d])continue;
  const entry={key:known(['P','L','D','S','X'],legacy[p.key]||p.key),time:p.time.map(t=>num(t,1,100))};
  ensure(entry.time.length===3);
  for(const key of phaseKeys){
   ensure(p[key].length>=1&&p[key].length<=30);entry[key]=p[key].map(m=>{if(merged.local)ensure(['free','conditional'].includes(merged.local.restrictions[m.id]?.[0])&&m.id!=='roman');return importMovement(m,false)})
  }
  merged.custom[d]=entry
 }
 merged.saved=[...new Set([...db.saved,...o.saved.filter(id=>Object.hasOwn(ex,id))])];
 if(!merged.observe&&o.observe){ensure(validDate(o.observe));merged.observe=o.observe}
 ShoulderDay.merge(o,merged);
 PostureCheck.merge(o,merged);
 mergeNutrition(o,merged);
 return merged
}
actions.import=()=>{
 if(db.active)return toast('请先结束进行中的训练，再导入档案。');
 pendingBackup=null;
 openPanel(()=>['从本机导入',`<p class="intro">从“文件”选择 Forma 私人档案或训练备份（JSON）。只在本设备读取。首次导入私人档案会启用个人限制并替换通用排课与动作编辑。合并已保存的饮食、训练、身体记录、收藏和计划。相同日期的手动修改优先保留本机版本，不导入未完成的跟练。</p><input type="file" id="backupFile" accept=".json,application/json,text/plain" aria-label="选择记录文件"><p id="importPreview" role="status"></p>`,'narrow',btn('合并记录','merge','','primary full','disabled')])
};
document.addEventListener('change',async e=>{
 if(e.target.id!=='backupFile')return;
 const b=$('[data-do="merge"]'),msg=$('#importPreview'),file=e.target.files[0];pendingBackup=null;b.disabled=true;
 try{
  ensure(file&&file.size<=6000000);
  const value=JSON.parse(await file.text());if(e.target.files[0]!==file||!e.target.isConnected)return;
  pendingBackup=readBackup(value);
  const accepted=value.local?.poseLab&&pendingBackup.local?.poseLab&&value.local.profile?.measurementDate===pendingBackup.profile.measurementDate;
  msg.textContent=(!limited&&value.local?'已识别私人档案，合并后会启用个人限制并替换通用排课和动作编辑。':'')+(accepted?'包含身高、体重与动态体态记录。':'')+'可新增 '+(pendingBackup.training.length-db.training.length)+' 次跟练、'+(pendingBackup.meals.length-db.meals.length)+' 餐。合并后共 '+Object.keys(pendingBackup.daily).length+' 天身体记录。';b.disabled=false
 }catch{msg.textContent='无法读取。请选择完整的 Forma JSON 记录文件。'}
});
actions.merge=()=>{
 if(!pendingBackup||db.active)return;
 const before=db;db=pendingBackup;
 if(!save()){db=before;$('#importPreview').textContent='本地存储不可用，未合并。';return}
 pendingBackup=null;
 if(db.local&&(!limited||(!window.OFFLINE_CONFIG&&db.local.profile.measurementDate!==before.local?.profile?.measurementDate))){location.reload();return}
 closePanels();layout();toast('记录已合并')
};

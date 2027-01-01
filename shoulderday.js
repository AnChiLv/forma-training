'use strict';
// Independent of the strength rotation. The private profile supplies dates and targets.
// Store only manually logged sets. Saved W raises are read directly from training.
const ShoulderDay=(()=>{
 const demos={
  punch:['前锯肌','仰卧，手臂指向天花板。肘的角度保持不变，指尖再向上够一点，让肩胛骨轻轻离垫再落回。头和躯干留在垫上。','https://pmc.ncbi.nlm.nih.gov/articles/PMC11156828/'],
  prone:['斜方肌中下束、菱形肌','俯卧，额头垫毛巾，双臂摆成 W，肘略低于肩。手和肘一起轻抬再落下，别抬头或挺腰。','https://www.acefitness.org/resources/everyone/exercise-library/249/prone-scapular-shoulder-stabilization-series-i-y-t-w-o-formation/'],
  turn:['腹内斜肌、腹外斜肌','双脚着地，双臂轻搭在胸前。坐稳，胸口带着头转向一侧，骨盆保持朝前。回正再换边。','https://www.southtees.nhs.uk/resources/seated-rotations/'],
  external:['冈下肌、小圆肌','侧卧，上臂与身体之间夹一条折好的毛巾。肘弯约 90°，前臂向上转到舒适位置再放下。肘贴毛巾，身体不后翻。','https://www.southtees.nhs.uk/resources/rotator-cuff-in-side-lying/']
 };
 const keys=Object.keys(demos);
 function validate(raw){
  ensure(validDate(raw.start)&&raw.frequency==='daily'&&raw.minSets===2&&raw.maxSets===3);
  ensure(Array.isArray(raw.items)&&raw.items.length===keys.length);
  const items=raw.items.map(({id,name,reps},i)=>{
   ensure(id===keys[i]&&plain(name,22).length&&plain(reps,18).length);
   return {id,name,reps}
  });
  return {start:raw.start,frequency:'daily',minSets:2,maxSets:3,items}
 }
 function merge(o,merged){
  if(o.local?.shoulderDaily&&merged.local&&!merged.local.shoulderDaily)merged.local.shoulderDaily=validate(o.local.shoulderDaily);
  if(!o.shoulderLog||!merged.local?.shoulderDaily)return;
  ensure(typeof o.shoulderLog==='object'&&!Array.isArray(o.shoulderLog));
  merged.shoulderLog??={};
  for(const [date,sets] of Object.entries(o.shoulderLog)){
   ensure(validDate(date)&&sets&&typeof sets==='object'&&!Array.isArray(sets));
   const row={};
   for(const [id,n] of Object.entries(sets))row[known(keys,id)]=num(n,1,3);
   if(Object.keys(row).length&&!merged.shoulderLog[date])merged.shoulderLog[date]=row
  }
 }
 function routine(date){
  const r=db.local?.shoulderDaily;
  return r&&date>=r.start?r:null
 }
 // Use the report's date for the new targets, without rewriting the stored daily plan or earlier entries.
 function planWeek(d){
  const start=db.local?.poseLab?.entered;
  return start&&d>=start?Math.floor(dateDistance(d,start)/7)+1:0
 }
 function dose(w,id){
  if(!w)return '2–3 组';
  return id==='prone'||id==='external'?'轮换 1 组':'1 组'
 }
 function guidance(w){
  const phase=w<=2?'每项先做 1 组':w<=4?'恢复良好时，仅给一个动作加 1 组':'先复测，再决定是否调整组数';
  return '每周选 3 个不连续日，例如周一、三、六。先做坐姿旋转和仰卧上推，外旋与 W 轮换选一项。'+phase+'，不必补练。'
 }
 const manual=(d,id)=>db.shoulderLog?.[d]?.[id]||0;
 const sessionW=a=>a.lines.reduce((n,m)=>n+(m.id==='prone'&&m.part===1?m.done.length:0),0);
 function recorded(d,id,active=true){
  if(id!=='prone')return 0;
  const fixed=byDate(d).reduce((total,a)=>total+sessionW(a),0);
  return fixed+(active&&db.active?.date===d?sessionW(db.active):0)
 }
 const count=(d,id)=>manual(d,id)+recorded(d,id);
 function preferW(d){
  const start=db.local.poseLab.entered;
  let lastW='',lastExternal='';
  for(const [date,log] of Object.entries(db.shoulderLog||{})){
   if(date<start||date>=d)continue;
   if(log.prone&&date>lastW)lastW=date;
   if(log.external&&date>lastExternal)lastExternal=date
  }
  for(const a of db.training)if(a.date>=start&&a.date<d&&a.date>lastW&&sessionW(a))lastW=a.date;
  return lastExternal>lastW
 }
 function credit(steps,notes){
  const d=now(),r=routine(d);
  if(!r)return steps;
  const n=count(d,'prone');
  if(!n||!steps.some(m=>m.id==='prone'&&m.part===1))return steps;
  notes.push('今天已练 W 提臂 '+n+' 组，已抵扣重复组');
  let remaining=r.maxSets-n,paid=n;
  return steps.flatMap(m=>{
   if(m.id!=='prone'||m.part!==1)return [m];
   const sets=n>=(planWeek(d)?1:r.minSets)?0:Math.min(remaining,Math.max(0,m.sets-paid));
   remaining-=sets;paid=Math.max(0,paid-m.sets);
   return sets?[{...m,sets}]:[]
  })
 }
 function totals(d){
  const r=routine(d),counts=r.items.map(x=>count(d,x.id));
  const w=planWeek(d);
  if(!w)return {w,done:counts.filter(n=>n>=r.minSets).length,counts,first:Math.max(0,counts.findIndex(n=>n<r.minSets)),goal:r.items.length,order:keys};
  // Keep stable item indices for existing history links. Both alternatives share the third slot.
  const [punch,prone,turn,external]=counts;
  const done=[turn,punch,external||prone].filter(Boolean).length;
  const yesterday=day(d,-1);
  const rest=![0,2,5].includes(weekday(d))||keys.some(id=>count(yesterday,id));
  const order=['turn','punch',...preferW(d)?['prone','external']:['external','prone']];
  const first=keys.indexOf(order[!turn?0:!punch?1:done===3?0:2]);
  return {w,done,counts,first,goal:3,order,rest}
 }
 function overview(d){
  const r=routine(d);
  const w=planWeek(d);
  if(r&&w)return note(guidance(w)+'主课里的 W 计入当天练习。');
  return r?note('每天另有肩部与胸椎练习，每项 2–3 组，恢复日和篮球日也保留。主课 W 计入当天目标。<br>'+r.items.map(x=>esc(x.name)).join(' · ')):''
 }
 function card(d){
  const r=routine(d);if(!r)return '';
  const {w,done,counts,first,goal,order,rest}=totals(d);
  const achieved=done===goal,hasLog=counts.some(Boolean);
  const title=w?(w<=4?'第 '+w+' 周':'复测期')+' · 肩部与胸椎':'每天练 · 肩部与胸椎';
  const progress=w?(rest&&!hasLog?'可休息':done+' / 3 项已记'):done+' / '+goal+' 项达标';
  const help=w?guidance(w)+' <a href="#posture/plan">查看计划</a>。':'每项完成 2 组即达标，第 3 组选做。左右各做完算一组。';
  return `<section class="card sd" data-sd="${d}">
    <div class="row spread sdtop"><h2>${title}</h2>
    <span class="sdgoal ${achieved?'met':''}">${achieved?I('check',16):''}${progress}</span>
    ${btn(I('play',14)+(d>now()?'预览练习':achieved||rest?'查看练习':hasLog?'继续练习':'开始练习'),'sdOpen',d+'|'+first,'softbtn')}</div>
    <div class="sdgrid">${order.map((id,pos)=>{
      const i=keys.indexOf(id),{name,reps}=r.items[i];
      const n=counts[i],ok=n>=(w?1:r.minSets);
      return btn(`<span class="sdnum">${ok?I('check',17):pad(Math.min(pos+1,goal))}</span><span class="grow"><b>${esc(name)}</b><small>${dose(w,id)} × ${esc(reps)}</small></span><span class="sdcount">${n?n+' 组':I('play',13)}</span>`,'sdOpen',d+'|'+i,'sditem'+(ok?' met':''),`aria-label="${esc(name)}，已做 ${n} 组，查看动图"`)
    }).join('')}</div>
    <p class="sdhelp">${md(d)} · ${help} ${recorded(d,'prone')?'已计入跟练的 W 提臂 '+recorded(d,'prone')+' 组。':'当天跟练的 W 提臂也计入。'}</p>
   </section>`
 }
 function summary(d){
  const r=routine(d);if(!r)return '';
  const lines=r.items.map(({id,name})=>{
   const n=manual(d,id),c=recorded(d,id,false);
   return n+c?name+' '+(n+c)+' 组'+(c?'（含跟练 '+c+' 组）':''):''
  }).filter(Boolean);
  return lines.length?(planWeek(d)?'肩部与胸椎 · ':'每日肩部与胸椎 · ')+lines.join('，'):''
 }
 const dates=()=>Object.keys(db.shoulderLog||{}).filter(d=>routine(d)&&Object.values(db.shoulderLog[d]).some(Boolean));
 function history(d){
  const s=summary(d);
  return s?btn('<span>'+esc(s)+'</span>'+I('next',15),'sdOpen',d+'|'+totals(d).first,'sdhistory'):''
 }
 let date,index,mode;
 const item=()=>routine(date).items[index];
 function nextItem(){
  if(!planWeek(date))return index<keys.length-1?index+1:-1;
  if(item().id==='turn'&&!count(date,'punch'))return keys.indexOf('punch');
  if(['turn','punch'].includes(item().id)&&!count(date,'external')&&!count(date,'prone'))return keys.indexOf(preferW(date)?'prone':'external');
  return -1
 }
 function controls(){
  const r=routine(date),x=item(),n=count(date,x.id),own=manual(date,x.id);
  const locked=x.id==='prone'&&db.active?.date===date&&db.active.lines.some(m=>m.id==='prone'&&m.part===1&&m.done.length<m.sets&&!m.skipped);
  const message=date>now()?'仅预览，到当天可记录':locked?'请在进行中的跟练里记录 W 提臂':'';
  const w=planWeek(date);
  const add=btn(I('check',16)+(n>=r.maxSets?'已完成':w&&n?'补记第 '+(n+1)+' 组':n===2?'加做第 3 组':'记第 '+(n+1)+' 组'),'sdSet','1','primary',n>=r.maxSets?'disabled':'');
  const go=btn(nextItem()<0?'返回':'下一项 '+I('next',16),'sdNext','','secondary');
  const details=recorded(date,x.id);
  return `<div class="sdcontrols">
   <div class="sdline" aria-live="polite"><span class="sddots" aria-hidden="true">${[1,2,3].map(i=>'<i class="'+(n>=i?'on':'')+'"></i>').join('')}</span>
     <strong>已练 ${n} 组${w?(n?' · 已计入':''):n>=r.minSets?' · 达标':''}</strong>${details?'<small>含跟练 '+details+' 组</small>':''}
     ${own&&!message?btn('撤销一组','sdSet','-1','textbtn blue'):''}</div>
   <div class="sdactions">${message?'<span>'+message+'</span>':add}${go}</div></div>`
 }
 function view(){
  const x=item(),[muscle,cue,url]=demos[x.id];
  const title=md(date)+' · '+esc(x.name);
  const src=assetUrl('assets/practice/'+x.id+'.gif');
  const {w,order}=totals(date);
  return [title,`<div class="sdsteps">${order.map(id=>{
    const i=keys.indexOf(id);
    return btn(['上推','W 提臂','胸椎旋转','外旋'][i],'sdSwitch',i,i===index?'selected':'',`aria-pressed="${i===index}"`)
   }).join('')}</div>
   <div class="sdmeta"><b>${dose(w,x.id)} × ${esc(x.reps)}</b><span>${muscle}</span></div>
   <div class="sdmedia ${mode}"><img src="${src}" alt="${esc(x.name)}，${cue}"></div>
   <div class="sdzoom">${['完整动图','放大动作','放大肌肉'].map((s,i)=>btn(s,'sdZoom',['fullview','bodyview','detailview'][i],'textbtn','aria-pressed="'+(['fullview','bodyview','detailview'][i]===mode)+'"')).join('')}</div>
   <p class="sdcue">${cue}${x.id==='prone'?'':'左右都做完再记一组。'}</p>
   <p class="sdnotice">${w?'外旋与 W 选一项即可，主课已练 W 就跳过这两项。':''}空手轻练，无须手腕撑地。有痛、明显卡住或不稳就停。${link('动作参考',url)}</p>`,'wide sddialog',controls()]
 }
 actions.sdOpen=id=>{
  const [d,i]=id.split('|');
  if(!validDate(d)||!routine(d)?.items[i])return;
  date=d;index=+i;mode=matchMedia('(max-width:600px)').matches?'bodyview':'fullview';
  openPanel(view)
 };
 actions.sdSwitch=i=>{index=+i;drawPanel()};
 actions.sdNext=()=>{
  const next=nextItem();
  if(next>=0)return actions.sdSwitch(next);
  actions.back()
 };
 actions.sdZoom=(key,b)=>{
  const host=$('.sdmedia',panel);
  host.className='sdmedia '+key;mode=key;
  $$('.sdzoom button',panel).forEach(v=>v.setAttribute('aria-pressed',String(v===b)))
 };
 actions.sdSet=delta=>{
  const id=item().id,n=manual(date,id)+Number(delta);
  if(date>now()||n<0||delta==='1'&&count(date,id)>=routine(date).maxSets)return;
  const log=db.shoulderLog??={},rec=log[date]??={};
  if(n)rec[id]=n;else delete rec[id];
  if(!Object.keys(rec).length)delete log[date];
  save();
  $('.modalfoot',panel).innerHTML=controls();
  if(page==='records')layout();
  else for(const el of $$('[data-sd]'))if(el.dataset.sd===date)el.outerHTML=card(date)
 };
 return {card,overview,validate,merge,history,summary,dates,credit}
})();

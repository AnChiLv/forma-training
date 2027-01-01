'use strict';
// One optional entry per practice date. Follow-up belongs to that same entry.
const PostureCheck=(()=>{
 const descent=['顺畅','略卡','疼痛或不稳'];
 const morning=['更轻松','无变化','更不适'];
 const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const paired=r=>Number.isInteger(r.before)&&Number.isInteger(r.after);
 function clean(raw){
  ensure(object(raw));
  const r={};
  for(const k of ['before','after'])if(raw[k]!=null&&raw[k]!=='')r[k]=num(raw[k],0,10);
  if(raw.descent)r.descent=known(descent,raw.descent);
  if(raw.morning)r.morning=known(morning,raw.morning);
  if(raw.work!=null){
   const work=plain(raw.work,160).trim();
   if(work)r.work=work;
  }
  return r
 }
 function merge(o,merged){
  if(o.postureChecks==null)return;
  ensure(object(o.postureChecks));
  const incoming={};
  for(const [d,raw] of Object.entries(o.postureChecks)){
   ensure(validDate(d)&&d<=now());
   const r=clean(raw);
   if(Object.keys(r).length&&!Object.hasOwn(merged.postureChecks||{},d))incoming[d]=r
  }
  if(Object.keys(incoming).length)merged.postureChecks={...merged.postureChecks,...incoming}
 }
 function advice(r){
  if(r.descent==='疼痛或不稳')return '暂停诱发不适的动作。若反复疼痛、感觉不稳或日常抬手受限，请尽快面诊。';
  if(r.morning==='更不适')return '先暂停最近增加的练习。恢复后再缩小幅度或减少次数，持续加重请就医。';
  if(r.descent==='略卡'||(paired(r)&&r.after>r.before))return '下次先缩小范围，减少次数。若仍卡住或出现疼痛，停止这个动作并评估。';
  if(!paired(r))return '下次在同一动作前后各记一次紧感，方便判断做完是否更轻松。';
  if(!r.morning)return '先别加量。次晨回到这一天补记反应，再判断是否保留这项练习。';
  if(!r.descent)return '维持轻量，下次也记下放下手臂时是否顺畅。';
  return r.after<r.before?'这次练后更轻松，次晨也未加重。先维持相同剂量，看看下次能否重复。':'先维持轻量。若连续几次没有帮助，试着一次只换一项。'
 }
 function card(){
  const rows=db.postureChecks||{},today=now(),dates=Object.keys(rows).sort().reverse();
  const yesterday=day(today,-1),last=dates[0];
  const pending=rows[yesterday]&&!rows[yesterday].morning;
  const recent=dates.filter(d=>paired(rows[d])).slice(0,5);
  const row=d=>{
   const r=rows[d],label=d===today?'今天':d===yesterday?'昨天':d.slice(0,4)===today.slice(0,4)?md(d):d;
   const scores=(r.before??'—')+' → '+(r.after??'—');
   const follow=r.morning||'—';
   return btn(`<span class="pc-grid"><b>${esc(label)}</b><span>${esc(scores)}</span><span>${esc(r.descent||'—')}</span><span>${esc(follow)}</span>${I('edit',14)}</span>${r.work?`<small>${esc(r.work)}</small>`:''}`,'pcEdit',d,'pc-entry',`title="编辑 ${esc(d)} 的复测"`)
  };
  const comparison=recent.length>=2?`最近 ${recent.length} 次有前后评分的练习中，${recent.filter(d=>rows[d].after<rows[d].before).length} 次练后紧感下降。`:'';
  return `<section class="card pc-card" data-check-diary>
   <div class="row spread wrapline"><h3>抬臂复测日记</h3>${btn(I(rows[today]?'edit':'plus',16)+(rows[today]?'编辑今天':'记录复测'),'pcEdit',today,'primary')}</div>
   <p class="pc-hint">每次用同样的速度抬手、放下。记录肩颈紧感，明早再补练习后的反应。</p>
   ${pending?btn('补记昨天练习后的次晨反应 '+I('next',14),'pcEdit',yesterday,'textbtn blue pc-pending'):''}
   ${last?`<div class="pc-grid pc-head"><span>练习日</span><span>练前 → 后</span><span>回落</span><span>次晨</span></div>
    ${dates.slice(0,3).map(row).join('')}
    ${dates.length>3?`<details><summary>更早的 ${dates.length-3} 条记录</summary>${dates.slice(3).map(row).join('')}</details>`:''}
    <p class="pc-tip"><b>根据 ${md(last)} 的记录</b>　${advice(rows[last])}</p>
    <p class="pc-hint">${comparison}横线代表未填。点日期可补记或修改。</p>`:''}
  </section>`
 }
 let date;
 function view(){
  const r=db.postureChecks?.[date]||{};
  const follow=date<now()||r.morning;
  return ['抬臂复测日记',`<form id="pcForm">
   <div class="row spread wrapline"><label for="pcDate">练习日期</label><input type="date" id="pcDate" value="${date}" min="2000-01-01" max="${now()}" required></div>
   <p class="pc-hint">先选日期再填写。0 表示不紧，10 表示最紧。选填，练前和练后可分开保存。</p>
   <div class="fields">${fld('练前肩颈紧感','before',r.before)}${fld('练后肩颈紧感','after',r.after)}</div>
   <div class="fields pc-options">${sel('放下手臂时','descent',descent,r.descent)}${follow?sel('次晨相对练前','morning',morning,r.morning):'<small>次晨再打开这个练习日，补记醒来后的感受。</small>'}</div>
   <label class="memo">做了什么、哪一侧费力<textarea name="work" maxlength="160" placeholder="选填，可记录动作、组数和感受">${esc(r.work)}</textarea></label>
   <p id="pcFeedback" role="status"></p>
   </form>`,'narrow',btn('保存复测','pcSave','','primary full')]
 }
 actions.pcEdit=d=>{date=validDate(d)&&d<=now()?d:now();openPanel(view)};
 document.addEventListener('change',e=>{
  const input=e.target;
  if(input.id==='pcDate'&&input.validity.valid&&validDate(input.value)&&date!==input.value){
   date=input.value;drawPanel()
  }
 });
 actions.pcSave=()=>{
  const f=$('#pcForm');
  if(!f||!f.reportValidity()||$('#pcDate').value!==date||!validDate(date)||date>now())return;
  const input=Object.fromEntries(new FormData(f));
  for(const k of ['before','after'])if(input[k]!=='')input[k]=Number(input[k]);
  const r=clean(input);
  const error=$('#pcFeedback');
  if(!Object.keys(r).length){error.textContent='请填写至少一项再保存。';return}
  const prev=db.postureChecks;
  db.postureChecks={...prev,[date]:r};
  if(!save()){
   if(prev)db.postureChecks=prev;else delete db.postureChecks;
   error.textContent='未能保存，原记录未改变。请先备份已有记录并检查浏览器存储。';return
  }
  closePanels();
  const el=$('[data-check-diary]');
  if(el)el.outerHTML=card();
  toast(md(date)+' 的复测已保存')
 };
 return {card,merge}
})();

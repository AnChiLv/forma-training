'use strict';
const allItems=p=>phaseKeys.flatMap((k,i)=>p[k].map(m=>({...m,part:i})));
const fmtTime=n=>pad(Math.floor(n/60))+':'+pad(n%60);
const choice=(id,txt,checked=false)=>`<label class="checkline"><input type="checkbox" id="${id}" ${checked?'checked':''}><span>${txt}</span></label>`;
const judge=(sport,logs)=>sport?.type==='篮球'&&sport?.intensity==='高'||logs.some(r=>['D','A','B'].includes(r.code)&&r.lines.some(l=>l.part===1&&l.done.length>0));
let readiness;
actions.start=key=>{
 if(db.active)return actions.resume();
 const date=['T','H','S'].includes(key)?now():current;
 const p=sessionPlan(key,date);
 const yesterday=day(now(),-1),last=db.daily[yesterday],today=db.daily[now()]||{};
 const tired=['D','A','B'].includes(key)&&(judge(last,byDate(yesterday))||judge(today,byDate(now()))||last?.type==='下肢'||today.legs==='沉重'||last?.legs==='沉重'||codeFor(day(now(),1))==='F');
 const machines=[...new Set(allItems(p).filter(m=>machine(m.id)).map(m=>m.id))];
 const isShort=['T','H','S'].includes(key);
 readiness={date,key,p,machines};
 openPanel(()=>['训练前确认',`<div class="row spread"><h3>${p.name}</h3><small>${pretty(now())}</small></div>
 <p class="intro">${date!==now()?'正在使用 '+md(date)+' 的计划，实际记录归入今天。':''}${p.reason||(limited?'先按今天的状态调整，动作途中出现疼痛就停。':'当前为通用示例，尚未应用个人限制。如有专属计划，请先导入。疼痛就停。')}</p>
 ${tired?note('记录提示腿部负荷偏高，或次日预留了全场球，建议先改为轻活动。'):''}
 <div class="ready"><h4>今天的身体状态</h4>
 ${choice('redFlag','有新发或加重的痛、麻木无力、关节不稳或活动明显受限',today.wrist==='加重')}
 ${!isShort?choice('neckReady','肩颈紧，但活动无痛',Number(today.neck)>=5)+choice('hipReady','腰髋紧，但活动无痛',Number(today.hip)>=5)+choice('easeDay','略累但动作稳定，每个多组动作减一组，至少留 3 次余力')+choice('tired','球后腿沉、睡眠差或恢复不足，改轻活动',tired):''}</div>
 ${machines.length?`<div id="machines"><h4>可选器械 · 默认跳过</h4><p>仅在符合医嘱、器械说明允许双手全程放松、活动无痛且无明显受限时勾选。检查调节、上下机和安全装置，不能擅自放开说明要求握住的把手。</p>${machines.map(id=>choice('ok-'+id,'<b>'+ex[id].name+'</b><br>'+ex[id].wristNote)).join('')}</div>`:''}
 <div id="readyInfo"></div>${limited?banner('本次遵循档案里的负荷限制，持续不适请尽快复评。'):''}`,'narrow',btn('开始跟练','launch','','primary full')]);
 showReady()
};
function prepare(){
 const {key,p,machines}=readiness;
 const yes=id=>document.getElementById(id)?.checked;
 const fallback=yes('tired');
 let steps=allItems(fallback?sessions.S:p).filter(m=>!wristMoves.has(m.id)&&(!machine(m.id)||yes('ok-'+m.id)));
 const notes=[];
 if(fallback)notes.push('换成轻活动，仍累可以直接休息');
 else{
  if(yes('neckReady')){notes.push('肩颈先轻柔活动，跳过杠铃主项、负重推拉及抬肩练习');steps=steps.filter(m=>![...heavyLifts,'row','dbrow','facepull','rearraise','reversefly','fly','deltmachine','bench','chestpress','incline','pullover','pulldown','lateral','pushup'].includes(m.id));if(!steps.some(m=>m.id==='chin'&&m.part===0))steps.splice(1,0,{...neck,part:0})}
  if(yes('hipReady')){notes.push('增加髋部准备，缩小幅度，下肢力量每项最多两组');if(!steps.some(m=>m.id==='hip'&&m.part===0))steps.splice(1,0,{...hips,part:0});steps=steps.map(m=>m.part===1&&ex[m.id].main.some(id=>MUSCLES[id][2]==='下肢')?{...m,sets:Math.min(m.sets,2)}:m)}
  if(yes('easeDay')){
   steps=steps.map(m=>m.part===1?{...m,sets:Math.max(1,m.sets-1),easy:true}:m);
   notes.push('已减量，每项至少保留一组，余力不足时可跳过');
  }
  if(machines.some(id=>!steps.find(m=>m.id===id)))notes.push('已排除未确认或与状态不符的器械');
 }
 if(!fallback){
  let first=true;
  steps=steps.flatMap(m=>{
   if(m.part!==1||!usesWeight(m.id))return [m];
   const ramps=[{...mv(m.id,1,heavyLifts.includes(m.id)?'5':'6–8',45,'专项热身 · 用很轻的重量，动作顺畅再继续。若有不适，停止该动作。'),part:0,ramp:true}];
   if(first||heavyLifts.includes(m.id))ramps.push({...mv(m.id,1,heavyLifts.includes(m.id)?'3':'3–5',60,'专项热身 · 轻松接近工作档位，先看动作质量。正式重量很轻时可跳过本组。'),part:0,ramp:true});
   first=false;return [...ramps,m]
  });
  const count=steps.filter(s=>s.ramp).length;
  if(count)notes.push('每个负重动作前穿插试做，共 '+count+' 组，不计入正式组');
 }
 steps=ShoulderDay.credit(steps,notes);
 const onlyBalance=key==='D'&&steps.every(m=>m.part!==1||m.id==='balance');
 if(onlyBalance)notes.push('只剩平衡练习，建议关闭后选择居家版');
 const blocked=yes('redFlag')||!steps.some(m=>m.part===1);
 return {steps,notes,blocked,flag:yes('redFlag'),code:fallback?'S':key,name:fallback?sessions.S.name:p.name}
}
function showReady(){
 const {steps,notes,blocked,flag,name}=prepare();
 const b=$('[data-do="launch"]');b.disabled=blocked;
 if($('#easeDay'))$('#easeDay').disabled=!!$('#tired')?.checked;
 if($('#machines'))$('#machines').hidden=!!$('#tired')?.checked;
 $('#readyInfo').innerHTML=blocked?flag?banner('暂停本次训练。突发剧痛、变形、持续麻木、明显无力或胸痛气短等需紧急就医。查看分级处理。','safety','info','warn'):note('没有可练的正式动作，请换一份计划。'):
 note('<b>'+name+' · 正式 '+sumsets(steps.filter(m=>m.part===1))+' 组</b><br>'+(notes.length?notes.join('。')+'。':'轻量起步，疼痛就停。'))
}
document.addEventListener('change',e=>{if($('#readyInfo')&&e.target.type==='checkbox')showReady()});
actions.launch=()=>{
 const {steps,blocked,code,name}=prepare();if(blocked||db.active)return;
 db.active={id:crypto.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2),name,code,date:now(),from:readiness.date,started:Date.now(),lines:steps.map(m=>({...m,done:[]})),cursor:0,rest:0};
 save();closePanels();layout();actions.resume()
};
const work=()=>db.active?.lines[db.active.cursor];
const completedSets=(a,part)=>a.lines.filter(m=>part===undefined||m.part===part).reduce((n,m)=>n+m.done.length,0);
function lastTime(id){
 for(const r of db.training){const m=r.lines.find(m=>m.id===id&&m.part===1&&m.done.length);if(m){const i=work()?.done.length||0,d=m.done[i];if(!d)continue;
   return '上次 '+md(r.date)+' 第 '+(i+1)+' 组'+(d.kg?' · '+d.kg+' kg':'')+(d.reps?' · '+d.reps+(d.unit||' 次'):'')+(d.rir?' · RIR '+d.rir:'')}}
 return ''
}
function sessionView(){
 const a=db.active,m=work();
 if(!m)return endView();
 const e=ex[m.id],n=m.done.length+1,done=completedSets(a),total=sumsets(a.lines),left=Math.ceil((a.rest-Date.now())/1000);
 const time=/分钟|秒/.test(m.reps);
 return [a.name,`<div class="row spread"><span class="badge">${phaseLabels[m.part]}</span><span class="subtle">已完成 ${done} / ${total} 组</span></div>
 <progress value="${done}" max="${total}" aria-label="训练进度"></progress>
 <div class="row spread"><h2>${e.name}</h2>${m.part===2&&m.id==='walk'?'':btn('动作要领 '+I('next',14),'exercise',e.id,'textbtn blue')}</div>
 <p class="dosebig">第 ${n} / ${m.sets} 组　·　${repText(m.reps)}</p>
 ${m.part===1&&usesWeight(m.id)?btn(I('weight',16)+effortTarget(m).label+'　选重说明','guide','dose','settarget')+trialCue(m):''}
 ${left>0?`<div class="restclock"><span>组间休息</span><strong id="resttime">${fmtTime(left)}</strong>${btn('+15 秒','addRest','','secondary')}${btn('结束休息','skipRest','','primary')}</div>`:m.part===2?(m.id==='walk'?Recovery.walk(m):'')+Recovery.choices(a.code):drawing(e)}
 <p class="workcue">${m.part===2&&m.id==='walk'?'':esc(m.cue||e.effort)}</p>
 ${machine(m.id)?'<p class="warn-inline">'+e.wristNote+'</p>':''}
 ${time&&left<=0?`<div class="row spread setclock"><span>${m.reps.includes('每侧')?'单侧计时，换侧再计一次':'动作计时'}</span>${btn(I('timer')+'<span id="moveclock">'+fmtTime(moveTime(m))+'</span>','moveTimer','','secondary')}</div>`:''}
 ${m.part===1&&left<=0?`<div class="fields actual">${usesWeight(m.id)?'<label>'+(heavyLifts.includes(m.id)?'含杆总重':['dbrow','rearraise','bench'].includes(m.id)?'每手':'负荷')+' kg<input id="actualKg" type="number" min="0" max="500" step="0.1" inputmode="decimal" placeholder="选填" value="'+(m.done.at(-1)?.kg||'')+'"></label>':''}<label>实做${m.reps.includes('每侧')?'每侧':''}${time?(m.reps.includes('秒')?'秒数':'分钟'):'次数'}<input id="actualReps" type="number" min="1" max="999" inputmode="numeric" placeholder="选填"></label>${e.kind==='力量'?'<label>余力 RIR<select id="actualRir"><option value="">未记录</option><option>0</option><option>1</option><option>2</option><option>3</option><option>4+</option></select></label>':''}</div>
 <small>${lastTime(m.id)||'不必练到力竭。保持动作稳定，疼痛就停。'}</small>`:''}
 <div class="row spread wrapline worklinks">${m.ramp?btn('略过试做组','skipRamp','','textbtn blue'):m.part===1&&usesWeight(m.id)?btn('下一组怎么调','effortLab','','textbtn blue'):''}${btn('跳过此动作','skipItem','','textbtn')}${btn('提前结束','endSession','','textbtn')}</div>`,'narrow workout',
 btn(I('check')+'完成本组','doneSet','','primary grow',left>0?'disabled':'')];
}
function moveTime(m){return (Number(m.reps.match(/[0-9]+/)?.[0])||1)*(m.reps.includes('分钟')?60:1)}
actions.moveTimer=()=>{
 const a=db.active;
 if(a.countTo>Date.now()){a.countRemain=Math.ceil((a.countTo-Date.now())/1000);a.countTo=0}
 else{a.countTo=Date.now()+1000*(a.countRemain||moveTime(work()));a.countRemain=0}
 tick();save();
};
function tick(){
 const a=db.active;if(!a||!panel.open)return;
 if($('#resttime')){
  const v=Math.ceil((a.rest-Date.now())/1000);
  if(v<=0){a.rest=0;save();showStep()}else $('#resttime').textContent=fmtTime(v)
 }
 if($('#moveclock')&&work()){
  const running=a.countTo>Date.now();
  const secs=running?Math.ceil((a.countTo-Date.now())/1000):a.countRemain||moveTime(work());
  $('#moveclock').textContent=(running?'暂停 ':a.countRemain?'继续 ':a.countTo?'再计一次 ':'开始 ')+fmtTime(secs);
 }
}
setInterval(tick,350);
function showStep(){
 anim.playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;anim.t=0;anim.rate=1;
 if(stack.length===0)openPanel(sessionView);else drawPanel();
 updateMotion();tick()
}
actions.resume=()=>{if(db.active){closePanels();showStep()}};
actions.addRest=()=>{db.active.rest+=15000;tick();save()};
actions.skipRest=()=>{db.active.rest=0;save();showStep()};
function advance(skip,skipSingleRamp=false){
 const a=db.active,m=work();if(!m||(!skip&&a.rest>Date.now()))return;
 if(skip){m.skipped=true;if(m.ramp&&!skipSingleRamp){while(a.lines[a.cursor+1]?.id===m.id){a.cursor++;a.lines[a.cursor].skipped=true}}}
 else{
  for(const f of $$('.actual input'))if(!f.reportValidity())return;
  m.done.push({kg:$('#actualKg')?.value||'',reps:$('#actualReps')?.value||'',unit:m.reps.includes('秒')?' 秒':m.reps.includes('分钟')?' 分钟':' 次',rir:$('#actualRir')?.value||''})
 }
 if(skip||m.done.length===m.sets)a.cursor++;
 a.countTo=0;a.countRemain=0;
 a.rest=!skip&&m.rest&&work()&&(m.ramp||m.part===work().part||work().ramp)?Date.now()+m.rest*1000:0;
 save();showStep();
}
actions.skipRamp=()=>advance(true,true);actions.doneSet=()=>advance(false);actions.skipItem=()=>advance(true);
function endView(){
 const a=db.active,done=completedSets(a),main=completedSets(a,1);
 return [work()?'提前结束训练':'训练小结',`<div class="finish"><div class="bigicon">${I(done?'check':'timer',36)}</div><h2>${a.name}</h2><p>正式完成 ${main} 组 · 热身与放松 ${done-main} 组</p></div>
 ${a.lines.filter(m=>m.part===1).map(m=>`<div class="linkrow"><span>${ex[m.id].name}</span><span>${m.done.length} / ${m.sets} 组</span></div>`).join('')}
 ${done?'<label class="memo">练后感受<textarea maxlength="260" id="sessionMemo" placeholder="腕肩是否舒适？下次想调整什么？"></textarea></label>':note('还没有完成任何一组，结束后不会写入训练记录。')}
 ${work()?btn('返回继续训练','back','','textbtn blue'):''}`,'narrow',btn(done?'保存训练记录':'结束本次训练','finish','','primary full')];
}
actions.endSession=()=>openPanel(endView);
actions.finish=()=>{
 const a=db.active;if(!a)return;
 const done=completedSets(a);
 if(done){
  a.memo=$('#sessionMemo')?.value.trim()||'';
  a.partial=a.lines.some(m=>m.part===1&&m.done.length<m.sets);
  a.ended=Date.now();db.training.unshift(a)
 }
 db.active=null;save();closePanels();layout();toast(done?'记录已保存，可在进度记录中查看':'已结束本次训练')
};

'use strict';
// All home-screen sessions are independent of the general exercise reference.
const mv=(id,sets,reps,rest=45,cue='')=>({id,sets,reps,rest,cue});
const easyWalk=mv('walk',1,'5 分钟',0,'从慢到快，身体微热即可。');
const neck=mv('chin',1,'6 次',20), openBook=mv('rotate',1,'每侧 5',20), hips=mv('hip',1,'每侧 6',20);
const cool=[mv('walk',1,'5 分钟',0,'逐渐放慢步伐，保持自然呼吸。拉伸按需选择。')];
const shoulderSet=[mv('chin',1,'6–8',20),mv('wall',2,'6–8',40),mv('prone',2,'8–10',50),openBook];
const hipSet=[hips,mv('bridge',2,'10–12'),mv('side',1,'每侧 10'),mv('deadbug',2,'每侧 5')];
// Four days are denser. Trim a few sets instead of squeezing the same volume into less time.
const cycleWork=(length,protect)=>{
 const brief=length===4;
 const core=[mv('deadbug',2,'每侧 6',50),mv('crunch',brief?1:2,'10',60)];
 return {
  P:protect?[mv('wall',1,'6–8',30,'肩胛准备 · 不计胸部力量组'),...core]:
    [mv('barbench',3,'8',150),mv('chestpress',brief?2:3,'10',120),...core],
  L:protect?[mv('pullover',2,'10',120),mv('prone',brief?1:2,'10',60),mv('inclinet',2,'10',75)]:
    [mv('pulldown',brief?2:3,'10',150),mv('dbrow',2,'每侧 10',120,'先做偏好的单臂划船，左右完成算一组'),mv('row',2,'10',120,'躯干稳定，疲劳时不靠后仰补次数'),
     mv('facepull',2,'12',90),mv('rearraise',brief?2:3,'15',75)],
  D:[...(protect?[mv('legpress',brief?2:3,'10',150),mv('legcurl',2,'12',90),mv('abduction',1,'15',75)]:
    [mv('backsquat',3,'6',180),mv('deadlift',2,'5',180),mv('lyingcurl',brief?2:3,'12',90)]),
    mv('seatedcalf',brief?1:2,'12',75),mv('balance',1,'每侧 20 秒',30,'留出安全空间，站不稳就跳过')]
 }
};
const cycleItems=cycleWork(5,limited);
const sessions={
 P:{short:'胸 · 核心',icon:'gym',name:limited?'核心与肩胛控制':'胸部与核心',focus:limited?'免握轻练':'推胸',time:limited?[7,16,5]:[9,38,5],
  warm:[easyWalk,openBook,...(limited?[]:[mv('wall',1,'6–8',30)])],items:cycleItems.P,
  cool,tip:limited?'暂缓负重推胸，不安排夹胸。前臂轻触墙面练肩胛控制，不算胸部增肌组。':'卧推与机器推胸各做一项。可用平板哑铃卧推替换杠铃卧推，组数不叠加。肩腕不适就停止。'},
 L:{short:'背 · 后束',icon:'gym',name:'背部与肩后束',focus:limited?'免握轻练':'背部优先',time:limited?[10,22,5]:[11,48,5],
  warm:[easyWalk,openBook,mv('wall',1,'6–8',30)],items:cycleItems.L,
  cool,tip:limited?'暂缓强握的推拉与飞鸟。肘垫机须允许免握，W 和 T 提臂都徒手做。常规组次见「三练总览」。':'先做下拉，再做单臂哑铃划船，最后用坐姿划船补足水平拉。正式组留 2–3 次余力。若为了完成次数开始耸肩或后仰，就减重或结束这组。'},
 D:{short:'腿 · 臀腿',icon:'gym',name:'腿部与臀部',focus:'力量与平衡',time:limited?[12,32,5]:[12,46,5],
  warm:[easyWalk,hips,mv('chair',1,'6–8',30),mv('bridge',1,'6–8',30)],items:cycleItems.D,
  cool,tip:limited?'腿举和腿弯举使用不需要用手握紧的器械，腿沉时可以顺延。':'深蹲优先，硬拉留足余力。若深蹲后躯干已不稳，跳过硬拉。每项单独热身，腿沉就顺延。'},
 S:{short:'轻活动',icon:'leaf',name:'活动度与恢复',focus:'可选轻练',time:[3,12,5],warm:[mv('walk',1,'3 分钟',0)],items:[neck,openBook,mv('wall',1,'6–8',30),hips,mv('bridge',1,'10–12'),mv('deadbug',1,'每侧 5')],cool:[cool[0]],tip:'按舒适范围轻松活动。感到疲劳可以直接休息，不用补课。'},
 K:{short:'投篮',icon:'ball',name:'投篮预留日',focus:'可调整',items:[]},
 F:{short:'全场球',icon:'ball',name:'全场对抗预留日',focus:'可调整',items:[]},
 R:{short:'恢复',icon:'moon',name:'恢复日',focus:'休息',items:[]},
 T:{short:'肩颈练习',icon:'body',name:'肩颈与胸椎',focus:'活动度',time:[0,8,0],warm:[],items:shoulderSet,cool:[],tip:'做完慢慢抬手，比较舒适程度。前臂仅轻触，手腕不受力。'},
 H:{short:'腰髋练习',icon:'body',name:'骨盆与腰髋',focus:'活动度',time:[0,10,0],warm:[],items:hipSet,cool:[],tip:'动作中保持呼吸。以稳定舒适为目标，起身时避免用手支撑。'}
};
const home={
 P:{name:limited?'肩胛与核心':'胸与核心 · 居家',items:[...(limited?[]:[mv('pushup',3,'8–12',90)]),mv('wall',2,'6–8',40),mv('deadbug',2,'每侧 6'),mv('crunch',2,'8–12')],tip:'前臂轻触墙面，不把重量压上去。保持舒适，避免耸肩。居家控制练习和负重训练的刺激不同。'},
 L:{name:'上背控制 · 居家',items:[mv('prone',3,'8–10',60),openBook,mv('wall',2,'6–8',40),mv('deadbug',2,'每侧 6')],tip:'徒手 W 练习上背与肩胛控制，无法代替完整的负重拉力训练。'},
 D:{name:'腿日 · 居家',items:[mv('split',2,'每侧 8–10',100),mv('bridge',2,'10–12',75),mv('side',2,'每侧 10',60),mv('calf',2,'12–15',60),mv('balance',1,'每侧 20 秒',30)],tip:'动作稳定优先。分腿蹲两侧做完算一组，仍感疲劳时不必做完全部动作。'},
 X:{name:'核心轻练 · 居家',items:[mv('deadbug',2,'每侧 6',50),mv('bridge',1,'8–10',60),mv('wall',2,'6–8',40),mv('crunch',2,'8–10',60)],tip:'今天做轻量控制。腿仍沉就跳过臀桥，肩颈紧就缩小抬手范围。'}
};
const patterns={4:'PLDR',5:'PLRDR'};
if(!db.rotation){db.rotation=structuredClone(localPack?.rotation||{length:5,first:'P',start:now(),events:{},legGap:false});save()}
// Only replace the original untouched seven-day preference; never overwrite a manual schedule.
if(limited&&!db.rotationChanged&&db.rotation.legGap&&!db.rotation.changes?.length&&
   db.rotation.start===localPack.rotation?.start&&db.rotation.length===5&&db.rotation.first==='P'&&
   JSON.stringify(db.rotation.events)===JSON.stringify(localPack.rotation.events)){
 db.rotation.legGap=false;save()
}
const sumsets=items=>items.reduce((n,x)=>n+x.sets,0);
const duration=p=>(p.time||[]).reduce((a,b)=>a+b,0);
const byDate=s=>db.training.filter(r=>r.date===s);
const legacy={A:'D',B:'D',U:'L',V:'P'};
const sport=k=>['K','F'].includes(k);
const actual=d=>db.daily[d]?.type==='篮球'?(db.daily[d].intensity==='高'?'F':'K'):null;
const legsDone=d=>db.daily[d]?.type==='下肢'||byDate(d).some(a=>'DAB'.includes(a.code)&&a.lines.some(m=>m.part===1&&m.done.length));
const dateDistance=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000);
const rotationAt=(d,r=db.rotation)=>[...(r.changes||[])].reverse().find(x=>x.start<=d)||r;
function generate(r,until){
 const out={};
 let pat=patterns[r.length],index=pat.indexOf(r.first),lastLeg='',owe=false;
 let rule=r;
 const event=d=>actual(d)||r.events[d];
 for(let j=6;j>0;j--){const prev=day(r.start,-j);if(legsDone(prev)||r.events[prev]==='D')lastLeg=prev}
 for(let d=r.start;d<=until;d=day(d,1)){
  const changed=r.changes?.find(c=>c.start===d);
  if(changed){rule=changed;pat=patterns[rule.length];index=pat.indexOf(rule.first);owe=false}
  const k=pat[index],forced=event(d),opponent=event(day(d,-1))==='F'||event(day(d,1))==='F';
  const gap=lastLeg?dateDistance(d,lastLeg):Infinity;
  const canLeg=!opponent&&gap>=(rule.legGap?7:2);
  let picked=k,consume=true,reason='';
  if(forced){
   picked=forced;
   if(sport(forced)||['S','R'].includes(forced)){
    consume=k==='R';if(!consume)reason='当天另有安排，原定训练顺延。';
   }else if(forced==='D'&&!canLeg){picked='R';consume=false;reason='与全场对抗相邻或未满足腿日间隔，已保留恢复时间。'}
  }else if(k==='D'&&!canLeg){
   picked='R';owe=true;
   reason=opponent?'全场对抗前后预留缓冲，腿日移到合适的恢复日。':'按腿日间隔保留恢复时间，下一次合适的恢复日再练腿。';
  }else if(k==='R'&&owe&&canLeg){picked='D';reason='前次腿日顺延至今天，按恢复状态决定是否训练。'}
  if(picked==='D'||legsDone(d)){lastLeg=d;owe=false}
  out[d]={code:picked,reason,index:index+1};
  if(consume)index=(index+1)%pat.length;
 }
 return out
}
let activeCalendar={},calendarKey='';
function calendar(){
 const key=JSON.stringify([db.rotation,db.daily,db.training.length,now(),current]);
 if(key!==calendarKey){activeCalendar=generate(db.rotation,day(current>now()?current:now(),30));calendarKey=key}
 return activeCalendar
}
const codeFor=s=>(s>day(current>now()?current:now(),30)?generate(db.rotation,s):calendar())[s]?.code||actual(s)||db.rotation.events[s]||'R';
const schedule=s=>week(s).map(codeFor).join('');
const ballCount=s=>[...schedule(s)].filter(sport).length;
const venue=(d=current)=>db.venues[d]||'gym';
const editKey=d=>venue(d)==='home'?d+'@home':d;
function sessionPlan(key,s=current){
 key=legacy[key]||key;
 let base=key==='X'?datePlans[s]:sessions[key];
 if(!base)return sessions.R;
 if(venue(s)==='home'&&home[key])base={...base,...home[key],warm:key==='P'?[easyWalk,openBook]:key==='L'?[easyWalk,neck]:key==='D'?[easyWalk,hips,mv('chair',1,'6–8',30)]:base.warm,time:[7,20,5],focus:'居家'};
 if(venue(s)==='gym'&&Object.hasOwn(cycleItems,key)){
  if(rotationAt(s).length===4)base={...base,items:cycleWork(4,limited)[key],time:[base.time[0],base.time[1]-4,base.time[2]]};
  if(key==='D'&&limited)base={...base,tip:'若器械必须握把、操作安全杆或手部撑扶，请切换居家版。腿沉就顺延。'};
 }
 const custom=db.custom[editKey(s)];
 if(custom&&(legacy[custom.key]||custom.key)===key)return {...base,...custom,focus:'已编辑',tip:'已按当天编辑内容安排。器械按实际条件选用，动作质量下降时停止。'};
 if(key==='D'&&ballCount(s)>=3)return {...base,name:base.name+' · 减量',time:[8,18,5],items:base.items.map(m=>({...m,sets:1})),tip:'本周已有至少三次球类预留，每个动作先减至一组。腿仍沉就改休息。'};
 return base
}
actions.venue=v=>{db.venues[current]=v;phase=1;save();layout()};
const wristMoves=new Set(EXERCISES.filter(e=>e.wrist==='loaded').map(e=>e.id));
const machine=id=>ex[id].wrist==='conditional';
const thumbnail=(id,t=id==='pulldown'?.5:id==='rdl'?.1:.32)=>`<div class="thumb">${motionSVG(id,t)}</div>`;
const repText=s=>/秒|分钟|次/.test(s)?esc(s):esc(s)+' 次';
const labels=ids=>ids.map(i=>MUSCLES[i][0]).join('、');
const usesWeight=id=>gymIds.has(id)&&!['bike','inclinet','roman'].includes(id);
const repRange=reps=>{
 const m=reps.trim().match(/^(\d{1,2})(?:\s*[-–~～至]\s*(\d{1,2}))?\s*次?$/);
 if(!m||+m[1]<1||+(m[2]||m[1])<+m[1])return null;
 return [+m[1],+(m[2]||m[1])]
};
// Conservative starting points for these prescribed reps only, never maxima to test.
const trialBands={barbench:[8,.60,.65],backsquat:[6,.62,.67],deadlift:[5,.65,.70]};
const heavyLifts=Object.keys(trialBands);
const referenceLifts=[...heavyLifts,'rearraise'];
const liftData=()=>db.liftRefs??localPack?.liftRefs??{};
function trialText(m){
 const {id,reps}=m,ref=liftData()[id];
 if(m.easy)return '';
 if(id==='rearraise'&&ref&&reps==='15')return '试用每手 '+ref+' kg';
 if(!heavyLifts.includes(id))return '';
 const [n,a,b]=trialBands[id];
 if(reps!==String(n))return '';
 if(!ref)return '轻杆起步，按余力选重';
 const kg=x=>Math.round(x*ref/2.5)*2.5;
 if(kg(a)<2.5)return '按余力选轻杆';
 return '含杆试重 '+kg(a)+(kg(a)===kg(b)?'':'–'+kg(b))+' kg'
}
const trialCue=m=>trialText(m)?'<small class="trialcue">'+trialText(m)+'</small>':'';
actions.liftSettings=()=>openPanel(()=>['试重参考',`
 <p class="intro">选填已有数据，不用测试极限。前三项填历史单次最大重量，含杆和杠铃片。反向飞鸟填单只哑铃平常使用的重量。</p>
 <div class="fields liftfields">${referenceLifts.map(id=>'<label>'+({barbench:'卧推',backsquat:'深蹲',deadlift:'硬拉',rearraise:'反向飞鸟 · 每手'})[id]+' kg<input type="number" inputmode="decimal" min="0.1" max="500" step="0.1" data-lift="'+id+'" placeholder="可留空" value="'+esc(liftData()[id]||'')+'"></label>').join('')}</div>
 <p class="intro">卧推 8 次、深蹲 6 次、硬拉 5 次分别从历史水平约 60–65%、62–67%、65–70% 估算，按 2.5 kg 取近似值。仅为起步示例，换次数后重新按余力选重。</p>
 ${note('恢复训练先看获准的负荷范围，最低建议重量也可以下调。录入重量不会解除保护。滑轮器械按同机档位和实际余力调整。')}
 ${guideRows(['dose',guardGuide])}`,'narrow',btn('保存到本机','saveLifts','','primary full')]);
actions.saveLifts=()=>{
 const refs={};
 for(const f of $$('[data-lift]')){
  if(!f.reportValidity())return;
  if(f.value)refs[f.dataset.lift]=Number(f.value)
 }
 db.liftRefs=refs;const stored=save();actions.back();layout();if(stored)toast('已更新本机试重参考')
};
// RM describes the chosen load, not the number of repetitions to perform.
function effortTarget(m,light=limited){
 const easy=light||m.easy||heavyLifts.includes(m.id),range=repRange(m.reps.replace(/^每侧\s*/,''));
 if(usesWeight(m.id)&&range){
  const min=range[0]+(easy?3:2),max=range[1]+3;
  const load=(min===max?min:min+'–'+max)+'RM';
  return {label:'约 '+load+' · '+(easy?'至少留 3':'留 2–3')+' 次',minRir:easy?3:2}
 }
 const cue={balance:'站稳为先',deadbug:'腰背稳定',crunch:'颈部放松',prone:'徒手 · 不耸肩',inclinet:'徒手 · 不借力'};
 return {label:cue[m.id]||(ex[m.id].kind==='力量'?'留至少 3 次':'舒适范围')}
}
function exerciseRow(item,index,kind='normal'){
 const e=ex[item.id],target=kind==='work'?effortTarget(item):null;
 return btn(`<span class="idx">${pad(index+1)}</span>${thumbnail(e.id)}<span class="grow"><strong>${e.name}</strong><small>${esc(item.cue)||(machine(item.id)?'可选 · ':'')+labels(e.main.slice(0,2))}</small></span><span class="dose">${item.sets} 组 <span>×</span> ${repText(item.reps)}${target?'<b class="loadhint">'+target.label+'</b>'+trialCue(item):''}<small>${item.rest?'休息 '+item.rest+' 秒':'按舒适节奏'}</small></span>${I('next',16)}`,'exercise',item.id,'exrow '+kind)
}
function legend(mobile=false){return `<div class="legend"><span><i></i>主要涉及</span><span><i></i>协同或稳定</span></div>`}
function groups(items){
 const main=[...new Set(items.flatMap(m=>ex[m.id].main))];
 return [main,[...new Set(items.flatMap(m=>ex[m.id].assist))].filter(k=>!main.includes(k))];
}
function dayMap(items){
 const [main,assist]=groups(items);
 return `<section class="card targetcard"><div class="row spread"><h2>肌群分布</h2>${ib('expand','放大肌群图','expand','plan')}</div>
 ${anatomy(main,assist)}
 ${legend()}<div class="line"></div>${btn(I("layers",18)+"局部放大 · 看动作发力","blOpen","plan","softbtn full blLaunch")}
 <div class="row spread"><span class="subtle">${items.some(m=>machine(m.id))?'含可选动作 · 点图看名称':'点正面或背面看肌肉名称'}</span>${btn('3D 解剖 '+I('arrow',15),'go','anatomy','textbtn blue')}</div></section>`;
}
let phase=1;
const phaseKeys=['warm','items','cool'],phaseLabels=['热身','正式训练','放松'];
const thisDay=()=>sessionPlan(codeFor(current),current);
const phaseItems=()=>thisDay()[phaseKeys[phase]]||[];
const tipCard=()=>`<section class="card statuscard"><h3>${I('shield',20)} ${limited?'训练保护':'开始之前'}</h3><p>${limited?'避开强握、重推、手撑和负重旋转。器械从调节到离开都需满足限制，无法确认就跳过。':'根据今天的恢复和场地调整动作。首次接触器械时，先请教练确认座椅、固定装置与起始重量。'}</p>${btn(limited?'查看个人注意事项':'查看训练安全','guide',guardGuide,'textbtn blue')}</section>`;
function pastReport(d){
 const r=db.daily[d];if(d>=now()||byDate(d).length||!r?.type)return null;
 return {short:esc(r.type),icon:r.type==='篮球'?'ball':r.type==='休息'?'moon':'check',name:pretty(d)+' · '+r.type}
}
function historical(d){
 const rep=pastReport(d),r=db.daily[d];
 return `<div class="dashboard"><section class="card padded restday"><div class="bigicon">${I(rep.icon,36)}</div><h2>${esc(rep.name)}</h2><p>${esc(r.memo)||'已手动记录活动。'}</p><div class="row wrapline">${btn('修改记录','log',d,'secondary')}${btn('查看训练记录','go','records','primary')}</div></section><aside>${tipCard()}</aside></div>`;
}
function weekBlock(){
 const dates=week(current), w=schedule(current);
 const title=dates.includes(now())?'本周训练':dates[0]>now()?'后续训练':'往期计划';
 const span=x=>x.slice(5).replace('-','.');
 return `<div class="weekhead row spread"><div class="row weektitle"><h1>${title}</h1><div class="row weekcontrols">${ib('prev','上一周','week','-7')}<span>${span(dates[0])} – ${span(dates[6])}</span>${ib('next','下一周','week','7')}</div>${current===now()?'':btn('今天','date',now(),'backtoday')}</div>
 <div class="row headerRight"><span>${[...w].filter(k=>'PLDX'.includes(k)).length} 次训练 · ${ballCount(current)} 次篮球预留</span>${btn(I('sliders',17)+'调整计划','schedule','','secondary')}</div></div>
 <div class="weekstrip">${dates.map((d,i)=>{
  const k=w[i],p=pastReport(d)||sessionPlan(k,d), done=!!pastReport(d)||byDate(d).some(t=>t.code===k&&!t.partial)||('KF'.includes(k)&&db.daily[d]?.type==='篮球');
  return btn(`<span class="dateLine"><span><span class="dow">周</span>${days[i]}<b>${d.slice(8)}</b></span>${d===now()?'<em>今天</em>':done?I('check',16):''}</span>
  <span class="dayName">${done?I('check',18):I(p.icon,18)}<span class="largeLabel">${esc(p.short)}</span><span class="tinyLabel">${done?'完成':compact[k]}</span></span>`,'date',d,`daycard ${d===current?'picked':''} ${k==='R'||k==='S'?'quiet':''}`,`aria-pressed="${d===current}" aria-label="${pretty(d)} ${p.short}${done?' 已完成':''}"`)
 }).join('')}</div>`
}
function trainingBlock(k,p){
 let completed=byDate(current).some(t=>t.code===k&&!t.partial);
 return `<div class="dashboard"><div>
 <section class="card routine">
 ${home[k]?'<div class="venuebar row spread"><b>'+pretty(current)+'</b><div class="segments">'+['gym','home'].map((v,i)=>btn(i?'居家':'健身房','venue',v,v===venue()?'selected':'')).join('')+'</div></div>':''}<div class="routinehead"><div class="row spread"><div class="row titleline"><h2>${p.name}</h2><span class="badge">${completed?'已完成':p.focus}</span></div>
 ${btn(I(db.active?'timer':'play',17)+(db.active?'继续训练':completed?'再练一次':'开始训练'),db.active?'resume':'start',k,'primary launch')}</div>
 <div class="meta"><span>${I('clock',17)}约 ${duration(p)} 分钟</span><span>${I('layers',17)}${p.items.length} 个动作</span><span>${I('list',17)}${p.items.some(m=>machine(m.id))?'最多':'共'} ${sumsets(p.items)} 组</span>${btn(I('edit',14)+'编辑当天','editDay','','textbtn blue editday')}</div></div>
 ${p.reason?btn(I('info',16)+'<span>'+(p.brief||'查看当日安排依据')+'</span>'+I('next',14),'why','','why'):''}
 <div class="routinetabs">${phaseLabels.map((n,i)=>btn(n+' <small>'+p.time[i]+' 分钟</small>','phase',i,phase===i?'selected':'',`aria-pressed="${phase===i}"`)).join('')}</div>
 <div class="routinebody">${phaseItems().map((m,i)=>phase===2&&m.id==='walk'?Recovery.walk(m):exerciseRow(m,i,phase===1?'work':'normal')).join('')}${phase===2?Recovery.choices(k):''}</div>
 <div class="routinefoot">${phase===1&&limited&&Object.hasOwn(cycleItems,k)&&venue()==='gym'?btn('查看常规组次与试重参考','cycleOverview','regular','textbtn blue seeRegular'):''}${note(phase===1?p.tip:phase===0?'先活动到微热。器械专项热身会在跟练时插入对应动作前，不计入正式组。':'轻松收尾即可，按舒适度选择。若出现疼痛就停下。')}<div class="row spread wrapline">${btn('分部位热身','warmLab',k,'textbtn blue')}${btn(phase===2?'拉伸到什么程度':'RM 与选重','guide',phase===2?'stretching':'dose','textbtn blue')}</div></div></section>
 </div><aside>${dayMap(phaseItems())}${tipCard(k)}</aside></div>`
}
function restBlock(k,p){
 const ball='KF'.includes(k);
 return `<div class="dashboard"><section class="card padded restday"><div class="bigicon">${I(p.icon,38)}</div><h2>${p.name}</h2>
 <p>${ball?(limited?'这里只预留时间。复评前建议暂缓打球，尤其是全场对抗。请分别确认投篮、接球和对抗的恢复条件。可改为轻松走路，今天不叠加腿部训练。':'记录实际活动强度和腿部感受，球后明显疲劳就顺延训练。'):'今天不安排力量训练。睡好、正常吃饭，久坐后起来走动一下。身体仍疲劳时无需补练。'}</p>
 <div class="row wrapline">${btn(current===now()?'记录今日感受':'记录感受','log',current,'primary')}${btn(ball?'查看安全建议':'试试轻活动',ball?'guide':'start',ball?guardGuide:'S','secondary')}</div>
 <div class="line"></div><h3>下次训练</h3>${nextSession()}</section>
 <aside>${tipCard(k)}<section class="card padded"><h3>恢复与安排</h3>${guideRows(['principles','tension','growth'])}</section></aside></div>`
}
function nextSession(){
 for(let i=1;i<=14;i++){let d=day(current,i),k=codeFor(d);if('PLDX'.includes(k))return btn(pretty(d)+'　'+sessionPlan(k,d).name+I('arrow',16),'date',d,'textbtn blue')}
 return '暂无排课'
}
function cycleBar(){
 const r=rotationAt(current),entry=calendar()[current];
 return `<div class="cyclebar row spread"><div>${btn(I('layers',16)+r.length+' 天 · 三练总览','cycleOverview','','textbtn blue')}<span>${sequence(r)}</span></div>${btn(r.legGap?'腿间隔 ≥7 天':'每轮一次腿','schedule','','textbtn gaplabel')}</div>${entry?.reason?note(entry.reason):''}`
}
const profilePrompt=()=>limited?'':btn(I('person',18)+'<span>通用示例 · 尚未应用个人限制</span><b>导入计划</b>','import','','importbar');
pages.plan=()=>weekBlock()+cycleBar()+profilePrompt()+ShoulderDay.card(current)+(pastReport(current)?historical(current):thisDay().items.length?trainingBlock(codeFor(current),thisDay()):restBlock(codeFor(current),thisDay()));
actions.date=d=>{current=d;phase=1;layout();$('.weekstrip .picked')?.scrollIntoView({behavior:'instant',block:'nearest',inline:'center'})};
actions.week=n=>actions.date(day(current,+n));
actions.phase=i=>{phase=+i;layout()};
let draft;
const rotationNames={P:'胸腹',L:'背肩',D:'腿',R:'休'};
function cycleOrder(r){
 const p=patterns[r.length],i=p.indexOf(r.first);
 return [...(p.slice(i)+p.slice(0,i))]
}
const sequence=r=>cycleOrder(r).map(c=>rotationNames[c]).join(' · ');
const compact={...rotationNames,S:'活动',K:'投篮',F:'全场',X:'轻练'};
// Show the full split even on a day with a basketball reservation or a one-off lesson.
let cyclePreview;
const zoneOf={barbench:'胸部',dbrow:'背部',facepull:'肩后束',rearraise:'肩后束',backsquat:'腿部',deadlift:'腿部',lyingcurl:'腿部',chestpress:'胸部',fly:'胸部',pulldown:'背部',row:'背部',pullover:'背部',prone:'背部',reversefly:'肩后束',inclinet:'肩后束',crunch:'核心',deadbug:'核心',legpress:'腿部',legcurl:'腿部',abduction:'腿部',seatedcalf:'腿部'};
function splitView(){
 const {rule,protect}=cyclePreview,workouts=cycleWork(rule.length,protect);
 const all=Object.values(workouts).flat();
 const totals=['背部','肩后束','胸部','核心','腿部'].map(z=>{
  const sets=sumsets(all.filter(m=>zoneOf[m.id]===z));
  return '<div><span>'+z+'</span><b>'+sets+' 组</b><small>周均 '+Number((sets*7/rule.length).toFixed(1))+'</small></div>'
 }).join('');
 const row=m=>{
  const t=effortTarget(m,protect);
  const note=protect&&machine(m.id)?' · 可选':'';
  return btn(`<span class="grow"><strong>${ex[m.id].name}</strong><small>${zoneOf[m.id]||(m.id==='wall'?'控制':'平衡')}${note} · 休 ${m.rest} 秒</small></span>
    <span class="splitdose">${m.sets} 组 × ${repText(m.reps)}<b class="loadhint">${t.label}</b>${trialCue(m)}</span>`,'exercise',m.id,'splitrow')
 };
 const classes=cycleOrder(rule).map((k,i)=>k==='R'?'<p class="splitrest">第 '+(i+1)+' 天　恢复</p>':
  `<section class="splitclass"><h3>第 ${i+1} 天　${!protect&&k==='P'?'胸部与核心':sessions[k].name}</h3>${workouts[k].map(row).join('')}</section>`).join('');
 return ['三练总览',`<div class="row spread"><h2>健身房 · 每 ${rule.length} 天一轮</h2>${btn('调整周期','changeCycle','','textbtn blue')}</div>
 ${limited?`<div class="segments splitmode">${['免握安排','常规参考'].map((v,i)=>btn(v,'splitMode',i,protect===(i===0)?'selected':'','aria-pressed="'+(protect===(i===0))+'"')).join('')}</div>
 <p class="splitintro">${protect?'保护期暂缓负重推胸。徒手 W 和 T 提臂练控制。选「常规参考」查看卧推、下拉、划船及深蹲硬拉。':'仅供复评获准后参考。负重推拉、架杠、抓握及撑手仍受限制，切换此页不会更改跟练。'}</p>`:''}
 <div class="splittotals">${totals}</div>
 ${ShoulderDay.overview(current)}
 <p class="splitintro">上排为每轮组数，下排按 7 天折算。按主要部位计一次，不计热身和平衡。腿部合计覆盖多块肌肉。${protect?'含可选及徒手控制组，强度与常规版不同。':'划船也用到肩后束，不重复计组。'}${rule.legGap?'腿日间隔至少 7 天，部分轮次会顺延。':''}</p>
 ${btn((protect?'约 13RM 做 10 次，至少留 3 次。':'约 12–13RM 做 10 次，留 2–3 次。')+'查看选重方法','guide','dose','textbtn blue rmhelp')}
 ${protect?'':`<div class="liftbar">${btn(I('weight',17)+(heavyLifts.some(k=>liftData()[k])?'修改试重参考':'填入三大项重量'),'liftSettings','','secondary')}${btn('每周要练满 10 组吗？','guide','volumePlan','textbtn blue')}</div>
 <p class="splitintro">先轻后重，试重从低端开始。卧推可换成轻哑铃卧推，两种选一。三大项至少留 3 次，器械按同一台机器选档。关节不适就停。</p>`}
 ${classes}<p class="splitintro">每组按标注保留余力，无需练到力竭。遇到球赛、特殊课程或自行编辑，按当天计划执行，不用补做。没有合适的器械时，回到日历切换居家版。</p>
 ${guideRows(['dayChoice','principles'])}`,'narrow splitview']
}
actions.cycleOverview=mode=>{cyclePreview={rule:rotationAt(current),protect:limited&&mode!=='regular'};openPanel(splitView)};
actions.splitMode=i=>{cyclePreview.protect=limited&&i==='0';drawPanel()};
actions.changeCycle=()=>{closePanels();actions.schedule()};
function scheduleForm(){
 const rule=rotationAt(current,draft);
 const cal=generate(draft,day(current,16));
 return ['调整计划',`<div class="row spread"><h3>每轮三练</h3><span class="badge">从 ${md(current)} 调整</span></div>
 <div class="segments pattern">${[5,4].map(n=>btn(n+' 天一轮','pattern',n,rule.length===n?'selected':'')).join('')}</div>
 <p class="patternname">${sequence(rule)}</p><div class="row spread"><label for="startPhase">轮换起点</label><select id="startPhase">${['P','L','D','R'].map(k=>`<option value="${k}" ${rule.first===k?'selected':''}>${k==='R'?'恢复':rotationNames[k]}日</option>`).join('')}</select></div>
 <label class="checkline"><input type="checkbox" id="legGap" ${rule.legGap?'checked':''}>两次腿日间隔至少 7 天</label>
 <p class="subtle">胸部与核心、背部与肩后束、腿部各练一次。4 天版减少部分正式组。启用 7 天间隔后，未到 7 天时先恢复，腿训移到后面合适的空档。全场球前后也给腿留一天缓冲。以上是排程偏好，可再按恢复调整。</p>
 <div class="line"></div><h3>本周安排</h3><p class="subtle">篮球、休息会顺延当天的力量课。指定胸腹、背肩或腿仅替换当天，腿日受上述间隔限制。选择自动恢复轮换。</p>
 <div class="weekedit">${week(current).map((s,i)=>{
  const k=cal[s]?.code||draft.events[s]||'R',manual=draft.events[s];
  return `<label>周${days[i]} <small>${md(s)} · ${compact[k]}</small><select aria-label="周${days[i]}" data-weekday="${i}"><option value="">自动</option>${[...(datePlans[s]?['X']:[]),'K','F','R','S','P','L','D'].map(code=>`<option value="${code}" ${manual===code?'selected':''}>${code==='X'?datePlans[s].short:sessions[code].short}</option>`).join('')}</select></label>`}).join('')}</div>
 ${note('已记入身体记录的篮球按实际情况计入。频率或起点修改从所选日期生效，已记录训练不会被删除。')}
 ${btn('为什么这样分化？','guide','principles','textbtn blue')}`,'narrow',btn('保存安排','saveWeek','','primary full')];
}
actions.schedule=()=>{draft=structuredClone(db.rotation);openPanel(scheduleForm)};
function setRule(change){
 const curr=rotationAt(current,draft), updated={length:curr.length,legGap:!!curr.legGap,first:curr.first,...change,start:current};
 if(current<=draft.start)Object.assign(draft,updated);
 else draft.changes=[...(draft.changes||[]).filter(c=>c.start!==current),updated].sort((a,b)=>a.start.localeCompare(b.start));
 drawPanel(true)
}
actions.pattern=n=>setRule({length:+n});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='legGap')setRule({legGap:el.checked});
 if(el.id==='startPhase')setRule({first:el.value});
 if(el.matches('[data-weekday]')){
  const d=week(current)[+el.dataset.weekday];if(el.value)draft.events[d]=el.value;else delete draft.events[d];drawPanel(true)
 }
});
actions.saveWeek=()=>{db.rotation=draft;db.rotationChanged=true;save();closePanels();phase=1;layout();toast('已更新滚动安排')};

'use strict';
let foodDate=now();
const activityNames={rest:'休息 / 轻活动',lift:'力量训练',shoot:'轻松投篮',ball:'高强度篮球',other:'其他运动'};
const dayMeta=d=>db.foodDays[d]||{};
function dayActivity(d){
 const m=dayMeta(d),logs=byDate(d).filter(r=>completedSets(r,1)>0&&'PLDXABUV'.includes(r.code));
 const manual=db.daily[d],c=codeFor(d);
 const inferred=logs.length?'lift':manual?.type==='篮球'?(manual.intensity==='高'?'ball':'shoot'):manual?.type==='休息'?'rest':['上肢','下肢','核心','全身'].includes(manual?.type)?'lift':'';
 const k=m.activity||inferred||(c==='F'?'ball':c==='K'?'shoot':'PLDX'.includes(c)?'lift':'rest');
 const log=logs[0];
 const start=m.start||(!m.activity&&log?stampTime(new Date(log.started)):'');
 const end=m.end||(!m.activity&&log?stampTime(new Date(log.ended)):'');
 return {k,label:activityNames[k],start,end,planned:!m.activity&&!inferred}
}
const rollChange=(d,k)=>{
 const w=measureFor(k,d),prior=measureFor(k,day(d,-7)),min=k==='weight'?3:2;
 return {current:useMean(w),n:w.length,previous:useMean(prior),nprev:prior.length,delta:w.length>=min&&prior.length>=min?useMean(w)-useMean(prior):null}
};
function foodWeek(d){
 const days=rollFood(d),all=days.map(date=>({date,...dayFood(date)})),full=all.filter(a=>a.full);
 const means=nutrientsAt(k=>{const records=full.filter(a=>a.ready(k));return {n:records.length,v:useMean(records.map(a=>a.total[k]))}});
 const weight=rollChange(d,'weight'),waist=rollChange(d,'waist');
 const delta=n=>(n>0?'+':'')+foodNum(n,2);
 const desc=weight.delta===null?'连续两周各记至少 3 次晨重后，再比较均值。':waist.delta===null?'再补两周同条件下的腰围，每周至少两次，结合力量表现判断。':
 weight.delta>0&&waist.delta>0?'两项均值都在上升。若再持续一两周且力量表现没改善，先检查饮料、烹调油和额外加餐。':
 weight.delta<0?'晨重均值在下降。如果还伴随训练表现或精神变差，先检查吃得是否足够。':'结合相似动作的重量、次数和余力复盘。腰围稳定、力量进步时可以先保持饭量。';
 return {days,full,all,means,weight,waist,delta,desc}
}
function foodWeekView(){
 const w=foodWeek(foodDate),t=dietTargets(foodDate);
 const rows=[['晨重',w.weight,'kg'],['腰围',w.waist,'cm']];
 return ['近 7 天饮食',`<div class="foodscope">
 <h3>${md(w.days[0])} 至 ${md(foodDate)} · 记全 ${w.full.length} 天</h3>
 <div class="foodcalendar">${w.all.map(a=>btn(`<span>${days[weekday(a.date)]}</span><b>${a.date.slice(-2)}</b><small>${a.full?'记全':a.n?'部分':'—'}</small>`,'foodDate',a.date,a.full?'isfull':'' )).join('')}</div>
 <h3>体重和腰围</h3>
 <table><thead><tr><th>平均值</th><th>前 7 天</th><th>近 7 天</th><th>变化</th></tr></thead><tbody>${rows.map(([name,r,u])=>`<tr><td>${name} ${u}</td><td>${foodNum(r.previous,2)}</td><td>${foodNum(r.current,2)}</td><td>${r.delta===null?'—':w.delta(r.delta)}</td></tr>`).join('')}</tbody></table>
 <p>${w.desc} 单周变化可能与水分、盐、碳水和胃肠内容物有关。</p>
 ${btn('记录体重与腰围','log',foodDate,'textbtn blue')}
 <div class="line"></div><h3>日均摄入</h3><p>只有已标记记全、且每项食物都有该数值的日期参与该项平均。参考值按所选日计算。某几天低于参考，不能据此诊断缺乏。</p>
 <table><thead><tr><th>营养素</th><th>日均</th><th>参考</th><th>天数</th></tr></thead><tbody>${nutKeys.map(k=>`<tr><td>${nutInfo[k][0]} ${nutInfo[k][1]}</td><td>${qty(w.means[k].v,k)}</td><td>${k==='sat'?'≤10% 能量':(k==='sodium'&&t.ref[k]?'＜':'')+qty(t.ref[k],k)}</td><td>${w.means[k].n}</td></tr>`).join('')}</tbody></table>
 ${btn('参考值怎么算','foodMethod','','textbtn blue')}</div>`,'',btn(I('file')+'复制一周饮食','foodCopy','7','primary full')]
}
function proteinIdea(gap){
 if(db.diet.avoid)return '下一餐从符合你饮食限制的食物里选一份蛋白质来源。';
 const amount=Math.max(30,Math.round(Math.min(gap,30)/foodMap.get('chicken').v.protein*10)*10);
 const chicken=combineFoods([{food:'chicken',amount,unit:'克'}]).total;
 return '例如熟去皮鸡胸肉 '+amount+' g，约含 '+qty(chicken.protein,'protein')+' g 蛋白质、'+qty(chicken.kcal,'kcal')+' kcal。'
}
const nextFoodSuggestions=(s,t,d)=>{
 const a=dayActivity(d),v=s.total,ref=t.ref,messages=[];
 if(db.diet.monitor)return ['当前按仅记录模式显示。医疗或饮食限制请以评估建议为准。'];
 if(!s.n)return ['从第一餐开始，记下时间、食物和份量。饮料、零食和烹调油也算。'];
 if(macroKeys.some(k=>s.missing(k)))messages.push('有食物缺少能量或三大营养素，当前只显示已知小计。可点餐次补标签，或复制给我估算。');
 if(!t.adult){messages.push('完善年龄和身体资料后再对照个人参考值。');return messages}
 const high=Object.keys(foodMax).filter(k=>v[k]>=foodMax[k]);
 if(high.length)messages.push(high.map(k=>nutInfo[k][0]).join('、')+'的已知摄入量达到或超过可耐受最高摄入量。请核对单位、份量及补剂，若经常偏高，请咨询医生或注册营养师。');
 if(v.sodium>=ref.sodium)messages.push('已记录的钠达到一般成人每日限量。下一餐少用酱汁、腌制品，不必用少喝水来补偿。');
 if(s.full&&s.ready('kcal')&&ref.kcal&&v.kcal>ref.kcal*1.05)messages.push('今天的估算高于维持参考，先看一周趋势，明天正常进餐。');
 if(s.ready('protein')&&ref.protein){
  const gap=ref.protein-v.protein;
  if(gap>=5)messages.push((s.full?'全天蛋白质低于参考约 ':'距离蛋白质参考还差约 ')+Math.round(gap)+' g。'+(s.full?'下次可给蛋白质最少的一餐加一份合适的高蛋白食物，今晚不必硬凑。':gap>=10&&(!ref.kcal||!s.ready('kcal')||v.kcal<.95*ref.kcal)?proteinIdea(gap):'下一餐正常搭配即可，无需额外加餐。'));
  else if(gap<=0)messages.push('蛋白质已达到起步参考，无需为凑数再加蛋白粉。')
 }
 if(db.diet.lactose&&s.ready('calcium')&&v.calcium<ref.calcium&&(s.full||s.meals.length>=2)&&!db.diet.avoid)messages.push('钙还低于参考。可把普通奶换成耐受的无乳糖奶或有强化钙标示的豆饮。普通豆浆的钙可能低得多。');
 if(s.ready('fiber')&&v.fiber<25&&(s.full||s.meals.length>=2))messages.push('膳食纤维还可以从蔬菜、全谷、水果或豆类补充，逐步增加。');
 if(s.full){
  const low=['calcium','iron','magnesium','zinc','vitC','vitB12','vitD'].filter(k=>s.ready(k)&&ref[k]&&v[k]<ref[k]);
  if(low.length)messages.push(low.slice(0,3).map(k=>nutInfo[k][0]).join('、')+'今天低于参考。先在近 7 天里看是否反复偏低，点开营养素查看食物来源。');
 }else if(['ball','lift'].includes(a.k)&&s.ready('carb')&&ref.carb&&v.carb<.7*ref.carb)messages.push('如果今天实际参加训练，下一餐保留主食，别为了控制体脂把碳水全部去掉。');
 if(!messages.length)messages.push(s.full?'已记全天。几天的平均摄入和实际体围趋势更有参考价值。':'继续按平常饭量记录，吃完当天最后一餐再做全天评价。');
 return messages
};
const foodHints={
 kcal:'用连续晨重、腰围和训练表现校准。体重暂时上升可能来自水分，单日超出不需要用断食补偿。',
 protein:'优先选择耐受的鱼、蛋、禽肉、豆制品或无乳糖奶，分给几餐。超过目标不等于中毒或一定增肌更多。',
 carb:'米饭、面食、薯类和水果可以补充运动所需的碳水。晚间训练后也可正常吃主食。',
 fat:'坚果和植物油含不饱和脂肪。外食常低估烹调用油，尽量记录吃进去的那一份。',
 fiber:'全谷、豆类、蔬菜和完整水果有助于增加膳食纤维。逐渐增加，配合正常饮水。',
 sat:'高脂肉、黄油和奶油等可能贡献较多。采用全天实际能量的 10% 折算，记录不全时不评价比例。',
 sodium:'钠和食盐不同。约 400 mg 钠相当于 1 g 盐。盐、酱油、汤汁与加工食品都要计算。大量出汗的补液需求需要另评估。',
 potassium:'豆类、薯类、深色蔬菜、水果是来源。这里使用适宜摄入量 AI，未达 AI 不足以判断摄入不足。肾功能异常或相关用药者请勿自行补钾。',
 calcium:'无乳糖奶、标有钙含量的强化豆饮、用钙盐凝固的豆腐等都是来源。不同制作工艺差异很大。',
 iron:'瘦红肉、贝类和豆类可以提供铁。植物来源可搭配富含维生素 C 的食物。不要凭这张表自行补铁。',
 magnesium:'全谷、豆类、坚果种子和绿叶菜可提供镁。',
 zinc:'贝类、瘦肉、奶制品和豆类含锌，长期大剂量补锌有风险。',
 vitC:'可选柑橘、猕猴桃、甜椒和西兰花。烹调和储存会影响实际含量。',
 vitD:'富脂鱼、蛋黄和有标示的强化食品可提供部分维生素 D。膳食记录无法判断血液维生素 D 水平。',
 vitB12:'主要见于动物性食品或有明确标示的强化食品。严格纯素者应与专业人士讨论可靠来源。'
};
function nutrientLine(k,s,t){
 const [label,cl]=nutStatus(k,s,t),v=s.total[k],goal=singleDayRef(s,t)[k];
 const upper=upperKeys.has(k),ratio=goal&&v?Math.min(100,100*v/goal):0;
 return btn(`<span class="metername">${nutInfo[k][0]}<small>${nutInfo[k][1]}</small></span><span class="meterline"><span><b>${qty(v,k)}${s.known[k]&&s.missing(k)?'*':''}</b>${goal?' / '+(upper?k==='sodium'?'＜':'≤':'')+qty(goal,k):''}</span><i><em style="width:${ratio}%"></em></i></span><span class="meterstate">${label}</span>${I('next',13)}`,'nutDetail',k,'nutmeter '+cl)
}
actions.nutDetail=k=>openPanel(()=>{
 const s=dayFood(foodDate),t=dietTargets(foodDate),goal=singleDayRef(s,t)[k],unit=nutInfo[k][1];
 const foods=s.meals.flatMap(m=>m.items.map(i=>({i,time:m.time,v:itemNumbers(i)[k]}))).sort((a,b)=>(b.v??-1)-(a.v??-1));
 const partial=foods.some(f=>f.v===null);
 return [nutInfo[k][0]+' · '+md(foodDate),`<div class="foodscope"><p class="foodlead">已记录 ${qty(s.total[k],k)} ${unit}${goal?'　'+(upperKeys.has(k)?'限量 ':'参考 ')+qty(goal,k)+' '+unit:''}</p>
 ${partial?note('小计只包含已知值。缺数据的食物未按零计算。'):''}
 ${t.adult&&foodMax[k]?note('成人可耐受最高摄入量为每天 '+qty(foodMax[k],k)+' '+unit+'，用于评估长期高摄入风险。单日达到该值不能据此判断中毒。'):''}
 <p>${foodHints[k]}</p>${db.diet.avoid?note('上方是通用来源说明。个人备注为“'+esc(db.diet.avoid)+'”，请自行排除不适合的食物。'):''}
 <h3>各餐贡献</h3>${foods.map(f=>`<div class="nsource"><span>${f.time}　${esc(itemTitle(f.i))}<small>${esc(itemCaption(f.i))}</small></span><b>${f.v===null?'缺数据':qty(f.v,k)+' '+unit}</b></div>`).join('')||'<p>尚未记录食物。</p>'}
 ${btn('参考值与依据','foodMethod','','textbtn blue')}${guideRows([k==='protein'?'dietProtein':macroKeys.includes(k)?'dietBalance':'dietMicro'])}</div>`]
});
function timingBlock(s,a){
 if(!s.meals.length)return '<p>记录餐次后可以对照训练前后吃了什么。</p>';
 const times=s.meals.map(m=>{const u=combineFoods(m.items);return `<div class="timedose"><b>${m.time}</b><span>${m.type}</span><span>${u.ready('protein')?qty(u.total.protein,'protein')+' g 蛋白质':'蛋白质待补'}</span></div>`}).join('');
 const before=a.start?s.meals.filter(m=>m.time<=a.start).at(-1):null,after=a.end?s.meals.find(m=>m.time>=a.end):null;
 const desc=a.k==='rest'?'休息日也保持正常蛋白质摄入。':a.start||a.end?
 (a.start?(before?'最近一餐在运动前 '+(minAt(a.start)-minAt(before.time))+' 分钟。':'没有登记运动前的一餐。'):'')+(a.end?(after?'运动后 '+(minAt(after.time)-minAt(a.end))+' 分钟登记了下一餐。':'尚未登记运动后的一餐。'):''):
 '补充实际运动起止时间后，可查看与餐次的间隔。';
 return times+'<p>'+desc+' 先看全天总量，不必卡某一分钟。</p>'
}
function mealRow(m){
 const s=combineFoods(m.items);
 return btn(`<span class="mealclock"><b>${m.time}</b><small>${m.type}</small></span><span class="grow"><b>${m.items.map(x=>esc(itemTitle(x))).join('、')}</b><small>${s.ready('protein')?'蛋白质 '+qty(s.total.protein,'protein')+' g':'蛋白质不全'}${s.estimate?' · 估份':''}${m.memo?' · '+esc(m.memo):''}</small></span><span class="mealkcal">${qty(s.total.kcal,'kcal')}${s.missing('kcal')?'*':''}<small>kcal</small></span>${I('next',15)}`,'mealDetail',m.id,'mealrow')
}
function dietScreen(){
 const d=foodDate,s=dayFood(d),t=dietTargets(d),v=s.total,r=t.ref,a=dayActivity(d);
 const energy=v.kcal,delta=r.kcal&&s.ready('kcal')?Math.round(r.kcal-energy):null;
 const status=!s.n?'尚未记餐':s.full?'已记全天':'记录中';
 const acc=energy&&r.kcal?Math.round(100*energy/r.kcal):null;
 const tips=nextFoodSuggestions(s,t,d);
 return `<div class="foodscope">
 <div class="row spread foodhead"><h1>饮食营养</h1><div class="row">${btn(I('trend')+'近 7 天','foodWeek','','secondary')}${ib('sliders','营养设置','foodSettings','','secondary iconbtn')}</div></div>
 <div class="row spread fooddateline"><div class="row">${ib('prev','前一天','foodShift','-1') }<label class="daypick">${d===now()?'今天 · ':''}${pretty(d)}<input type="date" id="foodDate" aria-label="选择饮食日期" value="${d}" min="2000-01-01" max="${now()}"></label>${d<now()?ib('next','后一天','foodShift','1'):''}</div>${d!==now()?btn('回今天','foodDate',now(),'textbtn blue'):btn(I('clock',15)+(a.planned?'计划 · ':'')+a.label,'foodActivity','','textbtn blue')}</div>
 <div class="foodgrid"><div>
 <section class="card foodsummary"><div class="row spread"><div class="grow">
 <div class="foodtag">能量摄入 <span>${status}</span></div><div class="energy"><strong>${energy===null?'—':qty(energy,'kcal')}${s.missing('kcal')?'*':''}</strong><span>${r.kcal?' / '+foodNum(r.kcal)+' ':''}kcal</span></div>
 ${r.kcal?`<p>${delta===null?'以维持体重为起点':delta>0?'距参考约 '+delta+' kcal':delta===0?'接近维持参考':'已超过参考约 '+(-delta)+' kcal'}</p>`:btn(db.diet.monitor?'仅记录 · 修改设置':'设置维持热量','foodSettings','','textbtn blue')}
 </div><div class="foodring" style="--arc:${Math.min(100,acc||0)}%"><div>${acc===null?I('diet',29):acc+'%'}</div></div></div>
 <div class="foodmacros">${macroKeys.slice(1).map(k=>nutrientLine(k,s,t)).join('')}</div>
 ${s.n&&nutKeys.some(k=>s.missing(k))?'<p class="foodfine">* 只加总已知部分。未提供的数据不能当作 0。</p>':''}
 <div class="mealactions">${btn(I('plus')+'记一餐','newMeal','','primary')}${btn(I('file')+'粘贴分析','pasteMeals','','secondary')}</div></section>
 <section class="card mealstack"><div class="row spread"><h2>当日餐次 <small>${s.meals.length}</small></h2>${btn('复制给我分析','foodCopy','1','textbtn blue',!s.n?'disabled':'')}</div>
 ${s.meals.map(mealRow).join('')||'<p class="mealempty">输入“两个鸡蛋，一碗米饭”，或在聊天里告诉我餐食，再把分析结果粘贴回来。</p>'}
 ${s.n?`<div class="row spread mealfoot"><small>${s.full?'已确认全天饮食，补记会重新打开':'别漏饮料、零食和油盐'}</small>${btn(s.full?'继续补记':'全天记完了','foodFinish','','softbtn')}</div>`:''}</section>
 <section class="card morefood"><div class="row spread"><h2>更多营养素</h2>${btn('参考依据','foodMethod','','textbtn blue')}</div>
 ${['fiber','sodium','sat'].map(k=>nutrientLine(k,s,t)).join('')}
 <details><summary>矿物质与维生素 · 9 项</summary>${nutKeys.slice(7).map(k=>nutrientLine(k,s,t)).join('')}</details>
 <p class="foodfine">点任一项查看各食物的贡献。参考值用于观察长期饮食，未记完时不评定不足。</p></section>
 </div><aside>
 <section class="card foodadvice"><div class="row spread"><h2>${s.full?'全天回顾':'下一餐怎么吃'}</h2>${I('target',21)}</div>
 ${tips.map(tip=>'<p>'+esc(tip)+'</p>').join('')}
 ${db.diet.lactose?btn(I('info',16)+(showIntolerance(s)?'这天可能有含乳糖食物，记下饭后感受':'乳糖不耐受 · 如何选奶和补钙'),'lactoseHelp','','textbtn blue lactoseLink'):''}
 ${db.diet.avoid?note('饮食备注：'+esc(db.diet.avoid)+'。不会自动筛过敏原。'):''}
 ${btn('查看目标与算法','foodMethod','','textbtn blue')}</section>
 <section class="card foodadvice"><div class="row spread"><h2>进餐与运动</h2>${btn('改时间','foodActivity','','textbtn blue')}</div><p>${a.planned?'计划 · ':''}${a.label}　${a.start}${a.end?' – '+a.end:''}</p>${timingBlock(s,a)}${btn('运动前后怎么吃','guide','dietTiming','textbtn blue')}</section>
 <section class="card foodadvice"><h2>饮食指南</h2>${guideRows(['dietBalance','dietProtein','dietMicro','dietEstimate'])}</section></aside></div></div>`
}
pages.diet=dietScreen;
actions.foodDate=d=>{if(validDate(d)&&d<=now()){foodDate=d;closePanels();layout();window.scrollTo(0,0)}};
actions.foodShift=n=>actions.foodDate(day(foodDate,+n));
document.addEventListener('change',ev=>{if(ev.target.id==='foodDate')actions.foodDate(ev.target.value)});
actions.foodWeek=()=>openPanel(foodWeekView);
actions.foodCopy=n=>openPanel(()=>[n==='1'?'复制当天饮食':'复制近 7 天饮食',`<p class="intro">只在你点击复制后写入剪贴板。粘贴到这个项目的聊天里，我可以结合训练和食物份量做进一步分析。</p><textarea class="recenttext" readonly>${esc(foodReviewText(foodDate,Number(n)))}</textarea>`,'',btn(I('file')+'复制饮食','copy','','primary full')]);
function saveFood(change,msg){
 const old=db,copy={...db,foodDays:{...db.foodDays},meals:[...db.meals]};
 change(copy);db=copy;if(!save()){db=old;const error=$('#dietError');if(error)error.textContent='本地空间不足，未保存，请先导出备份。';return}
 closePanels();layout();toast(msg)
}
actions.foodFinish=()=>{if(mealsOn(foodDate).length)saveFood(c=>c.foodDays[foodDate]={...dayMeta(foodDate),full:!dayMeta(foodDate).full},dayMeta(foodDate).full?'可以继续记录':'已更新全天回顾')};
actions.foodActivity=()=>openPanel(()=>{
 const d=dayMeta(foodDate),a=dayActivity(foodDate);
 return ['运动时间',`<form id="eatingActivity" class="foodscope"><p>${pretty(foodDate)}　·　仅用于餐次对照，不会修改训练课表，也不重复加算热量。</p>
 <label class="foodfield">实际活动<select name="activity"><option value="">按课表与训练记录</option>${Object.entries(activityNames).map(([k,label])=>`<option value="${k}" ${k===d.activity?'selected':''}>${label}</option>`).join('')}</select></label>
 <div class="fields"><label>开始时间<input type="time" name="start" value="${a.start}"></label><label>结束时间<input type="time" name="end" value="${a.end}"></label></div><p id="dietError"></p></form>`,'narrow',btn('保存时间','saveFoodActivity','','primary full')]
});
actions.saveFoodActivity=()=>{
 const f=$('#eatingActivity'),data=Object.fromEntries(new FormData(f));
 if(!f.reportValidity())return;
 if(data.start&&data.end&&data.start>=data.end){$('#dietError').textContent='请按同一天的起止时间填写。';return}
 if(data.activity==='rest')data.start=data.end='';
 saveFood(c=>c.foodDays[foodDate]={...dayMeta(foodDate),...data},'已更新餐次时间对照')
};
actions.foodSettings=()=>openPanel(()=>{
 const c=db.diet,t=dietTargets(foodDate);
 const numeric=(name,label,lo,hi,step,hint)=>`<label>${label}<input type="number" inputmode="decimal" min="${lo}" max="${hi}" step="${step}" name="${name}" value="${c[name]??''}" placeholder="${hint}"></label>`;
 return ['营养设置',`<div class="foodscope"><form id="dietSetup">
 <p>按体重基本稳定、持续抗阻训练设定起点。限 19–49 岁健康成人。资料仅保存在当前设备。</p>
 <div class="fields">
 <label>成人生理参数<select name="sex"><option value="">暂不填写</option><option value="M" ${c.sex==='M'?'selected':''}>男性</option><option value="F" ${c.sex==='F'?'selected':''}>女性</option></select></label>
 ${numeric('age','年龄（岁）',1,110,1,db.profile.age||'例如 25')}
 ${numeric('height','身高（cm）',125,230,1,db.profile.height||'选填')}
 ${numeric('weight','固定体重（kg）',30,250,.1,t.kg&&!c.weight?foodNum(t.kg):'自动取晨重')}
 </div>
 <p>固定体重留空会先取所选日及之前 6 天的已记晨重平均，没有记录时再用档案体重。</p>
 <label class="foodfield">日常总活动量（含运动）<select name="activity"><option value="">不确定 · 暂不设单一热量值</option>${energyActivity.map((name,i)=>`<option value="${i}" ${c.activity===String(i)?'selected':''}>${name} · PAL ${['1.00–1.53','1.53–1.68','1.68–1.85','1.85–2.50'][i]}</option>`).join('')}</select></label>
 <p>PAL 反映全天能量消耗相对基础代谢的水平，取决于整周工作、通勤和运动，不能只用步数或训练次数确定。</p>
 <label class="foodfield">非运动日常步数（仅作背景）<select name="steps">${[['','未填写'],['under5k','少于 5,000 步'],['5to8','5,000–8,000 步'],['8to12','8,000–12,000 步'],['over12','超过 12,000 步']].map(([k,n])=>'<option value="'+k+'" '+(c.steps===k?'selected':'')+'>'+n+'</option>').join('')}</select></label>
 <div id="eerPreview"  class="foodpreview"></div>
 <div class="manualEnergy">${numeric('kcal','已知的每日维持热量（kcal，可选）',1200,6000,1,'留空使用上方估算')}</div>
 <label class="foodfield">饮食限制与偏好<input name="avoid" value="${esc(c.avoid)}" maxlength="160" placeholder="用于提醒和复制近况，不自动识别过敏原"></label>
 ${choice('lactosePref','乳糖不耐受 · 提醒常见含乳食物和补钙选择',!!c.lactose)}
 ${choice('foodMonitor','仅记录摄入，不设目标。孕哺期、代谢或肾脏疾病、有医嘱限制时请先选此项。',c.monitor)}
 <p id="dietError"></p></form>
 ${btn('了解计算方法','foodMethod','','textbtn blue')}</div>`,'narrow',btn('保存设置','saveDietSettings','','primary full')]
});
function readDietForm(){
 const o=Object.fromEntries(new FormData($('#dietSetup')));
 for(const k of ['weight','age','height','kcal'])o[k]=o[k]?Number(o[k]):null;
 return checkDiet({...o,lactose:$('#lactosePref').checked,monitor:$('#foodMonitor').checked})
}
function previewDiet(){
 if(!$('#eerPreview'))return;
 const p=$('#eerPreview');
 try{
  const t=dietTargets(foodDate,readDietForm());
  p.textContent=!t.adult?'现在只记录摄入量。设定适用年龄且使用目标模式后，可查看参考。':t.ref.kcal?'每日维持参考约 '+foodNum(t.ref.kcal)+' kcal。已含通常的活动量。':t.energy.length?'低活动约 '+foodNum(t.energy[0])+' kcal，轻度活动约 '+foodNum(t.energy[1])+' kcal，活跃约 '+foodNum(t.energy[2])+' kcal。选择一档作为观察起点。':'提供生理参数、身高和体重后可估算热量。也可只填已知维持值。';
 }catch{p.textContent='请检查输入数值。'}
}
const showDietSettings=actions.foodSettings;
actions.foodSettings=()=>{showDietSettings();previewDiet()};
document.addEventListener('input',ev=>{if(ev.target.closest('#dietSetup'))previewDiet()});
actions.saveDietSettings=()=>{
 if(!$('#dietSetup').reportValidity())return;
 const conf=readDietForm();saveFood(c=>{c.diet=conf;c.dietChanged=true},'参考值已更新')
};
actions.foodMethod=()=>openPanel(()=>{
 const t=dietTargets(foodDate),r=t.ref;
 return ['营养参考如何计算',`<div class="foodscope"><article>
 <p class="lead">${t.adult&&t.kg?'按'+t.source+' '+foodNum(t.kg)+' kg 计算。':'请在营养设置中确认适用范围。'} 成分估算反映食物摄入，无法直接测出吸收量或体内储备。</p>
 <section><h3>先找维持量</h3><p>${r.kcal?(db.diet.kcal?'手动维持量':'方程估算')+'约 '+foodNum(r.kcal)+' kcal。':'未设置时只汇总能量。'}计算使用加拿大卫生部公布的 2023 DRI 成年人估计能量需要量方程，根据年龄、性别、身高、体重和整周活动量估算，四舍五入到 50 千卡。模型主要基于北美人群，个体差异可能很大。全天高低提示使用约 ±5% 的显示区间，不能当作能量平衡的测量值。</p></section>
 <section><h3>蛋白质和三大营养素</h3><p>健康力量训练者以每天每公斤体重约 1.6 g 蛋白质为起点。${r.protein?'当前约 '+r.protein+' g，若分 4 餐，每餐大约 '+Math.round(r.protein/4)+' g。':''}脂肪先按能量的 25% 计算，其余分配给碳水。蛋白质和碳水每克约 4 千卡，脂肪每克约 9 千卡。若缺体重，碳水暂按 55% 估算。实际全天占比用碳水 50–65%、脂肪 20–30% 作一般对照。超过蛋白质常用范围不等于中毒。</p></section>
 <section><h3>参考摄入量和限量不同</h3><p>采用中国卫生行业标准 WS/T 578（2017–2018）一般健康年轻成人参考摄入量，铁和锌按所选生理参数计算。钾采用 AI，不能据此判断缺乏。按 WHO 参考，膳食纤维每天至少 25 g，钠每天少于 2,000 mg，饱和脂肪不超过实际能量的 10%。没有专门收集每一种营养素，不能判定饮食完全充足。</p></section>
 <section><h3>数据的局限</h3><p>内置 ${FOODS.length} 种 USDA SR Legacy 样本，均按每 100 g 可食部。份量换算是近似值，美国产品的强化营养素、烹调做法和国内食品可能不同，优先使用手头包装。能量以原始食物数据为准，与三大营养素反推值可能略有差别。每餐明细可以核对数据来源。过敏及医嘱限制需自行核实。</p></section>
 </article><h3>原始参考</h3>${dietRefs.map(([title,url])=>'<div class="refitem">'+link(title,url)+'</div>').join('')}</div>`]
});


actions.lactoseHelp=()=>openPanel(()=>{
 const example=id=>combineFoods([{food:id,amount:250,unit:'毫升'}]).total;
 const drinks=[['soymilk','未强化豆浆'],['soymilkfort','强化钙无糖豆浆']];
 return ['乳糖与补钙选择',`<div class="foodscope"><p>能耐受的量因人而异。有些人随餐喝少量更舒服，也有人适合无乳糖奶，或改选明确强化钙的豆饮。低脂、脱脂不代表无乳糖。奶蛋白过敏与乳糖不耐受不同。</p>
 <h3>同样 250 毫升的示例</h3><table><thead><tr><th>饮品</th><th>蛋白质</th><th>钙</th><th>能量</th></tr></thead><tbody>${drinks.map(([id,name])=>{const v=example(id);return `<tr><td>${name}</td><td>${qty(v.protein,'protein')} g</td><td>${qty(v.calcium,'calcium')} mg</td><td>${qty(v.kcal,'kcal')} kcal</td></tr>`}).join('')}</tbody></table>
 <p>上表使用 USDA 两种样本，国内具体品牌请按包装核对。无乳糖奶可用“自填营养标签”按每 100 毫升录入。无钙数据时留空。</p>
 <p>在餐次里补记吃了多少和饭后感受，比较不同品牌、份量及是否随餐。提示只基于常见名称，不能排除所有含乳糖原料。反复腹痛、腹泻或体重意外下降建议就医评估。</p>
 ${link(dietRefs.at(-2)[0],dietRefs.at(-2)[1])}${guideRows(['dietMicro','dietEstimate'])}</div>`]
});

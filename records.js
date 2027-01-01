'use strict';
function selectedOpts(values,target){
 return values.map(k=>`<option ${k===target?'selected':''} value="${esc(k)}">${k||'未记录'}</option>`).join('')
}
const fld=(label,id,value='',min=0,max=10,step=1,hint='选填')=>`<label>${label}<input type="number" name="${id}" min="${min}" max="${max}" step="${step}" inputmode="decimal" value="${esc(value)}" placeholder="${hint}"></label>`;
const sel=(label,id,values,val)=>`<label>${label}<select name="${id}">${selectedOpts(['',...values],val)}</select></label>`;
const have=v=>v!==null&&v!==''&&v!==undefined;
const measures=(k,dates=Object.keys(db.daily).sort())=>dates.filter(d=>have(db.daily[d]?.[k])).map(d=>({d,v:Number(db.daily[d][k])}));
const mean=(k,dates)=>{let m=measures(k,dates);return m.length?(m.reduce((s,x)=>s+x.v,0)/m.length).toFixed(1):'—'};
const stats=(label,val,unit,desc='')=>`<div class="stat"><span>${label}</span><div><strong>${esc(val)}</strong><small>${unit}</small></div>${desc?'<small>'+desc+'</small>':''}</div>`;
const getDayType=d=>{let m=db.daily[d];if(m?.type)return m.type;
 return byDate(d).map(r=>({P:'上肢',L:'上肢',D:'下肢',A:'下肢',B:'下肢',U:'上肢',V:'上肢',X:'核心',S:'恢复',T:'恢复',H:'恢复'})[r.code]).filter(Boolean).join('、')||(ShoulderDay.summary(d)?'肩部与胸椎练习':'未记录')};
const setsFor=d=>byDate(d).reduce((sum,a)=>sum+completedSets(a,1),0)||db.daily[d]?.sets||'';
function recentText(){
 let lines=[pretty(now())+' · 近 7 天记录（仅含已填写项目）'];
 for(let i=6;i>=0;i--){
  const d=day(now(),-i),m=db.daily[d]||{},a=byDate(d);
  const shoulder=ShoulderDay.summary(d);
  if(!a.length&&!Object.keys(m).length&&!shoulder)continue;
  let parts=[getDayType(d),m.intensity&&m.intensity+'强度',setsFor(d)&&setsFor(d)+' 组',...['neck','hip','sit','sleep','wrist','legs','weight','waist'].map((k,i)=>have(m[k])?['肩颈紧','腰髋紧','最长坐','睡眠','手腕','下肢','体重','腰围'][i]+m[k]+['/10','/10',' 分钟',' 小时','','',' kg',' cm'][i]:''),m.memo].filter(Boolean);
  lines.push(d+' '+parts.join('，'));
  if(shoulder)lines.push(shoulder);
  for(const r of a) lines.push(r.name+' '+r.lines.filter(m=>m.part===1&&m.done.length).map(m=>ex[m.id].name+' '+m.done.length+' 组'+m.done.filter(x=>x.reps||x.kg).map(x=>' '+(x.kg?x.kg+'kg ':'')+(x.reps?x.reps+x.unit:'')+(x.rir?' RIR'+x.rir:'')).join('')).join('，')+' '+r.memo)
 }
 if(db.meals?.length)lines.push(foodReviewText(now(),7));
 lines.push('下次请结合运动强度、关节反应和恢复调整。');
 return lines.join('\n')
}
actions.recency=()=>openPanel(()=>['最近七天',`<p class="intro">只在你主动复制后，才会进入系统剪贴板。可以粘贴到项目对话里，结合最新状态修改计划。</p><textarea class="recenttext" readonly>${esc(recentText())}</textarea>`,'',btn(I('file')+'复制近况','copy','','primary full')]);
actions.copy=async(id,b)=>{
 const t=$('.recenttext');t.select();try{await navigator.clipboard.writeText(t.value);b.textContent='已复制'}catch{b.textContent=document.execCommand('copy')?'已复制':'已选中，请手动复制'}
};
actions.export=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify({schema:1,...db},null,2)],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download='Forma-训练记录-'+now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
};
actions.profile=()=>openPanel(()=>{
 const p=db.profile;
 return ['档案与设置',`<div class="profiletop"><span class="avatar">${I('person',26)}</span><div><h3>${esc(p.title||'通用训练版')}</h3><p>${esc(p.summary||'可直接浏览，或从本机文件导入私人计划。')}</p></div></div>
 <div class="row wrapline exportrow">${btn(I('file')+'导入档案或记录','import','','primary')}${btn(I('save',16)+'导出备份','export','','secondary')}</div>
 ${limited?`<div class="goalbar"><span>${esc(p.goals[0])}</span><span>${esc(p.goals[1])}</span></div>
 <article>
 ${p.measurements?`<section><h3>身高与体重来源</h3><p>${esc(p.measurements)}</p></section>`:''}
 ${p.posture?`<section data-posture-summary><h3>动态体态记录</h3><p>${esc(p.posture)}</p>${db.local.poseLab?btn('查看体态轨迹 '+I('arrow',15),'go','posture','textbtn blue'):''}</section>`:''}
 <section><h3>目前需要留意</h3><p>${esc(p.notes)}</p></section><section><h3>历史力量参考</h3><p>${esc(p.history)}</p></section></article>
 ${guideRows([guardGuide,'growth','principles'])}`:''}
 <div class="line"></div><h3>在 iPhone 上使用</h3>
 <p>用 Safari 打开网页版，点分享，选择“添加到主屏幕”，以网页 App 打开。先从主屏幕启动，再导入个人文件。Safari 与主屏幕的存储可能独立。</p>
 <p class="localstatus" data-offline>${esc(cacheMessage)}</p>
 <p>档案、饮食、训练、收藏与计划只存于当前浏览器，清理网站数据或更换设备前请先导出。导出的 JSON 包含隐私信息，建议存到“我的 iPhone”。外部参考链接需要联网。</p>
 <div class="row wrapline">${btn('复制近况','recency','','secondary')}${btn('参考资料','sources','','secondary')}</div>`]
});
let logDate=now();
function logView(){
 let m=db.daily[logDate]||{},has=byDate(logDate).length>0;
 return ['身体与训练记录',`<form id="logForm"><div class="row spread"><label for="logDate">记录日期</label><input type="date" id="logDate" value="${logDate}" max="${now()}" required></div><p class="subtle">每晚同一时间记录。0 为完全不紧，10 为能想象的最紧。留空的项目不参与统计。</p>
 <div class="fields">
 ${fld('肩颈紧感 0–10','neck',m.neck)}${fld('腰髋紧感 0–10','hip',m.hip)}
 ${sel('手腕状态','wrist',['无不适','负重时不适','活动不适','加重'],m.wrist)}${sel('下肢感受','legs',['轻松','一般','沉重'],m.legs)}
 ${fld('最长连续坐时（分钟）','sit',m.sit,0,1440)}${fld('昨晚睡眠（小时）','sleep',m.sleep,0,24,.1)}
 ${sel('主要活动','type',['休息','上肢','下肢','核心','全身','篮球','恢复','其他'],m.type||getDayType(logDate))}
 ${sel('运动强度','intensity',['低','中等','高'],m.intensity)}
 ${has?'<div><small>跟练已记录</small><p>'+Number(setsFor(logDate))+' 组</p></div>':fld('手动记录正式组数','sets',m.sets,0,150)}
 ${sel('坐约 45 分钟走 2 分钟','breaks',['基本做到','部分做到','没有'],m.breaks)}
 ${fld('晨起体重（kg）','weight',m.weight,20,300,.1)}${fld('腰围（cm）','waist',m.waist,30,240,.1)}
 </div><label class="memo">补充感受<textarea name="memo" maxlength="300" placeholder="例如抬臂是否顺畅、哪组后紧、球场负荷、次晨反应">${esc(m.memo)}</textarea></label></form>`,'narrow',btn('保存记录','saveLog','','primary full')]
}
actions.log=d=>{logDate=d&&d<=now()?d:now();openPanel(logView)};
document.addEventListener('change',e=>{if(e.target.id==='logDate'&&e.target.value&&e.target.validity.valid){logDate=e.target.value;drawPanel()}});
actions.saveLog=()=>{
 const form=$('#logForm');if(!form.reportValidity())return;
 let rec=Object.fromEntries([...new FormData(form)].filter(([,v])=>v.trim()!==''));
 db.daily[logDate]=rec;save();closePanels();layout();
 if(rec.wrist==='加重')actions.guide(guardGuide);else toast('身体记录已更新')
};
function compareBlock(){
 if(!db.observe)return `<p>前 7 天照常，后 7 天只改变一项习惯，每坐约 45 分钟走 2 分钟。尽量保持训练量相近。先记录，再看哪些日子更紧。</p>${btn('从今天开始记录 '+I('arrow',15),'observe','','primary')}`;
 const dates=Array.from({length:14},(_,i)=>day(db.observe,i)), end=dates[13];
 const first=dates.slice(0,7),last=dates.slice(7);
 const j=dates.indexOf(now());
 const n=dates.filter(d=>have(db.daily[d]?.neck)||have(db.daily[d]?.hip)).length;
 const phase=j===-1?'本轮结束':(j<7?'照常生活':'坐约 45 分钟后走动 2 分钟')+' · 第 '+(j+1)+' 天';
 return `<p>${md(dates[0])} 至 ${md(end)}　·　${phase}</p><div class="dots">${dates.map((d,i)=>btn(i+1,'log',d,(have(db.daily[d]?.neck)||have(db.daily[d]?.hip)?'filled ':'')+(d===now()?'cur':''),d>now()?'disabled':`aria-label="记录 ${md(d)}"`)).join('')}</div>
 <table><thead><tr><th>日均值</th><th>第 1–7 天</th><th>第 8–14 天</th></tr></thead>
 <tbody>${[['neck','肩颈紧感'],['hip','腰髋紧感'],['sit','连续坐时（分钟）'],['sleep','睡眠（小时）']].map(([k,l])=>`<tr><td>${l}</td><td>${mean(k,first)}</td><td>${mean(k,last)}</td></tr>`).join('')}</tbody></table>
 <p class="subtle">已记录紧感 ${n} 天。空值不计入均值。结合训练量和次日反应看趋势，只作为线索。</p>
 <details><summary>对比同类训练日</summary><table><thead><tr><th>活动</th><th>前 7 天</th><th>后 7 天</th></tr></thead><tbody>${['上肢','下肢','篮球','休息'].map(t=>`<tr><td>${t}</td>${[first,last].map(w=>{const same=w.filter(d=>getDayType(d)===t);return `<td>${mean('neck',same)} / ${mean('hip',same)}</td>`}).join('')}</tr>`).join('')}</tbody></table><small>肩颈 / 腰髋紧感均值。与当天运动的关系不代表因果。</small></details>
 <div class="row">${btn('记录今天','log',now(),'primary')}${now()>end?btn('开启新一轮','observe','','secondary'):''}</div>`;
}
actions.observe=()=>{db.observe=now();save();layout();actions.log(now())};
function postureCard(code,sub,txt,id){
 const p=sessions[code];
 return `<section class="card posturecard"><div class="row spread"><h2>${p.name}</h2><span class="badge">${duration(p)} 分钟</span></div><p>${txt}</p>
 <div class="shortlist">${p.items.map((m,i)=>exerciseRow(m,i)).join('')}</div>
 <div class="row spread">${btn(sub+' '+I('next',14),'guide',id,'textbtn blue')}${btn(I('play',15)+'开始练习','start',code,'primary')}</div></section>`
}
pages.posture=()=>sectionTitle('体态与活动度','关注抬臂、下蹲和久坐后的舒适度，按当天状态调整。',btn(I('plus')+'记感受','log',now(),'secondary'))+
 PoseLab.card()+
 ShoulderDay.card(now())+
 `<div class="posturegrid">${postureCard('T','还能练推吗？','肩头靠前不等于关节异常。先轻松抬臂，结束后在相同姿势再试一次。','shoulder')}${postureCard('H','骨盆前倾怎么练？','留意起身时的腰髋感受。练习让腿在动、躯干保持稳定，无需一直刻意收腹。','pelvis')}</div>
 ${banner('只要正式训练已包括相同动作，就不必再加一轮。起卧时注意安全。')}
 <div class="dashboard"><section class="card padded infocard"><h2>14 天紧感观察</h2>${compareBlock()}</section><aside class="card padded"><h3>为什么拉伸了还会紧？</h3><p>摸着硬、自己觉得紧、关节活动受限是不同的情况。仅凭按摩手感无法确认筋膜粘连。</p>${btn('紧张原因与安全放松','go','muscles/relief','softbtn layerlink')}${guideRows(['tension','fasciaCare','back',guardGuide])}</aside></div>`;
let metric='weight';
const metrics={weight:['体重','kg'],waist:['腰围','cm'],neck:['肩颈','分'],hip:['腰髋','分']};
function chart(){
 const data=measures(metric).slice(-14);
 let html='';
 if(data.length<2)html='<p class="empty">至少需要两天的'+metrics[metric][0]+'记录才能画出趋势。<br>起始体重范围不会当作实际测量值。</p>';
 else{
  const lo=Math.min(...data.map(d=>d.v))-.5,hi=Math.max(...data.map(d=>d.v))+.5;
  const points=data.map(({d,v},i)=>[32+476*i/(data.length-1),160-127*(v-lo)/(hi-lo)]);
  html=`<svg class="chart" viewBox="0 0 540 203" role="img" aria-label="${data.map(x=>md(x.d)+' '+x.v).join('，')}">${[36,79,122,165].map(y=>`<path d="M20 ${y}h500" stroke="#e9edf5" stroke-dasharray="5 5"/>`).join('')}<polyline points="${points.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#285bfa" stroke-width="2.7"/>${points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="#285bfa"/><text x="${x}" y="${y-12}" text-anchor="middle" font-size="12">${data[i].v}</text>`).join('')}</svg><div class="row spread"><small>${md(data[0].d)}</small><small>按记录顺序 · ${metrics[metric][1]}</small><small>${md(data.at(-1).d)}</small></div>`
 }
 return `<div class="row spread wrapline"><h3>身体趋势</h3><div class="segments">${Object.entries(metrics).map(([id,[label]])=>btn(label,'metric',id,metric===id?'selected':'')).join('')}</div></div>${html}`
}
actions.metric=id=>{metric=id;$('#chart').innerHTML=chart()};
function dayHistory(){
 let dates=[...new Set([...Object.keys(db.daily).filter(d=>Object.keys(db.daily[d]).length),...db.training.map(r=>r.date),...ShoulderDay.dates()])].sort().reverse();
 return dates.map(d=>{
 const m=db.daily[d]||{},logs=byDate(d),sets=setsFor(d);
 const info=[getDayType(d)==='未记录'?'':getDayType(d),m.intensity&&m.intensity+'强度',sets&&sets+' 组',have(m.neck)&&'肩颈 '+m.neck,have(m.hip)&&'腰髋 '+m.hip,have(m.weight)&&m.weight+' kg',have(m.waist)&&'腰围 '+m.waist+' cm'].filter(Boolean).join(' · ');
 return `<div class="history"><div class="row spread"><b>${pretty(d)}</b>${ib('edit','编辑当天记录','log',d)}</div>
 <small>${esc(info)}</small><p>${esc(m.memo)}</p>
 ${ShoulderDay.history(d)}
 ${logs.map(a=>`<details><summary>${a.name} · ${completedSets(a,1)} 组${a.partial?' · 部分完成':''}</summary>${a.lines.map(l=>`<p><b>${phaseLabels[l.part]} · ${ex[l.id].name}</b>　${l.done.length} / ${l.sets} 组</p><small>${l.done.map((z,i)=>{const val=[z.kg&&z.kg+' kg',z.reps&&z.reps+z.unit,z.rir&&'RIR '+z.rir].filter(Boolean);return val.length?'第 '+(i+1)+' 组　'+val.join(' · '):''}).filter(Boolean).join('<br>')}</small>`).join('')}<p>${esc(a.memo)}</p></details>`).join('')}</div>`
 }).join('')||'<p class="empty">保存一次训练或身体感受后，会出现在这里。</p>'
}
pages.records=()=>{
 const thisweek=week(now()),logs=db.training.filter(r=>thisweek.includes(r.date)&&completedSets(r,1));
 return sectionTitle('进度记录','按实际完成情况记录，未填写的数据不做估算。','<div class="row">'+btn('复制近况','recency','','secondary')+btn(I('plus')+'新增记录','log',now(),'primary')+'</div>')+
 `<div class="card statgrid">${stats('本周跟练',logs.length,'次')}${stats('本周正式组',logs.reduce((t,r)=>t+completedSets(r,1),0),'组')}${stats('本周平均体重',mean('weight',thisweek),'kg')}${stats('最近腰围',measures('waist').at(-1)?.v||'—','cm')}</div>
 <div class="dashboard"><div><section class="card padded" id="chart">${chart()}</section><section class="card padded vertical"><div class="row spread"><h3>活动与身体记录</h3>${btn('导出 JSON '+I('save',15),'export','','textbtn blue')}</div>${dayHistory()}</section></div>
 <aside><section class="card padded infocard"><h3>${I('target')} 增肌减脂</h3><p>${esc(db.profile.nutrition||'看几周内腰围、晨重和训练表现的趋势，用来调整日常饮食和训练量。')}</p>${btn('查看饮食记录 '+I('arrow',15),'go','diet','textbtn blue')}</section>
 <section class="card padded infocard"><h3>${I('heart')} 14 天紧感观察</h3>${compareBlock()}</section></aside></div>`
};

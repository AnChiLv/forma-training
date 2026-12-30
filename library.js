'use strict';
Object.assign(SOURCES,{splitReview:TRAIN_SOURCES[1],interval:TRAIN_SOURCES[2],contraction:TRAIN_SOURCES[3],upper:TRAIN_SOURCES[4],lower:TRAIN_SOURCES[5],wallStudy:TRAIN_SOURCES[6],angleStudy:TRAIN_SOURCES[7]});
GUIDES.push({
 id:'principles',title:'三分化怎样滚动？',summary:'胸部配核心，背部配肩后束，腿部单独练。先试 5 天一轮，恢复充足时可选 4 天。每轮只有一次正式腿训。',
 sections:[
 {heading:'为什么用三分化',text:'周训练量相近时，分化和全身训练的增肌及力量结果接近。三分化方便把推和拉分开，并给下肢安排独立的恢复窗口。它是时间安排的一种选择。',refs:['splitReview','acsm']},
 {heading:'先把球局放进日历',text:'5 天版按胸腹、背肩、恢复、腿、恢复滚动，4 天版去掉中间的恢复日并减少部分组数。每 5 天练 3 次，长期平均每周约 4.2 练，4 天版约 5.25 练，额外休息或球局会降低实际频率。',refs:['splitReview','ballFatigue']},
 {heading:'为什么一周有时会看到两次腿',text:'一周有 7 天，可能覆盖两轮的腿日。如果还在打球，可启用至少间隔 7 天。对抗前后避开腿训是起步安排。跑跳与急停也会消耗恢复能力，但无法按比例折算成力量组。',refs:['ballFatigue','dailyFeedback']},
 {heading:'第一轮找起点',text:'同一动作先从次数下限开始。结束时还能规范做 2–3 次，就叫保留 2–3 次余力。活动度和恢复练习不必接近力竭。',refs:['acsm','nearFailure']},
 {heading:'第二轮起看表现',text:'全组稳定且有余力，就先加一次。连续两课达到次数上限、次日恢复良好时，才考虑加最小一档，回到次数下限。出现关节痛要先停，已有医疗限制照常遵守。',refs:['repProgress','lifting']},
 {heading:'每几周复盘',text:'看同动作工作组的次数、重量和余力，再看体围和球后疲劳。每轮一次腿训会降低腿部专项训练频率。腿部持续沉重就减量，感到轻松也不用急着加第二个腿日。',refs:['acsm','interval','volumeTrend']}
 ]},{
 id:'volumePlan',title:'每周要练满 10 组吗？',summary:'按部位看长期平均，按表现决定是否加组。热身和轻松的动作练习单独算。',
 sections:[
 {heading:'五天一轮怎样换算',text:'每轮组数乘以 7，再除以周期天数。胸部 6 组折合每周 8.4 组，背部 7 组约 9.8 组。每周 10 组左右是健康成人增肌的参考值。更少也能进步，加组的额外收益会逐渐变小。遇到篮球或延长休息，按实际完成的组数复盘。',refs:['acsm','volumeTrend']},
 {heading:'小哑铃也可以练后束',text:'反向飞鸟做完 15 次，胸部贴凳、不耸肩，还能做 2–3 次，算一组有挑战的训练。若还能轻松做很多次，先把次数逐步加到 20，再考虑最小幅度加重。先用面拉和反向飞鸟合计 5 组，划船也会用到后束，不用再凑满 10 组。',refs:['loadStudy','effortDose','rearDeltEMG']},
 {heading:'同一部位如何计组',text:'两侧分别做 2 组单臂划船，左右各获得 2 组刺激，背部记 2 组。腿日的 10 组分成深蹲 3、硬拉 2、腿弯举 3 和提踵 2，涉及的肌群不同。单腿平衡单列。',refs:['volumeTrend']},
 {heading:'第一次如何选重',text:'已获准负重且动作熟练时，先逐级热身。卧推、深蹲、硬拉从试重范围低端或更轻开始，各组至少留 3 次余力。下拉和两种划船各自找能规范做约 12–13 次的重量，实际做 10 次。机器之间不要直接换算。',refs:['maxReps','reserveLoad']},
 {heading:'引体向上怎样安排',text:'如果自重最多做 4–6 次，先用下拉。日后能安全抓握，想专门练引体时，可以把下拉的前两组换成辅助引体，每组 6–8 次，选能留 2–3 次余力的辅助量。无需追加力竭组。',refs:['reserveLoad','nearFailure']},
 {heading:'连续观察两到三轮',text:'同机、同动作顺序、相近休息及余力下比较第一组。如果持续进步，维持组数即可。恢复良好而胸部仍想加强，可给推胸加 1 组。若表现连续走低，先减组或多休一天，检查睡眠和球后疲劳。出现关节痛就停。',refs:['repProgress','acuteFailure','recoveryFeel']}
 ]},{
 id:'motion',title:'向心、离心和等长怎么分？',summary:'看目标肌肉在用力时是缩短、变长，还是大致维持长度。三个阶段都可能产生张力。',
 sections:[
 {heading:'向心 · 发力时缩短',text:'从分腿蹲的低点起身，前腿伸膝，股四头肌主动缩短。动作图里前半段显示这个阶段。下拉的向心方向却是向下，所以不能只用“上、下”判断。',refs:['contraction','lower','upper']},
 {heading:'离心 · 发力时拉长',text:'慢慢蹲下时膝关节弯曲，股四头肌一边拉长一边制动。让下放平稳，不要突然卸力。节奏以能控制为准，动画播放速度只用于看动作。',refs:['contraction','lower']},
 {heading:'等长 · 发力时长度变化很小',text:'死虫式里手脚在动，躯干努力抵抗腰部拱起，腹肌主要做稳定工作。并非每个练习都能简单分成向心和离心。',refs:['contraction','deadBug']},
 {heading:'怎样读懂肌群图',text:'深蓝表示主要训练、控制或被牵拉的区域，浅蓝表示参与协同或稳定的区域。颜色不代表个人激活百分比、效果或酸痛程度。图谱合并左右侧，只标常用区域，部分深层结构为投影。',refs:['upper','lower','wallStudy']}
 ]});
const guide=id=>byId(GUIDES,id);
const refItem=s=>`<div class="refitem">${link(s.title,s.url)}<small>${s.note}</small></div>`;
const guideRows=ids=>`<div class="linklist">${ids.filter(guide).map(id=>btn('<span>'+guide(id).title+'</span>'+I('next',16),'guide',id,'linkrow')).join('')}</div>`;
actions.guide=id=>openPanel(()=>{
 const g=guide(id)||guide('safety');
 const refs=[...new Set(g.sections.flatMap(s=>s.refs))];
 return [g.title,`<article><p class="lead">${g.summary}</p>
 ${g.sections.map(s=>`<section><h3>${s.heading}</h3><p>${s.text} ${s.refs.map(r=>`<a title="${esc(SOURCES[r].title)}" href="${SOURCES[r].url}" target="_blank" rel="noopener noreferrer" aria-label="${esc(SOURCES[r].title)}">[${refs.indexOf(r)+1}]</a>`).join(' ')}</p></section>`).join('')}
 ${id==='back'?btn('看山羊挺身动作示意 '+I('arrow',15),'exercise','roman','secondary'):''}
 ${id==='motion'?btn('对照分腿蹲动图 '+I('arrow',15),'exercise','split','secondary'):''}
 <div class="line"></div><h3>资料与适用范围</h3><p class="subtle">个性化的日期、动作组合和组次是起步建议。原文支持的具体内容列在下方。</p>
 ${refs.map((r,i)=>refItem({...SOURCES[r],title:(i+1)+'. '+SOURCES[r].title})).join('')}</article>`]
});
actions.sources=()=>openPanel(()=>['参考资料',`<p class="intro">按主题查阅每段的对应文献。以下为资料索引，点开链接将访问原网站。全身图为 AI 辅助插画配手工分区，动作为程序绘制的运动示意。分层图来自下列教材。</p>
<details class="credits"><summary>解剖图授权与原图</summary>${PLATES.map(credit).join('')}${supplementaryAtlasCredits()}</details>${btn('肌肉与筋膜 · 逐条查看解剖依据','go','muscles','softbtn')}${Object.values(SOURCES).map(refItem).join('')}<div class="line"></div><h3>动作参考</h3>${EXERCISES.map(e=>e.source?`<div class="refitem">${link(e.name+' · '+e.sourceLabel,e.source)}</div>`:'').join('')}`]);
pages.learn=()=>sectionTitle('训练知识库','把训练原理和你的实际问题放在一起。',btn(I('book')+'全部来源','sources','','secondary'))+
 labs()+'<div class="guidegrid">'+['wrist','principles','volumePlan','dietBalance','dietProtein','dietTiming','dietMicro','dietEstimate','dayChoice','heatTheory','hypertrophy','dose','motion','stretching','fasciaCare','shoulder','pelvis','back','growth','tension','warmup','safety'].filter(guide).map((id,i)=>{
 const g=guide(id)||guide('safety');
 return btn(`<div class="row spread"><span class="tileicon">${I(['shield','heart','body','target','calendar','layers','trend','timer','info','body'][i%10],21)}</span>${I('arrow',19)}</div><h3>${g.title}</h3><p>${g.summary}</p><small>${g.sections.length} 个小节 · ${new Set(g.sections.flatMap(s=>s.refs)).size} 条来源</small>`,'guide',id,'card guidecard')
 }).join('')+'</div>';
const muscleChip=(id,cl='')=>btn(MUSCLES[id][0],'muscle',id,'chip '+cl);
const chips=(ids,cl='')=>`<div class="chips">${ids.map(id=>muscleChip(id,cl)).join('')}</div>`;
const minsFor=id=>EXERCISES.filter(e=>e.main.includes(id)||e.assist.includes(id));
const loadTag=e=>limited&&e.id==='roman'?'<span class="tag">仅供查阅</span>':e.wrist==='loaded'?'<span class="tag warn">暂缓</span>':e.wrist==='conditional'?'<span class="tag">确认器械</span>':'';
const refRow=(e,id)=>btn(thumbnail(e.id)+'<span class="grow"><strong>'+e.name+'</strong><small>'+(id?e.main.includes(id)?'主要涉及':'协同或稳定':e.equipment)+'</small></span>'+loadTag(e)+I('next',16),'exercise',e.id,'exrow');
actions.muscle=id=>openPanel(()=>{
 const [name,en,area,desc]=MUSCLES[id];
 const items=minsFor(id).sort((a,b)=>Number(b.main.includes(id))-Number(a.main.includes(id)));
 return [name,`<div class="muscleintro">${anatomy([id],[],{small:true})}<div><small>${en}</small><h3>${area} · ${name}</h3><p>${desc}</p></div></div>
 ${btn('动作发力与局部放大','blOpen',items[0]?.id||'row','softbtn full layerlink')}
 ${id==='forearms'?'':btn(I('layers')+'看肌肉形态与连接','atlasDirectory',id,'softbtn full layerlink')}
 ${btn('查看浅层与深层','deep',id,'secondary full layerlink')}<h3>相关动作 <small>${items.length}</small></h3>${items.map(e=>refRow(e,id)).join('')}
 ${note('肌群区域为体表示意，部分深层结构只显示大致投影。')}<br>${btn('如何读懂发力阶段 '+I('arrow',15),'guide','motion','textbtn blue')}`]
});
const areaNames=['上肢','肩背','核心','下肢'];
function directory(){return areaNames.map(a=>`<div class="muscle-dir"><h4>${a}</h4>${chips(Object.keys(MUSCLES).filter(k=>MUSCLES[k][2]===a))}</div>`).join('')}
actions.expand=from=>openPanel(()=>{
 const [main,assist]=from==='plan'?groups(phaseItems()):from==='all'?[[],[]]:[ex[from].main,ex[from].assist];
 return ['肌群图谱',`${btn(I('layers',18)+' 局部放大 · 看动作发力','blOpen',from,'softbtn full blLaunch')}<div class="atlaswide"><div>${anatomy(main,assist)}${main.length?legend():''}</div><div>
 ${main.length?`<h4>主要涉及</h4>${chips(main,'strong')}${assist.length?'<h4>协同或稳定</h4>'+chips(assist,'light'):''}`:directory()}
 <p class="subtle">点正面或背面的肌肉看名称，再点「详情」深入了解。左右合并显示，深层肌肉为体表近似投影。</p>${btn('了解发力原理','guide','motion','textbtn blue')}</div></div>`,'wide']
});
let libFilter='全部',libSearch='',freeOnly=false,libRegion='';
function libResults(){
 const term=libSearch.trim().toLowerCase();
 const list=EXERCISES.filter(e=>{
 const ids=e.main.concat(e.assist);
 return (libFilter==='全部'||libFilter===e.kind||libFilter==='器械'&&gymIds.has(e.id)||libFilter==='居家'&&!gymIds.has(e.id)||(libFilter==='收藏'&&db.saved.includes(e.id)))&&(!freeOnly||e.wrist==='free')&&(!libRegion||ids.includes(libRegion))&&[e.name,e.en,e.equipment,...ids.map(i=>MUSCLES[i][0]),...ids.map(i=>MUSCLES[i][1])].join(' ').toLowerCase().includes(term)
 }).sort((a,b)=>Number(a.wrist==='loaded')-Number(b.wrist==='loaded'));
 return `<div class="resultcount">共 ${list.length} 个动作</div>${list.map(e=>refRow(e)).join('')||'<p class="empty">没有匹配的动作。试试更换关键词或筛选条件。</p>'}`
}
pages.library=()=>sectionTitle('动作图谱',EXERCISES.length+' 个动作 · '+Object.keys(MUSCLES).length+' 个肌群区域','<div class="row wrapline">'+btn(I('layers')+'肌肉与筋膜','go','muscles','softbtn')+btn('3D 解剖','go','muscles/explore','secondary')+btn('原图索引','deep','','secondary')+'</div>')+
`<div class="dashboard library"><section class="card padded"><div class="searchbar">${I('search',19)}<input type="search" id="libSearch" placeholder="搜索动作、器械或肌肉" aria-label="搜索动作" value="${esc(libSearch)}"></div>
<div class="chips filters">${['全部','器械','居家','力量','核心','活动度','热身','收藏'].map(k=>btn(k,'filter',k,'chip '+(libFilter===k?'strong':''))).join('')}</div>
<div class="row spread wrapline"><select id="libRegion" aria-label="按肌群筛选"><option value="">所有肌群</option>${Object.entries(MUSCLES).map(([k,v])=>`<option value="${k}" ${libRegion===k?'selected':''}>${v[0]}</option>`).join('')}</select> ${limited?'<label class="checkline"><input type="checkbox" id="freeOnly" '+(freeOnly?'checked':'')+'>仅看免握免撑</label>':btn('全身图','expand','all','textbtn blue')}</div>
<div id="results">${libResults()}</div></section>
<aside class="card padded atlasaside">${btn(I("layers",18)+"局部放大 · 看动作发力","blOpen","all","softbtn full blLaunch")}<div class="row spread"><h2>按肌群查找</h2>${ib('expand','放大肌群图','expand','all')}</div>${anatomy(libRegion?[libRegion]:[],libRegion?[]:Object.keys(MUSCLES))}
<p class="subtle">点图看名称，点「详情」或下方肌群查看功能与动作。</p>${directory()}</aside></div>`;
actions.filter=k=>{libFilter=k;layout()};
document.addEventListener('input',e=>{
 if(e.target.id==='libSearch'){libSearch=e.target.value;$('#results').innerHTML=libResults()}
 if(e.target.id==='libRegion'){libRegion=e.target.value;layout()}
 if(e.target.id==='freeOnly'){freeOnly=e.target.checked;$('#results').innerHTML=libResults()}
 if(e.target.id==='timeline'){anim.t=e.target.value/1000;anim.playing=false;updateMotion()}
});
const anim={t:0,playing:false,rate:1,last:0};
function phaseNames(e){
 if(e.id==='bike')return ['近侧腿蹬出','远侧腿蹬出'];
 if(e.id==='walk')return ['一侧踏步','换侧踏步'];
 if(e.id==='balance')return ['抬腿与保持','控制回落'];
 if(e.kind==='力量'&&e.id!=='prone')return ['向心发力','离心控制'];
 return ['主动阶段','控制回程']
}
const drawing=e=>`<div class="demo"><div class="stage" data-demo="${e.id}">${motionSVG(e.id,0)}</div>
 <span class="phasebadge">${phaseNames(e)[0]}</span>${['prone','rotate'].includes(e.id)?'<span class="aerial">俯视示意</span>':''}
 <div class="playerbar">${ib('pause','播放或暂停','pauseMotion')}<input type="range" min="0" max="1000" value="0" step="1" id="timeline" aria-label="动作进度">${btn('1×','speed','','speed','title="切换慢放"')}</div></div>`;
function updateMotion(){
 const stage=$('[data-demo]',panel);if(!stage)return;
 const e=ex[stage.dataset.demo],dir=anim.t<.5?0:1;
 stage.innerHTML=motionSVG(e.id,anim.t);
 $('.phasebadge',panel).textContent=phaseNames(e)[dir];
 $('#timeline').value=Math.round(anim.t*1000);
 const b=$('[data-do="pauseMotion"]',panel);
 if(b.dataset.playing!==String(anim.playing)){b.innerHTML=I(anim.playing?'pause':'play',16);b.dataset.playing=String(anim.playing)}
 $('.speed',panel).textContent=anim.rate+'×';
 $$('[data-phase]',panel).forEach(el=>el.classList.toggle('live',+el.dataset.phase===dir))
}
function loop(ms){
 if(panel.open&&anim.playing&&ms-anim.last>=40){
  const el=$('[data-demo]',panel);
  if(el){anim.t=(anim.t+Math.min(ms-anim.last,100)*anim.rate/(['walk','bike'].includes(el.dataset.demo)?2100:5200))%1;updateMotion()}
  anim.last=ms;
 }
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop);
actions.pauseMotion=()=>{anim.playing=!anim.playing;updateMotion()};
actions.speed=()=>{anim.rate=anim.rate===1?.5:1;updateMotion()};
actions.jump=i=>{anim.playing=false;anim.t=i==='0'?.24:.76;updateMotion()};
actions.star=(id,b)=>{
 const has=db.saved.includes(id);
 db.saved=has?db.saved.filter(k=>k!==id):[...db.saved,id];save();b.classList.toggle('saved',!has);
 b.title=has?'收藏动作':'取消收藏';b.setAttribute('aria-label',b.title);
 if(page==='library')$('#results').innerHTML=libResults()
};
function wristBanner(e){return !limited?'':banner((e.wrist==='loaded'?'<b>当前暂缓。</b> ':'')+e.wristNote,'wrist','shield',e.wrist==='free'?'':'warn')}
function technique(e){
 const n=phaseNames(e);
 return `<div class="tech"><h3>动作要领</h3><p><b>准备</b>${e.setup}</p>
 ${[e.effort,e.returning].map((txt,i)=>btn(`<strong>${i+1} · ${n[i]}</strong><span>${txt}</span>`,'jump',i,'cue',`data-phase="${i}"`)).join('')}
 <p><b>呼吸</b>${e.breath}</p><p><b>避免</b>${e.avoid}</p><p><b>调整</b>${e.adjust}</p></div>`
}
actions.exercise=id=>{
 const e=ex[id];anim.t=0;anim.playing=!matchMedia('(prefers-reduced-motion: reduce)').matches;anim.rate=1;
 openPanel(()=>{const fav=db.saved.includes(id);return [e.name,`
 <div class="row wrapline"><span class="badge">${e.kind}</span><span class="subtle">${e.equipment}</span><span class="subtle">${e.en}</span></div>
 ${wristBanner(e)}
 <div class="exercisegrid"><div>${drawing(e)}${technique(e)}</div>
 <div class="targets"><div class="row spread"><h3>肌群分布</h3>${ib('expand','放大肌群图','expand',id)}</div>${anatomy(e.main,e.assist)}${btn(I("layers",18)+"局部放大 · 看动作发力","blOpen",id,"softbtn full blLaunch")}<h4>主要涉及</h4>${chips(e.main,'strong')}${e.assist.length?'<h4>协同或稳定</h4>'+chips(e.assist,'light'):''}
 <p>${e.muscleNote}</p><div class="row wrapline">${btn('分层解剖','deep',e.main[0],'secondary')}${btn('怎样热身','warmLab',e.id,'secondary')}</div>${btn('向心、离心与等长 '+I('arrow',14),'guide','motion','textbtn blue')}
 <div class="line"></div><p class="subtle">循环动图展示动作路径，起始姿势以准备说明为准。单侧练习两边都做，播放速度仅供观察。</p>
 ${e.source?'<p class="subtle">'+link(e.sourceLabel,e.source)+'</p>':''}</div></div>`,'wide','',ib('bookmark',fav?'取消收藏':'收藏动作','star',id,'iconbtn '+(fav?'saved':''))]})
 updateMotion()
};
SOURCES.chairStudy={title:'Larivière 等 · 罗马椅背伸与肌肉疲劳（2011）',url:'https://pubmed.ncbi.nlm.nih.gov/20508534/',note:'背伸时腰背与髋部可以共同分担负荷，研究未测试骨盆前倾是否改善。'};
GUIDES.push({id:'back',title:'山羊挺身能改善骨盆前倾吗？',summary:'可以练后侧力量。是否能改变静态骨盆角度，现有证据不足。',sections:[
 {heading:'先明确想练什么',text:'罗马椅背伸会让臀部、腿后侧和腰背共同出力，具体分工受姿势与动作方式影响。骨盆看起来前倾，并不能说明下背薄弱或需要多做背伸。',refs:['chairStudy','posture','pelvicCare']},
 {heading:'什么时候再考虑',text:'把它当成可选的后侧力量动作。等背和腿都恢复、腰髋活动不痛、能安全上下器械，再考虑是否需要。没有必要在刚练完背的第二天加练。',refs:['chairStudy','lifting']},
 {heading:'先观察功能',text:'起立和走路是否更舒服、同样幅度下蹲能否控制骨盆，比追求腰背某个固定弧度更适合作为日常记录。若反复出现腰痛、麻木或活动明显受限，先评估。',refs:['pelvicCare','sciatica']}
]});

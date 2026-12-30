'use strict';
// These textbook figures remain intact. The bilingual key and selectable markers
// are an independent display layer. Each coordinate uses the plate's own units.
const sourceFiles=["1118 Muscles that Position the Pectoral Girdle.jpg","1119 Muscles that Move the Humerus d.png","1112 Muscles of the Abdomen Anterolateral.png","1122 Gluteal Muscles that Move the Femur.jpg","1111 Posterior and Side Views of the Neck.jpg","1120 Muscles that Move the Forearm Humerus Flex Sin.png","1123 Muscles of the Leg that Move the Foot and Toes.jpg"];
const plateMap={chest:[2,4],frontdelt:[0,1],sidedelt:[0,1],reardelt:[0,1],biceps:[5,0],triceps:[1,4],forearms:[5,2],neck:[4,0],traps:[0,0],rhomboids:[0,3],lats:[2,5],cuff:[1,1],serratus:[0,5],abs:[2,0],obliques:[2,1],erectors:[4,6],glutes:[3,0],glutemed:[3,1],quads:[3,5],hamstrings:[3,4],adductors:[3,11],calves:[6,0],hipflexors:[3,8]};
const regionLabels=['肩胛带','肩袖','胸腹','髋腿','颈部','上臂','小腿'];
const assetUrl=file=>window.EMBEDDED?.[file]||file;
function credit(p){
 const f=sourceFiles.find(n=>n.startsWith(p.id)),sa=p.id==='1120',old=['1119','1112'].includes(p.id);
 const license=sa?'by-sa/4.0':old?'by/3.0':'by/4.0';
 return `<div class="refitem">${link(p.name+' · '+p.id,'https://commons.wikimedia.org/wiki/File:'+f.replaceAll(' ','_'))}<small>${sa?'CFCF，基于 OpenStax':old?'OpenStax College':'OpenStax'} · ${link('CC '+license.toUpperCase().replace('/',' '),'https://creativecommons.org/licenses/'+license+'/')}。原图保留，另加中文说明、定位和局部放大。${sa?'此图及其标注按相同许可共享。':''}</small></div>`
}
let plateNo=0,indexOnPlate=0,zoomed=true;
function deepView(){
 const p=PLATES[plateNo],a=p.points[indexOnPlate],w=p.width,h=p.height;
 const file='assets/plates/'+p.id+sourceFiles.find(f=>f.startsWith(p.id)).slice(-4);
 const width=zoomed?Math.min(w,235):w,height=zoomed?Math.min(h,164):h;
 const left=Math.max(0,Math.min(w-width,a.x-width/2)),top=Math.max(0,Math.min(h-height,a.y-height/2));
 const radius=zoomed?6:Math.max(w,h)*.018;
 const pin=(point,i)=>`<g ${action('pin',i)} class="pin" role="button" tabindex="0" aria-label="${point.name}" transform="translate(${point.x} ${point.y})"><circle r="${radius*1.6}" fill="transparent"/><circle r="${radius}" stroke="white" stroke-width="${radius*.28}" fill="${i===indexOnPlate?'#2253ff':'#fff9'}"/><circle r="${radius*.5}" fill="${i===indexOnPlate?'#fff':'#23489f'}"/></g>`;
 return ['分层解剖',`<div class="row spread regionrow"><select id="atlasRegion" aria-label="解剖部位">${PLATES.map((q,i)=>`<option value="${i}" ${plateNo===i?'selected':''}>${q.name}</option>`).join('')}</select>${btn(I('expand',15)+(zoomed?'全图':'放大定位'),'zoomPlate','','secondary')}</div>
 <div class="atlasgrid"><div><div class="textbook"><svg viewBox="${left} ${top} ${width} ${height}" role="group" aria-label="${p.name}，蓝点为${a.name}"><image x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" href="${assetUrl(file)}"/>${p.points.map((point,i)=>i!==indexOnPlate&&point.layer===a.layer?pin(point,i):'').join('')}${pin(a,indexOnPlate)}</svg></div>
 <div class="row spread wrapline layerrow"><div class="segments">${['浅层','深层'].map(layer=>btn(layer,'switchLayer',layer,a.layer===layer?'selected':'','aria-pressed="'+(a.layer===layer)+'"')).join('')}</div><small>${p.points.length} 处定位 · ${regionLabels[plateNo]}</small></div>
 <div class="chips pointselect">${p.points.map((point,i)=>point.layer===a.layer?btn(point.name,'pin',i,'chip '+(i===indexOnPlate?'strong':'')):'').join('')}</div>
 </div><div class="platecopy"><h2>${a.name}</h2><small>${a.en}</small><p>${a.role}</p>
 ${btn('看这块肌肉的轮廓与连接','atlasPick',plateNo+'-'+indexOnPlate,'softbtn layerlink')}
 <h3>放到动作里看</h3><p>${a.tip}</p>${refRow(ex[a.exercise])}
 <details open><summary>这张图怎么看</summary><p>${p.overview}</p><p>切换层次会更换标记。浅深表示该视角下的相对位置，部分结构已经切开。蓝点用于定位，相关动作会动用多个肌群。</p>${link('OpenStax · 章节原文',p.source)}${credit(p)}</details></div></div>`,'wide']
}
actions.deep=id=>{[plateNo,indexOnPlate]=plateMap[id]||[0,0];zoomed=!!id;openPanel(deepView)};
actions.pin=i=>{indexOnPlate=Number(i);drawPanel(true)};
actions.zoomPlate=()=>{zoomed=!zoomed;drawPanel(true)};
actions.switchLayer=l=>{const i=PLATES[plateNo].points.findIndex(point=>point.layer===l);if(i>=0)actions.pin(i)};
document.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&e.target.matches('.pin')){e.preventDefault();actions.pin(e.target.dataset.id)}});
const labs=()=>`<div class="labs">${[['layers','分层解剖','7 张教材图 · '+PLATES.reduce((sum,p)=>sum+p.points.length,0)+' 处定位','deep'],['heat','分部位热身','热身时长、动作和试做组','warmLab'],['sliders','下一组怎么调','根据实际次数和余力判断','effortLab']].map(([icon,title,sub,act])=>btn(I(icon,23)+'<span><strong>'+title+'</strong><small>'+sub+'</small></span>',act,'','card lab')).join('')}</div>`;
const preparations=[
 ['胸部','8–12','wall','前臂靠墙滑动 1 组 6 次，接着在舒适范围做几次徒手合臂。','获准负重推胸后，卧推从轻杆做 5 次，稍加重量做 3 次，先调好保护杆。换器械推胸另用轻档试 6–8 次。肩腕不适就停。','胸大肌让上臂向中间靠拢，肩胛沿胸廓滑动。先确认能控制底部，再考虑增加幅度。'],
 ['背部','8–12','prone','先做开书每侧 4 次和俯卧 W 形提臂 1 组 6 次。','用本课主动作试 2 组，先轻做 6–8 次，再接近工作重量做 3–5 次。肩上举受限时跳过高位动作，勿用腰代偿。','用小负荷检查肩胛和上臂能否一起移动。下拉不必强行压住肩胛，划船不靠后仰借力。'],
 ['肩部','8–10','wall','靠墙轻滑 1 组 6 次，接着徒手侧抬 1 组 5 次，先低后高。','侧平举先用比工作组轻的档位做 6–8 次。已经完成胸部训练时一般先试 1 组，若是首个主动作可再试 1 组。','抬臂时肩胛也要转动。若肩前有锐痛、夹痛或不稳就停，不把脖子越绷越紧当成热身到位。'],
 ['手臂','6–9','curl','屈伸肘 1 组 8 次，手腕保持自然，观察是否能舒适活动。','如果握持和负荷均获允许，先用弯举或下压的轻重量试 6–8 次。作为第一个负重动作可再试 3–5 次。','屈肘主要用到肱二头肌和肱肌，伸肘主要用到肱三头肌。肘腕不适时先停，不能靠加重试痛。'],
 ['腿部','10–14','chair','单车或步行微热后，稳固座椅前做 6–8 次坐站，检查膝髋和脚掌受力。','练腿举时先轻试 6–8 次，再略重试 3–5 次。能安全架杠和握持后，深蹲和硬拉分别用轻重量做 5 次、稍加重量做 3 次，可增加过渡组。腿弯举换器械后单独轻试 1 组。','先让膝髋在可控范围内协同屈伸，确认腿举回程时骨盆不卷离座椅。球后下楼腿沉就改期。'],
 ['臀髋','8–12','bridge','做小幅臀桥 1 组 6–8 次，再试徒手髋向后移 5 次。','髋外展机用轻档试 6–8 次，保持骨盆稳定。首个主动作加试 3–5 次，髋前夹痛时停止。','臀肌负责伸髋或将大腿向外带。注意腰不要替髋向后折，热身无需做到臀部酸胀。'],
 ['核心','5–9','deadbug','先呼吸 3–4 轮，再做短杠杆死虫式 1 组，每侧 4 次。','手脚先靠近躯干，能平稳呼吸再慢慢伸远。需要时再试每侧 3 次，不必做重量递增。','腹壁帮忙控制肋骨与骨盆的相对位置。手脚伸得越远，抗伸展的要求越高，腰部失控就收回。'],
 ['小腿','6–10','calf','从踝部上下活动 8 次开始，再在平地徒手提踵 6 次。','坐姿提踵先试轻档 1 组 6–8 次，脚掌稳定再继续。若跟腱或足底疼痛就停。','膝盖弯曲时腓肠肌缩短，比目鱼肌仍能参与跖屈。避免为了追求拉感而在底部弹起。']
];
const warmMap={P:0,L:1,D:4,X:6,chest:0,lats:1,rhomboids:1,reardelt:1,traps:1,frontdelt:2,sidedelt:2,serratus:2,biceps:3,triceps:3,glutes:5,glutemed:5,hipflexors:5,abs:6,obliques:6,calves:7,quads:4,adductors:4,hamstrings:4};
let warmIndex=0;
actions.warmLab=k=>{
 warmIndex=warmMap[k]??warmMap[ex[k]?.main[0]]??0;
 openPanel(()=>{
  const [name,mins,id,drill,ramp,why]=preparations[warmIndex];
  return ['分部位热身',`<div class="chips filters">${preparations.map(([n],i)=>btn(n,'setWarm',i,'chip '+(i===warmIndex?'strong':''))).join('')}</div>
  <article class="warmguide"><h2>${name} · 约 ${mins} 分钟</h2>
  <section><h3>01　先升温</h3><p>舒适步行、原地踏步或轻松骑车约 3–5 分钟。微热、能完整说话即可。同一堂课只需做一次。</p></section>
  <section><h3>02　准备关节和动作</h3><p>${drill}</p>${refRow(ex[id])}</section>
  <section><h3>03　专项试做</h3><p>${ramp}</p><p>中间可先歇 45–90 秒，呼吸和控制恢复再做。热身组不计入正式组。</p></section>
  <section><h3>为什么这样做</h3><p>${why}</p></section></article>
  ${note('时间与次数是起步示例。多个部位一起练时不重复整套。已有的技术和医疗限制优先，暂缓的动作只供学习。')}
  ${guideRows(['heatTheory','warmup',guardGuide])}`]
 })
};
actions.setWarm=i=>{warmIndex=+i;drawPanel()};
let decision;
actions.effortLab=()=>{
 const m=work(),active=m?.part===1&&usesWeight(m.id)?m:null,limits=active?.reps.match(/\d+/g);
 const floor=active?effortTarget(active).minRir||3:limited?3:2;
 decision={floor,min:Number(limits?.[0]||8),max:Number(limits?.[1]||limits?.[0]||12),done:$('#actualReps')?.value||'',rir:$('#actualRir')?.value||String(floor)};
 openPanel(()=>['下一组怎么调',`<p class="intro">用于无痛、动作已熟悉的力量工作组。RIR 指保持同样幅度和技术还能完成的次数。</p>
 <p class="blue">本组目标为至少留 ${floor} 次余力。</p>
 <div class="fields effortfields">${[['min','目标下限'],['max','目标上限'],['done','实际次数']].map(([k,label])=>`<label>${label}<input type="number" inputmode="numeric" id="effort-${k}" value="${decision[k]}" min="1" max="100" placeholder="输入次数"></label>`).join('')}
 <label>剩余次数<select id="effort-rir">${selectedOpts(['0','1','2','3','4+'],decision.rir)}</select></label></div>
 ${choice('badRep','出现明显借力或动作幅度缩短')}${choice('painRep','出现疼痛、麻木、卡住或不稳')}
 <div class="answer" id="answer" aria-live="polite">填入实际次数，查看调整建议。</div>
 ${note('本轮先按计划组数练，不因单组轻松临时加组。若连续几次表现都下降，先检查恢复与总量。')}
 ${guideRows(['dose','hypertrophy','dayChoice'])}`,'narrow']);
 advice()
};
function advice(){
 if(!$('#answer'))return;
 const [lo,hi,done,left]=['min','max','done','rir'].map(k=>Number($('#effort-'+k).value.replace('+','')));
 const error=![lo,hi,done].every(n=>Number.isInteger(n)&&n>=1&&n<=100)||lo>hi;
 $('#answer').textContent=$('#painRep').checked?'停止这个动作，不用减重试痛。症状持续或反复请评估，突然剧痛、变形、持续麻木或明显无力请紧急就医。':
 $('#badRep').checked?'这组在最后一次标准动作处结束。充分休息后降低一档或缩小难度，仍不能稳定完成就结束这个动作。':
 error?'请填写 1–100 的整数，下限不能大于上限。':
 done<lo||left<decision.floor?'先休息到动作稳定。下一组降低一档，至少留 '+decision.floor+' 次余力，动作失控就结束。':
 done>=hi?'这组到此为止。本次先维持重量。连续两次训练都能全组到上限、仍有足够余力且次日反应良好，才考虑下次加最小一档。有负荷限制时先按医嘱。':
 left>=4?'下组维持重量，尝试多做 1 次，最多到目标上限。关节不适就停。':'维持重量和目标范围。下组可以少做 1 次来保留相近余力，动作稳定优先。'
}
document.addEventListener('input',e=>{if(e.target.matches('[id^=effort-],#badRep,#painRep'))advice()});
document.addEventListener('change',e=>{if(e.target.id==='atlasRegion'){plateNo=+e.target.value;indexOnPlate=0;zoomed=false;drawPanel()}});

'use strict';
// Standalone anatomy reader. IDs are stable across the searchable index, teaching plates and action cards.
(() => {
const sheets=[...PLATES,{name:'肩胛骨前面',width:520,height:504,overview:'从前外侧看，胸肌和肌腱挡住了部分肩胛下肌，红色仅示露出的一部分。切到骨骼图看完整肌腹。',points:[{
 name:'肩胛下肌',en:'Subscapularis',layer:'深层',exercise:'wall',
 role:'肩袖中唯一位于肩胛骨前面的肌肉。它使上臂内旋，也配合后方肩袖稳定肱骨头。',
 tip:'前臂沿墙上滑时，肩胛骨要跟着上臂活动。这个示例用来观察协同，不用刻意把手往里拧。'
}]}];
const refs={
 upper:['OpenStax · 肩带与上肢',PLATES[0].source],neck:['OpenStax · 头颈与背部',PLATES[4].source],
 lower:['OpenStax · 骨盆带和下肢',PLATES[3].source],trunk:['OpenStax · 胸腹壁',PLATES[2].source],
 ...BODY_REFS,...SHOULDER_REFS,...Tissue.refs
};
const data={...BODY_LINKS,...SHOULDER_LINKS}, outlines={...BODY_OUTLINES,...SHOULDER_OUTLINES};
const entries={};
sheets.forEach((p,n)=>p.points.forEach((point,j)=>{
 const k=n+'-'+j;
 entries[k]={id:k,n,...point,...data[k],outline:outlines[k],bone:k==='4-1'?'0-0':BONE_IMAGES[k]?k:''};
}));
const trap=entries['0-0'];
entries['8-0']={...trap,id:'8-0',name:'斜方肌中部',en:'Middle trapezius',from:'颈胸交界至上胸椎一带的棘突和韧带。',to:'肩峰和肩胛冈上缘。',shape:'纤维从上背中线向两侧近水平展开。看骨骼图中间的红色横带。',role:'使肩胛骨后收并协助外旋。划船时，肩胛骨沿胸壁向脊柱靠近。',fascia:'它与斜方肌上、下部属于同一块肌肉，深面可见大小菱形肌。',links:[['0-3','共同帮助肩胛骨向脊柱靠近。'],['8-1','下部的纤维更倾斜，参与肩胛上回旋。'],['0-0','看斜方肌三部分的整体走向。']],exercise:'row',tip:'观察划船回拉和放回时肩胛骨的移动，不必固定在夹紧的位置。',outline:{path:'M341 116 Q381 105 430 100 L433 152 Q396 147 367 154 L337 128Z',box:[337,100,96,54]}};
entries['8-1']={...trap,id:'8-1',name:'斜方肌下部',en:'Lower trapezius',from:'中下胸椎棘突及附近的棘上韧带。',to:'肩胛冈内侧端附近。',shape:'从下方胸椎斜向外上方，汇到肩胛冈内侧。看骨骼图下方的紫红色三角区。',role:'协助肩胛骨上回旋、外旋和肩带下沉。不同动作中，各部分的贡献会改变。',fascia:'肌束在止点附近通过扁平的腱性结构传力。分区线是方向提示，上下肌束之间没有一堵隔墙。',links:[['0-5','抬手时两者共同帮助肩胛骨上回旋。'],['4-1','上部经锁骨参与肩带运动。'],['0-0','看三部分如何组成同一块肌肉。']],exercise:'wall',tip:'看上滑时肩胛下角向外转的方向，避免为了感受下斜方肌而用力压低肩膀。',outline:{path:'M373 161 Q398 167 432 169 L430 224 L405 224 Q390 186 373 161Z',box:[373,161,59,63]}};
BodyLab.setup(entries);Recovery.setup(entries);
const groups=[
 ['肩胛与胸背','4-3 0-0 4-1 8-0 8-1 0-2 0-3 0-5 0-4 2-4 2-5'],
 ['肩袖与肩部','1-0 1-1 1-2 7-0 1-3 0-1'],['颈部与枕下','4-0 4-2 4-4 4-5 4-6 4-7'],
 ['上臂','5-0 5-1 5-2 1-4 1-5'],['腰腹','2-0 2-1 2-2 2-3 3-10'],
 ['臀髋与大腿','3-0 3-1 3-2 3-3 3-8 3-9 3-4 3-5 3-6 3-7 3-11 3-12 3-13'],['小腿与膝','6-0 6-1 6-2 6-3 6-4 6-5']
].map(([name,ids])=>[name,ids.split(' ')]);
const teamTabs=[
 ['抬高手臂','wall','抬手需要上臂相对肩胛骨活动，也需要肩胛骨沿胸廓转动。','肩胛不是固定底座。不必全程夹紧、下压肩胛。',[
 ['0-1','抬起上臂','三角肌向上提起肱骨，前束和中束随抬臂方向分担负荷。'],['1-0','协助外展','冈上肌从动作早期就可参与，肩袖也协助稳定肱骨头。'],['0-5','转动肩胛','前锯肌让肩胛贴近胸廓，并帮助下角向外转。'],['8-1','协同上回旋','斜方肌下部与前锯肌等共同引导肩胛骨转动。'],['4-1','带动锁骨','斜方肌上部通过锁骨参与肩带运动，抬臂时适量参与很正常。']]],
 ['转头看右侧','','以躯干不动、向右轻轻转头为例，两侧不同的肌肉会一起参与。','图展示通用解剖，左右以你自己的方向为准。转头时保持小幅度，不要用手把头扳到尽头。',[
 ['4-0','左侧参与','左胸锁乳突肌单侧收缩，可以把面部转向右边。'],['4-2','右侧参与','右头夹肌帮助头向同侧旋转。'],['4-5','小范围调节','枕下肌群中的右头下斜肌可让寰椎相对枢椎向右旋转。'],['4-7','辅助控制','左头半棘肌可协助向对侧旋转。']]],
 ['划船回拉','row','肘向后走、肩胛后收和肘弯曲是不同环节。肘的位置会改变肌肉分工。','回程也让肩胛沿胸廓自然前移。这个例子只解释运动方向。',[
 ['2-5','带动上臂','背阔肌参与肩伸，尤其是肘靠近躯干往后带时。'],['8-0','肩胛后收','斜方肌中部让肩胛内侧缘向脊柱靠近。'],['0-3','辅助后收','大菱形肌与小菱形肌也参与稳定和后收。'],['5-2','肘部屈曲','肱肌从肱骨连到尺骨，帮助肘关节弯曲。']]],
 ['肩袖配合','prone','四块肌肉从肩胛骨通向肱骨头周围。旋转方向不同，也能共同稳定关节。','大圆肌紧邻小圆肌，属于肩关节内旋肌，不属于肩袖。',[
 ['1-0','上方','冈上肌的肌腱经肩峰下方通过，参与外展。'],['1-1','后方','冈下肌参与上臂外旋。'],['1-2','后下方','小圆肌协助外旋，与冈下肌从后方提供支持。'],['7-0','前方','肩胛下肌参与内旋，与后方肌群配合稳定肱骨头。']]],
 ['肩胛上提','', '耸肩是正常动作。两块肌肉都能帮助肩胛上提，附着点和旋转作用并不相同。','摸到肩膀上方很硬，单凭位置无法分辨是哪个组织引起紧张。',[
 ['4-1','经锁骨','斜方肌上部位于浅层，可帮助锁骨上提和肩带运动。'],['4-3','连肩胛骨','肩胛提肌从上颈椎连到肩胛骨内上角，能上提肩胛骨，也参与下回旋。'],['0-2','协助稳定','小菱形肌附着在肩胛冈内侧端附近，参与后收和下回旋。']]]
];
const alias={'0-0':'上斜方 中斜方 下斜方 颈部','4-1':'上斜方','8-0':'中斜方','8-1':'下斜方','4-3':'提肩胛肌 颈部 颈肩','4-0':'scm','7-0':'肩袖','1-0':'肩袖','1-1':'肩袖','1-2':'肩袖','3-8':'髂腰肌','3-9':'髂腰肌','3-4':'腘绳肌','3-5':'股四头肌','3-6':'股四头肌','3-7':'股四头肌'};
let selected='4-3',query='',activeGroup=-1,filter='',mode='bone',team=0,teamIndex=0;
const pressed=(on)=>'aria-pressed="'+on+'"';
const option=(str,act,k,on,cls='')=>btn(str,act,k,cls+(on?' ison':''),pressed(!!on));
const viewLabel=k=>({
 '4-0':'侧面','0-4':'正面','7-0':'正面 · 透视胸廓','0-5':'侧面','4-5':'背面 · 四对短肌',
 '0-0':'背面 · 橙上、红中、紫下','4-1':'背面 · 橙色上部','8-0':'背面 · 红色中部','8-1':'背面 · 紫红色下部'
})[k]||'背面';
function boneCredit(id){
 const name=BONE_IMAGES[id];
 return '<div class="refitem">'+link('Anatomography · '+entries[id].name,'https://commons.wikimedia.org/wiki/File:'+name)+'<small>BodyParts3D / Anatomography，DBCLS · '+link('CC BY-SA 2.1 JP','https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en')+'。保留原图，按屏幕大小显示。</small></div>';
}
function atlasCredit(a){
 return (a.n===7?'<div class="refitem">'+link('Gray’s Anatomy · 肩胛下肌','https://commons.wikimedia.org/wiki/File:Gray_%E2%80%94_musculus_subscapularis.png')+'<small>Henry Vandyke Carter 原图，Helgo13 标色，公有领域。叠加局部轮廓。</small></div>':credit(sheets[a.n]))+(a.bone?boneCredit(a.bone):'')
}
window.supplementaryAtlasCredits=()=>atlasCredit(entries['7-0'])+Object.keys(BONE_IMAGES).filter(k=>k!=='7-0').map(boneCredit).join('');
const citations=keys=>[...new Set(keys)].map(k=>'<div class="refitem">'+link(...refs[k])+'</div>').join('');
const bonePath=k=>assetUrl(k==='7-0'?'assets/plates/subscapularis.png':'assets/plates/m'+k+'.png');
const fileFor=p=>p===sheets[7]?'assets/plates/gray.png':'assets/plates/'+p.id+sourceFiles.find(f=>f.startsWith(p.id)).slice(-4);
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
function plateView(a,type,large=false){
 const p=sheets[a.n],w=p.width,h=p.height;
 if(type==='bone'&&a.bone)return `<img class="mxBone" src="${bonePath(a.bone)}" alt="${a.name}与骨骼的相对位置，${viewLabel(a.id)}">`;
 const [x,y,bw,bh]=a.outline.box,aspect=large?1.25:1.15,scale=Math.max(bw*1.41/aspect,bh*1.32,Math.min(100,w*.12));
 const width=type==='all'?w:Math.min(w,scale*aspect),height=type==='all'?h:Math.min(h,scale);
 const left=clamp(x+bw/2-width/2,0,w-width),top=clamp(y+bh/2-height/2,0,h-height);
 return `<svg viewBox="${left} ${top} ${width} ${height}" class="mxPlate" role="img" aria-label="${a.name}，${p.name}。${type==='plain'?'原图局部':'蓝色为可见区域'}">
 <image width="${w}" height="${h}" preserveAspectRatio="none" href="${assetUrl(fileFor(p))}"/>${type==='plain'?'':`<path fill="#185bfe" fill-opacity=".4" vector-effect="non-scaling-stroke" stroke-width="2" stroke-linejoin="round" stroke="#184add" d="${a.outline.path}"/>`}</svg>`
}
function modeTabs(a){
 return '<div class="mxSwitch">'+[...(a.bone?[['bone','骨骼图']]:[]),['focus','局部标色'],['plain','看原貌'],['all','全图']].map(([k,s])=>option(s,'atlasView',k,k===mode)).join('')+'</div>'
}
function portrait(a){
 const legend=mode==='bone'?viewLabel(a.id)+(a.bone==='0-0'||a.id==='4-5'?'':' · 红色为'+a.name):mode==='plain'?'原图局部 · 已隐藏轮廓':a.bone==='0-0'&&a.id!=='0-0'?'蓝色为该部大致范围，分界仅作示意':'蓝色仅标图中可见部分，非按压位置';
 return `<div class="mxFigure">${modeTabs(a)}<button class="mxCanvas" type="button" ${action('atlasZoom')} aria-label="放大查看${a.name}">${plateView(a,mode)}<span>${I('expand',18)}</span></button><div class="mxLegend">${legend}</div></div>`
}
function groupFor(k){return groups.findIndex(([,ids])=>ids.includes(k))}
function listRows(){
 let found=0;
 const q=query.trim().toLowerCase();
 const body=groups.map(([g,ids],i)=>{
  if(activeGroup!==-1&&i!==activeGroup)return '';
  const items=ids.filter(k=>{
   const a=entries[k];return (!filter||filter===a.layer)&&[a.name,a.en,g,alias[k]||''].some(s=>s.toLowerCase().includes(q))
  });
  found+=items.length;
  return items.length?`<div class="mxPart"><strong>${g}</strong>${items.map(k=>option('<span>'+entries[k].name+'</span><small>'+entries[k].layer+'</small>','go','muscles/'+k,k===selected,'mxItem')).join('')}</div>`:''
 }).join('');
 return body||'<p class="mxEmpty">没有符合条件的条目。可改用部位或英文名称。</p>'+btn('清除筛选','atlasClear','','secondary')
}
function catalogue(){
 return `<div class="mxFilter"><label class="mxSearch">${I('search',18)}<input id="mxSearch" type="search" placeholder="搜名称或部位" aria-label="查肌肉中英文名或部位" autocomplete="off" value="${esc(query)}"></label>
 <label class="mxSelect"><select aria-label="选择肌肉部位" id="mxArea">${[['全部部位'],...groups].map(([name],i)=>'<option value="'+(i-1)+'" '+(activeGroup===i-1?'selected':'')+'>'+name+'</option>').join('')}</select>${I('down',16)}</label>
 <div class="mxSwitch">${['','浅层','深层'].map(k=>option(k||'全部','atlasFilter',k,k===filter)).join('')}</div></div>
 <div class="mxDirectory" aria-label="肌肉目录">${listRows()}</div>`
}
const relatives=a=>`<section class="card mxCard"><h3>和哪些肌肉一起工作</h3><div class="mxRelations">${a.links.map(([k,note])=>btn('<b>'+entries[k].name+'</b><span>'+note+'</span>','atlasPick',k,'mxRelated')).join('')}</div></section>`;
const trapChips=a=>a.bone==='0-0'?'<div class="mxTrap">'+['0-0','4-1','8-0','8-1'].map((k,i)=>option(['整体','上部','中部','下部'][i],'atlasPick',k,a.id===k)).join('')+'</div>':'';
const toTeam=k=>teamTabs.findIndex(x=>x[4].some(t=>t[0]===k));
function detail(){
 const a=entries[selected],t=toTeam(a.id);
 const family=groups[groupFor(a.id)][0];
 const role=a.id==='4-3'?'上提肩胛骨，参与肩胛下回旋。肩胛骨稳定时，也能帮助颈部向同侧倾斜。':a.role;
 return `<div id="mxDetail"><section class="card mxCard mxHero">
 <div class="mxTitle"><div><small>${family}　/　${a.layer}</small><h2>${a.name}</h2><p lang="en">${a.en}</p></div>${t>=0?btn(I('body',17)+'看配合','atlasTeamFor',a.id,'softbtn'):''}</div>
 ${trapChips(a)}
 ${['7-0','1-1','1-2','1-3'].includes(a.id)?btn(I('play',16)+' 肩关节内旋与外旋 · 3D','go','anatomy/rotation','textbtn blue'):''}
 <div class="knToolbar">${a.id==="4-7"?"":btn("看 3D","dsBridge",a.id,"softbtn")}${btn(I("play",16)+" 看运动","knShow",a.id,"softbtn")}${btn("怎么放松","knRelax",a.id,"secondary")}${btn("健身动作对照","blOpen",a.exercise,"secondary")}</div>
 <div class="mxHeroGrid"><div id="mxPicture">${portrait(a)}</div>
 <div class="mxExplain">${Kinetics.render(a.id)}</div></div><div class="knLegend">示意图只演示一个运动方向或稳定作用，部分结构为透视。请用左侧或上方的解剖原图核对位置。</div><div class="mxLower knAnatomy"><div><h3>形态与走向</h3><p>${a.shape}</p><h3>主要作用</h3><p>${role}</p></div><div class="mxAttach">${[['起点',a.from],['止点',a.to]].map(([label,value])=>`<div><b>${label}</b><span>${value}</span></div>`).join('')}</div></div></section>
 <div class="mxLower">${relatives(a)}<div><section class="card mxCard"><h3>周围组织与连接</h3><p>${a.fascia}</p>
 <div class="mxActions">${btn('看筋膜分层','go','muscles/layers','textbtn blue')}${btn('紧了怎么办','go','muscles/relief','textbtn blue')}</div></section>
 <section class="card mxCard"><h3>动作里怎么看</h3><p>${a.tip}</p>${a.exercise?refRow(ex[a.exercise]):''}</section></div></div>
 <details class="mxInfo card"><summary>读图说明与参考资料</summary><p>${sheets[a.n].overview}</p>
 <p>浅深取决于当前视角及参照物。局部标色为可见区域的简化轮廓，部分结构已切开。起止点列出常见的骨性或软组织附着，个体可有差异。动作示例只展示运动关系，不代表能单独练到这块肌肉。</p>
 ${citations(a.refs)}${atlasCredit(a)}</details></div>`
}
const atlasPage=()=>`<div class="mxSplit"><aside class="mxSide card"><h3>肌肉目录 <small>${Object.keys(entries).length} 个条目</small></h3>${catalogue()}</aside>
 <div class="mxMain"><div class="mxMobileList">${btn(I('search',17)+'找肌肉 · '+Object.keys(entries).length,'atlasPicker','','secondary')}<div>${['4-3','0-0','0-5','0-4','1-0','7-0'].map(k=>option(entries[k].name,'atlasPick',k,k===selected)).join('')}</div></div>${detail()}</div></div>`;

function teamView(){
 const [name,exercise,lead,note,parts]=teamTabs[team], [id,task,job]=parts[teamIndex],a=entries[id];
 const mode=a.bone?'bone':'focus';
 const sourceList=parts.flatMap(([k])=>entries[k].refs);
 return `<div class="mxTeams" id="mxEveryday"><h2>动作里的肌肉分工</h2><div class="mxActions mxTeamChoices">${teamTabs.map(([s],i)=>option(s,'atlasTeam',i,i===team)).join('')}</div>
 <section class="card mxCard"><h2>${name}</h2><p>${lead}</p><div class="mxTeamGrid"><div class="mxPrimary">${Kinetics.render(id)}
 <div class="mxLegend">示意当前肌肉的一种作用，点其他肌肉比较。</div>
 ${btn(a.name+' · 查看起止点','atlasPick',id,'softbtn full')}${btn('怎么放松','knRelax',id,'secondary full')}</div>
 <div><div class="mxActors">${parts.map(([k,t,j],i)=>option('<b>'+entries[k].name+'</b><span>'+t+'</span>','atlasActor',i,teamIndex===i)).join('')}</div>
 <div class="mxTeamText" aria-live="polite"><h3>${a.name}</h3><p>${job}</p></div>
 <p>${note}</p>${exercise?'<div class="mxActions">'+btn(I('play',16)+'相关动图 · '+ex[exercise].name,'exercise',exercise,'secondary')+'</div>':''}</div></div></section>
 <details class="mxInfo card"><summary>读图说明与参考资料</summary><p>点角色可切换当前肌肉。顺序用于讲解，不表示肌肉发力的先后或大小。不同动作和姿势都会改变分工。</p>${citations(sourceList)}${parts.map(([k])=>atlasCredit(entries[k])).join('')}</details></div>`
}
function resetFilters(){activeGroup=-1;filter=query=''}
const resetDirectory=()=>{for(const el of $$('.mxDirectory')){el.innerHTML=listRows();el.scrollTop=0}};
const getPart=()=>location.hash.split('/')[1]||'';
function keepInView(){
 for(const sel of ['.mxTeamChoices','.mxActors','.mxMobileList>div','.mxDirectory']){
  const list=$(sel),chosen=list?.querySelector('.ison');
  if(!chosen||!list.clientWidth)continue;
  const r=chosen.getBoundingClientRect(),p=list.getBoundingClientRect();
  if(r.left<p.left||r.right>p.right)list.scrollLeft+=r.left-p.left-(list.clientWidth-r.width)/2;
  if(list.classList.contains('mxDirectory')&&(r.bottom>p.bottom||r.top<p.top))list.scrollTop+=r.top-p.top-(list.clientHeight-r.height)/2;
 }
}
const redraw=()=>{
 const area=$('#mxContent');if(area){area.innerHTML=body();keepInView()}
};
const navItems=[['','肌肉图鉴'],['plates','平面图版'],['teams','动作配合'],['layers','筋膜分层'],['relief','紧张与放松']];
function body(){
 switch(getPart()){
 case 'plates':return Dissection.page();
 case 'teams':return BodyLab.pageContent()+teamView();
 case 'layers':return Tissue.layers(citations);
 case 'relief':return Tissue.relief(citations);
 default:return atlasPage();
 }
}
pages.anatomy=()=>location.hash==='#anatomy/rotation'?Shoulder.page():'<div class="mx avLanding">'+Volume.page()+'</div>';
pages.muscles=()=>{
 const part=getPart();
 if(Object.hasOwn(entries,part)&&selected!==part){
  selected=part;
  mode=entries[selected].bone?'bone':'focus';
  if(activeGroup!==-1&&groupFor(selected)!==activeGroup||filter&&entries[selected].layer!==filter)resetFilters()
 }
 requestAnimationFrame(keepInView);
 const tab=navItems.some(([v])=>v===part)?part:'';
 const nav=navItems.map(([k,label])=>option(label,'go','muscles/'+(k||selected),k===tab)).join('');
 document.title=(tab?navItems.find(x=>x[0]===tab)[1]:entries[selected].name)+' · 肌肉与筋膜 · Forma';
 return `<div class="mx"><div class="mxBar"><h1>肌肉与筋膜</h1><div class="mxSwitch mxTabs" role="group" aria-label="解剖模块">${nav}</div></div><div id="mxContent">${body()}</div></div>`
};
actions.knShow=k=>openPanel(()=>[entries[k].name+' · 运动示意','<div class="mx">'+Kinetics.render(k)+'<p>'+entries[k].role+'</p><p class="mxSmall">动画为关节运动示意，简化了透视和附着范围。实际动作由多块肌肉协同完成。</p>'+btn('怎么放松','knRelax',k,'softbtn full')+'</div>','narrow']);
actions.atlasPick=k=>{
 if(!Object.hasOwn(entries,k))return;
 resetFilters();mode=entries[k].bone?'bone':'focus';go('muscles/'+k)
};
actions.atlasPicker=()=>openPanel(()=>['选择肌肉','<div class="mx mxPicker">'+catalogue().replaceAll('id="mxSearch"','id="mxSearchPhone"').replaceAll('id="mxArea"','id="mxAreaPhone"')+'</div>','narrow']);
actions.atlasFilter=k=>{
 filter=k;
 for(const el of $$('.mxFilter [data-do=atlasFilter]')){el.classList.toggle('ison',el.dataset.id===k);el.setAttribute('aria-pressed',String(el.dataset.id===k))}
 resetDirectory()
};
actions.atlasClear=()=>{resetFilters();for(const el of $$('.mxFilter input'))el.value='';for(const el of $$('.mxFilter select'))el.value='-1';actions.atlasFilter('')};
document.addEventListener('input',e=>{if(/^mxSearch(Phone)?$/.test(e.target.id)){query=e.target.value;resetDirectory()}});
document.addEventListener('change',e=>{if(/^mxArea(Phone)?$/.test(e.target.id)){activeGroup=Number(e.target.value);resetDirectory()}});
actions.atlasView=k=>{
 if(!['bone','plain','focus','all'].includes(k))return;
 mode=k;$('#mxPicture').innerHTML=portrait(entries[selected]);
 if(panel.open){enlarge=1;drawPanel()}
};
let enlarge=1;
function zoomBuilder(){
 const a=entries[selected],ratio=mode==='bone'?1:mode==='all'?sheets[a.n].width/sheets[a.n].height:1.25;
 return [a.name,`<div class="mx mxShow">${modeTabs(a)}<div class="mxPan"><div style="width:${100*enlarge}%;aspect-ratio:${ratio}">${plateView(a,mode,true)}</div></div><div class="mxActions">${[1,1.5,2.5,4].map(f=>option(f+' 倍','atlasScale',f,enlarge===f)).join('')}</div><p>${enlarge===1?'选择倍率后可滑动查看细节。':'滑动查看各处。'}${mode==='bone'?viewLabel(a.id):sheets[a.n].overview}</p>${atlasCredit(a)}</div>`,'wide']
}
actions.atlasZoom=()=>{enlarge=1;openPanel(zoomBuilder)};
actions.atlasScale=k=>{
 enlarge=+k;drawPanel();const el=$('.mxPan');el.scrollLeft=(el.scrollWidth-el.clientWidth)/2;el.scrollTop=(el.scrollHeight-el.clientHeight)/2
};
function teamRefresh(){ const old=$('#mxEveryday');if(old){old.outerHTML=teamView();keepInView()} }
actions.atlasTeam=k=>{team=+k;teamIndex=0;teamRefresh()};
actions.atlasActor=k=>{teamIndex=+k;teamRefresh()};
actions.atlasTeamFor=k=>{
 team=toTeam(k);teamIndex=teamTabs[team][4].findIndex(([id])=>id===k);
 go('muscles/teams');requestAnimationFrame(()=>requestAnimationFrame(()=>$('#mxEveryday')?.scrollIntoView({block:'start'})))
};
actions.atlasDirectory=k=>{const p=plateMap[k];if(p&&k!=='forearms')actions.atlasPick(p.join('-'));else go('muscles')};
Tissue.onChange(redraw);
})();

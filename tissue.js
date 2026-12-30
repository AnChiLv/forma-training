'use strict';
const Tissue=(()=>{
 const refs={
  muscleConnect:['NCBI Bookshelf · 肌内膜、肌束膜与肌外膜','https://www.ncbi.nlm.nih.gov/books/NBK57140/'],
  matrix:['肌内结缔组织与肌肉功能 · 综述','https://pmc.ncbi.nlm.nih.gov/articles/PMC7248366/'],
  nomenclature:['英国运动医学杂志 · 筋膜系统共识','https://bjsm.bmj.com/content/52/23/1497'],
  pressure:['触发点的体格检查可靠性 · 系统综述','https://pubmed.ncbi.nlm.nih.gov/19158550/'],
  palpation:['触发点手法检查的一致性 · 系统综述与荟萃分析','https://pubmed.ncbi.nlm.nih.gov/28098584/'],
  scar:['英国 NHS · 损伤和术后瘢痕粘连，以手部为例','https://www.rwt.nhs.uk/PIL/MI_3023414_24.05.21_V_2_public.pdf'],
  rolling:['健康成人泡沫轴与短期活动范围 · 荟萃分析','https://pubmed.ncbi.nlm.nih.gov/31628662/'],
  mechanism:['滚压的潜在机制 · 叙述性综述','https://pubmed.ncbi.nlm.nih.gov/31256353/'],
  neckPain:['Cochrane · 按摩对颈痛的影响','https://www.cochrane.org/evidence/CD004871_massage-neck-pain'],
  urgent:['NHS inform · 颈部问题与警示症状','https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/neck-problems/'],
  urgentHead:['英国 NHS · 需要紧急处理的头痛','https://www.nhs.uk/symptoms/headaches/'],
  neckActive:['NHS inform · 颈部活动练习','https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/neck-and-back-problems-and-conditions/exercises-for-neck-problems/'],
  upperBall:['马里兰大学医疗系统 · 背部自我按摩','https://health.umms.org/spine-care/relieve-back-pain-with-self-massage/'],
  upperCare:['NHS · 活动、睡眠和压力对颈部症状的影响','https://www.leicspart.nhs.uk/msk-physiotherapy-resources-getting-started/spinal/neck/'],
  afterLifting:[SOURCES.doms.title,SOURCES.doms.url],stiff:[SOURCES.stiffness.title,SOURCES.stiffness.url]
 };
 const layersText=[
 ['深筋膜','从一块肌肉看到整个区域','深筋膜位于皮下组织更深处，常形成包围肌群的片层或向内发出肌间隔。不同部位厚薄及与肌外膜融合的程度不同，图中只画出其中一段。'],
 ['肌外膜','包绕整块骨骼肌','这层结缔组织围绕肌腹，和内部结缔组织相接。在肌肉两端，结缔组织可与肌腱或扁平的腱膜延续。'],
 ['肌束膜','包绕一束肌纤维','肌腹里有许多束肌纤维。肌束膜构成各束之间的结缔组织网络，是血管和神经走行的通道之一。'],
 ['肌内膜','围绕单根肌纤维','一根肌纤维就是一个很长的肌细胞。肌内膜位于细胞外，围绕每根纤维。细胞本身的膜称为肌膜，两者是不同的结构。'],
 ['肌腱','把力传到附着点','肌纤维在肌腱交界处传递力量，周围结缔组织也参与传力。图中画的是肌腱附着于骨的一种常见情况，有些肌肉还连接腱膜、筋膜或皮肤。']
 ];
 let tissue=1,clue=0,rebuild,focusLayer=false;
 const pick=(s,f,n,v)=>btn(s,f,n,v===n?'ison':'','aria-pressed="'+(v===n)+'"');
 // An original schematic. Sizes of successive connective tissue sheaths are exaggerated.
 function cutaway(){
  const chosen=i=>i===tissue?'#1549e0':'#a15f55';
  const skin=(s,id)=>`<path d="${s}" fill="${tissue===id?'#bdd6ff':'#e5e9ec'}" stroke="${chosen(id)}" stroke-width="${tissue===id?2.4:.9}"/>`;
  const nested=(cx,cy,r,small)=>`<ellipse cx="${cx}" cy="${cy}" rx="${r*.68}" ry="${r}" fill="#fff3e4" stroke="${chosen(small?3:2)}" stroke-width="${tissue===(small?3:2)?2.5:1}"/>`+
    [[0,0],[0,-.58],[0,.58],[.35,.29],[.35,-.29],[-.35,.29],[-.35,-.29]].map(([x,y])=>`<ellipse cx="${cx+x*r}" cy="${cy+y*r}" rx="${r*.16}" ry="${r*.23}" fill="#d26755" stroke="#a03e33" stroke-width=".6"/>`).join('');
  const crop=['62 14 216 139','114 45 220 143','218 74 139 90','301 87 104 67','14 83 146 95'][tissue];
  return `<svg class="mxCut" viewBox="${focusLayer?crop:'0 0 410 266'}" role="group" aria-label="骨、肌腱、肌腹和逐级展开的肌束、肌纤维。蓝色标出${layersText[tissue][0]}。">
  <defs>
   <linearGradient id="mxMus" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a43b34"/><stop offset=".32" stop-color="#f58e70"/><stop offset=".58" stop-color="#dd6c52"/><stop offset="1" stop-color="#9a2e30"/></linearGradient>
   <linearGradient id="mxBone"><stop stop-color="#baa889"/><stop offset=".45" stop-color="#fcf1d5"/><stop offset="1" stop-color="#d4bd94"/></linearGradient>
  </defs>
  <path d="M16 71Q6 49 22 47Q39 50 41 67C43 83 26 85 30 123S46 166 38 189Q25 206 13 193Q5 185 14 166Q26 143 16 71" fill="url(#mxBone)" stroke="#bda98a"/>
  ${skin('M31 113 C60 112 91 93 109 83 L110 163 C83 150 63 139 32 139Z',4)}
  <path d="M41 119 Q69 114 99 101 M42 125 Q71 123 99 114 M42 131 Q73 132 99 144" fill="none" stroke="#fff" stroke-width="2"/>
  ${skin('M81 78 Q141 29 205 35 Q229 31 243 43 L233 56 Q168 39 86 94Z',0)}
  <path d="M68 117 Q130 49 194 56 Q244 63 238 125 Q235 204 185 201 Q133 202 67 137 L81 132 L67 128 L80 124Z" fill="url(#mxMus)" stroke="#9d5446"/>
  ${Array.from({length:10},(_,i)=>`<path d="M78 ${117+2*i} Q128 ${67+i*14} 194 ${59+i*15}" stroke="#ffd7bd" opacity=".45" stroke-width="1.45" fill="none"/>`).join('')}
  <ellipse cx="197" cy="128" rx="47" ry="73" fill="#ffddc9" stroke="${chosen(1)}" stroke-width="${tissue===1?4:1.5}"/>
  ${[[190,83,21],[217,94,17],[172,115,16],[178,151,18],[200,174,20],[221,149,16],[200,128,23]].map(a=>nested(...a)).join('')}
  <path d="M198 106 L302 89 V150 L198 151 Q176 129 198 106Z" fill="url(#mxMus)" stroke="${chosen(2)}" stroke-width="${tissue===2?3:1}"/>
  ${Array.from({length:6},(_,i)=>`<path d="M194 ${113+i*6} L300 ${94+i*10}" stroke="#ffceb9" opacity=".65" fill="none"/>`).join('')}
  ${nested(302,120,31,true)}
  <path d="M302 112 L390 109 V128 L302 128 Q294 119 302 112Z" fill="url(#mxMus)" stroke="${chosen(3)}" stroke-width="${tissue===3?2.5:1}"/>
  <ellipse cx="390" cy="118.5" rx="6" ry="9.5" fill="#ef9279" stroke="${chosen(3)}"/>
  ${[[151,43,138,16],[162,173,134,219],[256,97,269,58],[348,126,355,176],[56,139,60,189]].map(([x,y,tx,ty],i)=>`<g ${action('tLayer',i)} class="mxMark" style="${focusLayer?'display:none':''}" tabindex="0" role="button" aria-label="${layersText[i][0]}" aria-pressed="${i===tissue}">
  <rect x="${tx-37}" y="${Math.min(ty-19,y-4)}" width="74" height="${Math.max(ty+19,y+4)-Math.min(ty-19,y-4)}" fill="transparent"/>
  <path d="M${x} ${y}L${tx} ${ty}" fill="none" stroke="${tissue===i?'#2259f5':'#734640'}" stroke-width="1.7"/>
  <circle cx="${x}" cy="${y}" r="3.5" fill="${chosen(i)}" stroke="white"/>
  <rect x="${tx-35}" y="${ty-14}" width="70" height="28" rx="9" fill="${tissue===i?'#2259f5':'#eef1f6'}"/>
  <text x="${tx}" y="${ty+5.5}" font-size="16" font-weight="600" text-anchor="middle" fill="${tissue===i?'#ffffff':'#313c51'}">${layersText[i][0]}</text></g>`).join('')}
  <text x="205" y="259" text-anchor="middle" font-size="13" fill="#545d70">整块肌肉　　　肌束　　　单根肌纤维</text></svg>`
 }
 function layers(cite){
  const [name,sub,desc]=layersText[tissue];
  return `<section class="card mxCard"><h2>每块肌肉都有筋膜吗？</h2>
  <p>健身时练的骨骼肌都有结缔组织包裹和贯穿。日常说的“肌筋膜”可能指肌肉周围的筋膜，也可能把内部的结缔组织一起算进去。深筋膜有时包着一组肌肉，不能把每块肌肉想成各有一张能单独剥开的厚膜。</p>
  <div class="mxTeamGrid"><div>${cutaway()}<div class="mxLegend">${focusLayer?'已放大当前结构，可换层对照':'点标注切换结构 · 局部展开示意，未按比例绘制'}</div>${btn(I('expand',16)+(focusLayer?' 显示完整结构':' 放大当前结构'),'tFocus','','softbtn full')}</div>
  <div><div class="mxActions">${layersText.map(([s],i)=>pick(s,'tLayer',i,tissue)).join('')}</div><div class="mxTeamText" aria-live="polite"><small>${name}</small><h3>${sub}</h3><p>${desc}</p></div>
  <p>收缩产生的力可沿肌腱传出，也可经细胞周围的结缔组织传递。结构相连不能证明远处某个紧点引起了你的症状。</p></div></div></section>
  <div class="mxLower"><section class="card mxCard"><h3>肩胛骨下方怎么滑动？</h3><p>肩胛下肌贴在肩胛骨朝向肋骨的一侧。它与胸壁上的前锯肌之间有滑囊，有助于减少活动时的摩擦。滑囊、肌腱和筋膜各有不同的结构。</p>
  <div class="mxActions">${btn('肩胛下肌','atlasPick','7-0','softbtn')}${btn('前锯肌','atlasPick','0-5','softbtn')}</div></section>
  <section class="card mxCard"><h3>为什么不应把硬块直接叫作粘连？</h3><p>手指隔着皮肤、皮下组织和不同肌层，无法仅凭某处比较硬确定组织之间粘住了。先观察活动范围、力量和症状变化。</p><div class="mxActions">${btn('紧张与放松','go','muscles/relief','softbtn')}</div></section></div>
  <details class="mxInfo card"><summary>解剖与机制依据</summary>${cite(['muscleConnect','matrix','nomenclature','slChest','pressure','mechanism'])}</details>`
 }

 const clues=[
  ['坐久后更紧','先观察连续不动的时间','如果同一姿势久了逐渐发紧，走一走或换姿势就轻一点，可以先试着增加小段活动。这个变化不能证明某条筋膜粘住了，也不能诊断骨头移位。','尽量保持训练安排不变，比较两周连续坐时、晚间紧感和次晨状态。'],
  ['训练后才紧','检查近期负荷有没有跳升','新动作、加组或较多离心负荷后，练过的肌肉隔一到三天出现酸胀、僵硬，随后逐渐消退，可能符合延迟性肌肉酸痛。训练当下突发的锐痛要另外看待。','下一节同类训练先不加重量或组数。记录哪项动作后更紧、有没有影响动作和日常功能。若明显疼痛、肿胀或无力，停止相关负荷并评估。'],
  ['睡少或压力大','把睡眠、精神压力也放进记录','睡眠不足、压力和疲劳可能影响疼痛与不适感。即使同样的训练，隔天也可能感觉不同。','在训练量和久坐时间相似的日子比较睡眠和紧感。对照几次再判断，别凭某一晚下结论。'],
  ['摸着硬或有结','触摸不能辨认组织是否粘连','肌肉主动用力、骨性轮廓、局部敏感都可能影响手感。即使检查所谓的肌筋膜触发点，不同检查者的判断也可能不一致。按着酸、出声、按后舒服，都不能证明有粘连或已经松开。','观察放松时有没有疼、主动活动是否受限、力量有无变化。新出现或持续增大的肿块请让医生检查，别反复按揉。'],
  ['受伤或手术后','留意真实的瘢痕牵拉','受伤或手术愈合过程中，瘢痕可能与周围组织粘连。若伤口附近持续被牵扯、皮肤滑动减少、活动越来越受限，值得专门评估。','让手术团队、运动医学医生或康复治疗师检查。未愈合的伤处不要自行按摩，更别用力去推开瘢痕。'],
  ['总是抬不高','先分清功能限制','反复卡住、抬臂范围越来越小、夜间痛或明显左右力量差，可能涉及关节、肌腱或神经等多种因素。外观和自测无法确定是哪一种。','别反复压痛点或把手扳过卡住的位置。暂停诱发症状的动作，预约运动医学或康复评估。']
 ];
 const practice=[
  ['记下刚才的紧感','挑一个熟悉、无痛的动作，记录活动范围和紧感。比如坐姿转头时，记住能轻松看到哪个位置。'],
  ['按位置选动作','打开部位卡。比如两块肩胛骨之间发紧，先看坐姿环抱。肩后方紧，查看肩后侧与肩袖的示范。'],
  ['轻松做一轮','先看医院的录像或图解，再按自己的舒适幅度尝试一种。保持呼吸，不要弹振。'],
  ['用同一个动作复测','按刚才的姿势再试一次。感觉舒服就可以结束。若更痛或活动范围变小，停止并观察，不要继续加力。']
 ];
 function relief(cite){
  const [,title,why,tryIt]=clues[clue];
  return `<section class="card mxCard"><h2>摸着很硬，就是筋膜粘连吗？</h2>
   <p>单靠触摸或紧感无法判断。即使按摩后马上舒服，也不足以证明组织原来粘在一起。先看什么情况下变紧、能否正常活动，再决定下一步。</p>
   <div class="mxCaution"><strong>先排除需要及时就医的情况</strong><p>若突发剧烈头痛，伴颈部症状出现新的手脚无力、双侧麻木、手变笨或走路不稳，或明显外伤后剧痛，请停止自测并立即就医。持续或加重的麻痛、活动受限，也应尽快评估。</p></div>
   ${Recovery.guide()}
   <div class="row spread wrapline"><h3>哪种情况最像你？</h3>${btn('看放松步骤','tPractice','','textbtn blue')}</div><div class="mxActions">${clues.map(([title],i)=>pick(title,'tClue',i,clue)).join('')}</div>
   <div class="mxTeamText" aria-live="polite"><h3>${title}</h3><p>${why}</p><p>${tryIt}</p></div>
   <p class="mxSmall">几种情况可能同时出现，这些是观察线索，不能用来确诊。</p></section>
   <div class="mxLower"><section class="card mxCard"><h2>怎么做自我放松</h2><p>适合没有外伤或警示症状、以轻微紧感为主的情况。不必逐块拉伸，更不必按压深层肌肉。</p>
   <div class="mxNoPress"><b>不要对着解剖图找点深压。</b>避开颈部、头部、锁骨上下窝、腋窝、脊柱和肩胛骨骨缘。局部新伤、红肿、破损、出血风险高或感觉异常时跳过按压。出现刺痛、放射痛、麻木或头晕立即停。</div>
   <div class="mxSteps">${practice.map(([title,copy],i)=>`<details ${i===0?'open':''}><summary>${title}</summary><p>${copy}</p></details>`).join('')}</div>
   <p class="mxSmall">短期觉得轻松，只能说明感受或活动范围有变化。</p></section>
   <section class="card mxCard infocard"><h2>14 天紧感观察</h2>${compareBlock()}<p>每天在相近时段记录。可在补充感受里写下抬臂情况、练了什么、轻松活动前后和次晨的变化。记录与「体态」共用。</p>
   <div class="mxActions">${btn('查看肩颈短练','go','posture','softbtn')}${btn('记录感受','log',now(),'secondary')}</div></section></div>
   <section class="card mxCard"><h3>“松解”可能改变了什么？</h3><p>健康成人滚压后，短时间内关节活动范围可能改善。感觉输入、对拉伸的耐受和神经调节都可能参与。现有证据不足以把效果主要归于压开筋膜。针对颈痛，按摩与假按摩相比，中期获益也不确定。不能把四肢滚压研究直接当作深压颈部的依据。</p>
   <p>想减少反复紧张，可以从经常变换姿势、逐步加量和保证恢复入手。没有证据要求每次训练都把全身滚压一遍来预防粘连。</p></section>
   <details class="mxInfo card"><summary>研究、临床建议与适用范围</summary>
   <h3>触诊和瘢痕</h3>${cite(['pressure','palpation','scar'])}
   <h3>放松的效果与局限</h3>${cite(['mechanism','rolling','neckPain'])}
   <h3>居家照护与警示症状</h3>${cite(['upperCare','afterLifting','stiff','neckActive','upperBall','urgent','urgentHead'])}</details>`
 }
 actions.tPractice=()=>{for(const row of $$('.mxSteps details'))row.open=true;$('.mxSteps').closest('section').scrollIntoView({block:'start'})};
 const updateDetail=()=>{
  rebuild();
  const box=$('.mxTeamText'),bottom=innerHeight-($('#top nav')?.offsetHeight||0)-16;
  if(box&&matchMedia('(max-width:760px)').matches&&box.getBoundingClientRect().bottom>bottom)
   window.scrollBy(0,Math.max(0,Math.min(box.getBoundingClientRect().top-192,box.getBoundingClientRect().bottom-bottom)))
 };
 actions.tFocus=()=>{focusLayer=!focusLayer;rebuild()};
 actions.tLayer=k=>{tissue=+k;updateDetail()};
 actions.tClue=k=>{clue=+k;updateDetail()};
 document.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)&&e.target.matches('.mxMark')){e.preventDefault();actions.tLayer(e.target.dataset.id);$('.mxMark[aria-pressed="true"]')?.focus({preventScroll:true})}});
 return {layers,relief,refs,onChange:f=>{rebuild=f}}
})();

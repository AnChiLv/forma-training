'use strict';
// Synchronized movement and body atlas. The original plate stays fixed to preserve registration.
// Additional projections use the original 1254 px drawing coordinates, not diagnostic boundaries.
const BodyLab=(()=>{
const zones={
 back:['背与肩',899,282,528],neck:['颈肩',900,184,357],chest:['胸与臂',351,290,542],
 core:['腰腹',351,425,404],leg:['大腿前侧',351,667,491],hip:['臀腿后侧',899,655,485],
 calf:['小腿',899,975,436],front:['正面',345,627,566],rear:['背面',910,627,566],all:['前后对照',627,627,1254]
};
const views={local:'局部',front:'正面',rear:'背面',all:'前后对照'};
const viewOf=s=>Object.hasOwn(views,s.part)?s.part:'local';
const viewSide=s=>s.part==='front'?'f':s.part==='rear'?'b':'';
const sideName=a=>a[2]==='f'?'正面':'背面';
const front=bodyRegions.front,back=bodyRegions.back;
const layersNote={
 back:'斜方肌覆盖着大小菱形肌。肩外侧的三角肌后束下方，可见部分冈下肌和小圆肌。切换深层看它们与肩胛骨的关系。',
 neck:'肩胛提肌的上段藏在胸锁乳突肌附近，下段有一部分被斜方肌覆盖。',chest:'胸大肌下面是胸小肌。胸大肌连到上臂，胸小肌连到肩胛骨。上臂的肱二头肌深面还有肱肌。',
 core:'腹壁外侧从浅到深依次是腹外斜肌、腹内斜肌和腹横肌。腹直肌位于前方，包在腹直肌鞘里。',
 leg:'大腿前侧表面可见股直肌和内外侧的股肌。短收肌在长收肌深面，髂腰肌经过髋前的深部。',
 hip:'臀大肌覆盖梨状肌和部分臀中肌，臀中肌深面还有臀小肌。投影会重叠，可以用下拉菜单逐块选。',
 calf:'腓肠肌较浅，比目鱼肌在它的深面。两者经跟腱连到跟骨，腓肠肌还跨过膝关节。',
 front:'点胸、腹、上臂或腿部看名称。相邻肌肉比较小时，双指放大再选。',
 rear:'点肩背、臀腿或小腿看名称。换到深层，可看斜方肌下方的菱形肌等结构。',
 all:'左边是正面，右边是背面。点图看名称，切换到单面可以看得更清楚。'
};
const sections={
 traps:['0-0','4-1','8-0','8-1'],rhomboids:['0-3','0-2'],lats:['2-5','1-3'],cuff:['1-1','1-2','1-0','7-0'],
 neck:['4-3','4-0','4-2','4-4','4-5','4-6','4-7'],serratus:['0-5'],chest:['2-4','0-4'],
 frontdelt:['0-1'],sidedelt:['0-1'],reardelt:['0-1'],biceps:['5-0','5-1','5-2'],triceps:['1-4','1-5'],
 abs:['2-0','2-3'],obliques:['2-1','2-2'],glutes:['3-0','3-3'],glutemed:['3-1','3-2'],quads:['3-5','3-6','3-7'],
 hamstrings:['3-4','6-5'],adductors:['3-11','3-12','3-13'],calves:['6-0','6-1','6-2','6-3','6-4'],hipflexors:['3-8','3-9']
};
const extra=[
 // id, original movement group, view, contour, fibre axis. Green anatomy is shown as a projection only.
 ['4-1','traps','b','M899 115 C885 167 848 168 797 204 L818 217 Q866 205 898 205Z',[893,152,820,206]],
 ['8-0','traps','b','M898 207 Q853 205 817 217 Q839 228 852 276 L898 268Z',[895,237,837,232]],
 ['8-1','traps','b','M898 269 L851 277 Q859 305 883 337 L898 403Z',[895,353,855,269]],
 ['2-4','chest','f',front.chest,[342,263,238,286]],['2-5','lats','b',back.lats,[871,456,796,309]],
 ['0-1','reardelt','b',back.reardelt,[808,236,749,289]],
 ['5-0','biceps','f',front.biceps,[219,309,180,413]],['1-5','triceps','b',back.triceps,[754,311,728,411]],
 ['0-2','rhomboids','b','M898 187 L898 205 L844 240 L838 222Z',[893,201,845,230],1],
 ['0-3','rhomboids','b','M898 207 L898 274 L855 326 L845 242Z',[893,239,852,286],1],
 ['4-3','neck','b','M875 108 Q868 144 853 171 L835 208 L848 224 Q865 188 881 135 L886 109Z',[878,124,844,208],1],
 ['1-0','cuff','b','M837 207 Q812 198 767 223 L780 231 L839 231Z',[829,217,777,223],1],
 ['1-1','cuff','b','M838 236 L851 296 Q825 297 806 271 L768 239 L775 230Z',[833,266,776,238],1],
 ['1-2','cuff','b','M833 299 L826 307 L770 255 L772 243Z',[823,293,777,252],1],
 ['1-3','lats','b','M851 306 L852 328 Q818 321 776 278 L774 262 Q808 299 851 306Z',[843,316,780,274],1],
 ['0-4','chest','f','M245 231 Q284 265 299 333 L322 281 L313 268 L252 219Z',[301,300,251,229],1],
 ['0-5','serratus','f','M240 283 L273 302 L281 318 L271 318 L291 346 L273 341 L287 364 L268 358 L279 380 L250 364Z',[245,311,277,352],1],
 ['5-2','biceps','f','M192 348 L224 323 L207 408 L174 436Z',[212,349,187,424],1],
 ['1-4','triceps','b','M767 284 Q782 352 743 414 L751 417 Q787 366 782 278Z',[776,306,751,393],1],
 ['2-2','obliques','f','M249 387 L309 372 L309 503 L262 488Z',[268,470,304,401],1],
 ['2-3','abs','f','M250 373 L339 354 L342 506 L272 484Z',[261,434,334,433],1],
 ['3-10','erectors','b','M846 390 L879 401 L879 472 L843 474Z',[867,402,861,467],1],
 ['3-1','glutemed','b','M803 506 Q839 477 872 505 L822 573 L797 578Z',[842,502,809,564],1],
 ['3-2','glutemed','b','M807 516 Q836 501 854 526 L810 573Z',[836,520,812,562],1],
 ['3-3','glutes','b','M879 525 L876 551 L802 577 L810 558Z',[869,540,815,565],1],
 ['3-8','hipflexors','f','M261 467 L322 497 L309 581 L287 538Z',[275,493,307,564],1],
 ['3-9','hipflexors','f','M340 404 L332 505 L302 562 L316 579 L348 500 L347 402Z',[342,438,313,559],1],
 ['4-0','neck','f','M311 126 L328 138 Q333 172 350 216 L338 206 Q317 177 311 126Z',[320,143,342,202]],
 ['3-5','quads','f','M274 529 C315 621 301 703 276 776 C241 707 242 613 274 529Z',[275,577,277,751]],
 ['3-6','quads','f','M261 505 Q205 657 227 735 Q239 781 264 801 L274 759 Q234 644 275 533Z',[246,622,261,766]],
 ['3-7','quads','f','M298 611 Q351 739 315 811 Q289 842 276 769 Q310 679 298 611Z',[303,661,303,789]],
 ['3-4','hamstrings','b',back.hamstrings,[843,653,802,817]],
 ['3-0','glutes','b',back.glutes,[880,524,814,621]],
 ['3-12','adductors','f','M340 582 L344 687 L302 621Z',[337,607,323,644],1],
 ['3-13','adductors','b','M879 591 L896 631 L876 765 L826 661Z',[877,619,871,738],1],
 ['6-0','calves','b',back.calves,[818,866,816,1003]],
 ['6-1','calves','b','M767 924 Q808 878 864 929 L821 1094Z',[813,926,822,1061],1],
 ['6-2','calves','f','M244 847 Q262 873 273 886 L269 1098 Q239 995 244 847Z',[251,879,265,1033]],
 ['6-3','calves','f','M243 848 Q201 933 247 1035 L253 1023 Q239 938 249 877Z',[238,879,244,980]],
 ['calfEdge','calves','f','M294 859 Q336 926 292 1017 L278 1069 L282 977Z',null],
 ['sideHip','glutemed','b',back.glutemed,null],
 ['rib','serratus','f',front.serratus,null],
 ['rotator','cuff','b',back.cuff,null],
 ['lowback','erectors','b',back.erectors,null],
 ['6-5','hamstrings','b','M785 836 L852 868 L848 892Z',[794,842,843,873],1]
];
// Keep a route for all original map regions, including unsegmented groups.
for(const [side,dict] of [['f',front],['b',back]])for(const [region,d] of Object.entries(dict)){
 if(['rhomboids','cuff','serratus','hipflexors','glutemed'].includes(region)||extra.some(a=>a[1]===region&&a[2]===side&&!a[5]&&a[0]!=='lowback'))continue;
 // Distinct keys for regions visible on both plates (e.g. the two views of the forearm).
 const key=side==='b'&&Object.hasOwn(front,region)&&region!=='traps'?region+'-rear':region;
 extra.unshift([key,region,side,d,null,region==='erectors'?1:0])
}
// The front and back neck silhouettes run across the midline. Other paths are mirrored.
const reflected=a=>a[0]!=='neck'&&a[0]!=='neck-rear';
const mirror=a=>'translate('+(a[2]==='f'?703:1799)+' 0) scale(-1 1)';
const fast=['row','pulldown','dbrow','facepull','rearraise','barbench','backsquat','deadlift','lyingcurl','calf'];
const groupsFor={back:'row pulldown dbrow facepull rearraise reversefly inclinet pullover prone wall lateral deltmachine',chest:'bench barbench incline chestpress fly pushup curl pushdown',core:'deadbug bird cat rotate crunch',neck:'chin',hip:'rdl deadlift roman legcurl lyingcurl bridge side abduction balance',leg:'squat backsquat split chair hip walk extension bike legpress adduction',calf:'calf seatedcalf'};
const regionFor=id=>Object.keys(groupsFor).find(k=>groupsFor[k].split(' ').includes(id))||'all';
const roles={
 row:['回拉','控制放回','肘向后，背阔肌带动上臂后伸。中斜方肌与菱形肌使肩胛靠近脊柱，屈肘肌也在缩短。','手臂慢慢伸出，肩胛沿胸廓向前滑。背阔肌、屈肘肌和肩胛后收肌在负荷下逐渐拉长。'],
 dbrow:['提肘','缓慢下放','工作侧上臂向后，肩胛骨适度后收。腹壁帮助控制躯干，避免靠转体把哑铃甩起。','肘逐渐伸直，背阔肌和屈肘肌控制下落。让肩胛向前滑，躯干保持稳定。'],
 pulldown:['向下拉','慢慢送回','上臂从举高位向身体两侧靠拢。背阔肌、大圆肌帮助内收，肱二头肌和肱肌屈肘。','上臂抬高、肘逐渐打开，背阔肌等带着负荷拉长。肩胛可以随上臂向上转。'],
 facepull:['向脸拉','送回绳索','肘向两旁打开，三角肌后束带动上臂往后。肩胛后收，若上臂同时外旋，冈下肌与小圆肌也会参与。','手臂前移时后束和肩胛后收肌控制回程。肩袖仍要维持肱骨头的位置。'],
 rearraise:['向两侧展开','控制合回','后束帮助上臂向后水平打开，中斜方肌和菱形肌配合肩胛后收。肘角度大致不变。','后束等在负荷下逐渐拉长。观察手臂和肩胛的回程，避免靠耸肩代偿。'],
 barbench:['推起','下放','胸大肌让上臂向胸前合拢，肱三头肌伸肘。肩袖协助保持关节稳定。','肘弯曲，上臂向外打开。胸大肌和肱三头肌在负荷下拉长，控制杠铃下降。'],
 backsquat:['蹬地起身','屈髋下蹲','股四头肌伸膝，臀大肌等伸髋。腹壁和竖脊肌协同稳定躯干。','髋和膝同时弯曲，臀大肌和股四头肌在张力下拉长。躯干角度随身材和蹲法而变化。'],
 deadlift:['伸髋起身','屈髋放下','臀大肌和大腿后侧参与伸髋，起拉时股四头肌伸膝。竖脊肌主要抵抗躯干前屈。','髋向后移，臀大肌等控制屈髋，再屈膝下放。背阔肌协助让杠铃靠近身体。'],
 lyingcurl:['屈膝','伸膝放回','腘绳肌把小腿拉向大腿后方。腓肠肌跨膝，也可以帮忙。','小腿向伸直方向移动，腘绳肌受力拉长。骨盆保持稳定。'],
 calf:['提起脚跟','放下脚跟','小腿后群经跟腱牵动跟骨，完成踝跖屈。屈膝时比目鱼肌的相对贡献往往更明显。','脚跟慢慢落下，小腿后群在负荷下拉长。前脚掌保持接触。'],
 wall:['向上滑','向下滑','上臂抬起，前锯肌和斜方肌协同上回旋肩胛骨。观察下角向外移动。','肩胛随上臂自然回位。控制幅度，保持颈部放松。'],
 rdl:['伸髋站起','屈髋后移','臀大肌和腘绳肌参与伸髋，竖脊肌保持躯干稳定。','膝微屈、髋后移，腘绳肌和臀大肌在负荷下变长。'],
 bench:['向上推','缓慢放回','胸大肌帮助上臂向胸前合拢，肱三头肌伸肘，肩袖提供稳定。','胸大肌、肱三头肌等保持张力并逐渐拉长，控制手臂回到起点。']
};
for(const [id,target] of Object.entries({legcurl:'lyingcurl',chestpress:'bench',incline:'bench',pushup:'bench',reversefly:'rearraise',inclinet:'rearraise',squat:'backsquat',split:'backsquat',seatedcalf:'calf'}))roles[id]=roles[target];
Object.assign(roles,{
 curl:['弯举','控制放低','上臂保持相对稳定，肱二头肌与肱肌屈肘。肱肌藏在肱二头肌深面。','肘逐渐伸开，屈肘肌群在负荷下拉长。肩膀无需随哑铃前摆。'],
 pushdown:['伸肘下压','屈肘放回','肱三头肌收缩，带动前臂绕肘转动，握绳的前臂肌群帮助稳定手腕。','肘弯曲时肱三头肌逐渐拉长，控制回程。'],
 extension:['伸膝','屈膝放回','股四头肌通过髌骨和髌韧带带动小腿向前抬。股直肌还跨过髋关节。','小腿缓缓回落，股四头肌在张力下拉长。'],
 lateral:['向侧抬臂','缓慢放下','三角肌中束与冈上肌等参与上臂外展。肩胛骨由前锯肌、斜方肌等引导上回旋。','上臂逐渐靠近躯干，三角肌等控制下降。肩胛跟着回位。'],
 bridge:['抬髋','落髋','臀大肌参与伸髋，腘绳肌也能帮忙。腹壁配合保持肋骨和骨盆的相对位置。','髋部缓慢回落，臀肌控制屈髋，腰部无需主动拱起。'],
 pullover:['肘垫下压','缓慢回升','背阔肌等使高举的上臂向躯干靠拢。肘角度变化较小，和高位下拉不同。','上臂随肘垫抬高，背阔肌在负荷下拉长。'],
 legpress:['蹬离踏板','屈膝回落','股四头肌伸膝，臀大肌等帮助伸髋。背部和骨盆由座椅支撑。','膝与髋弯曲时，股四头肌和臀大肌控制回程。'],
 adduction:['双腿内收','向外打开','大腿内侧的收肌群把股骨带向身体中线，骨盆保持稳定。','大腿向两侧分开，内收肌群控制外展幅度。'],
 abduction:['向外打开','缓慢合回','臀中肌、臀小肌等帮助大腿向两侧分开。屈髋角度会改变不同纤维的贡献。','大腿向中间靠拢时，外展肌群在阻力下拉长。'],
 crunch:['卷起胸廓','逐渐放平','腹直肌缩短，肋骨与骨盆前方相互靠近。腹斜肌也能协助躯干屈曲。','胸廓慢慢放回，腹直肌在张力下拉长。'],
 deadbug:['伸出对侧手脚','缓慢收回','手脚远离躯干时，腹壁主要抵抗腰椎过度伸展。这里可以发力，却没有明显缩短。','收回手脚时继续平稳呼吸，观察躯干能否保持稳定。']
});
roles.deltmachine=roles.lateral;
const primary={'row':'8-0',dbrow:'2-5',pulldown:'2-5',rearraise:'0-1',reversefly:'0-1',facepull:'0-1',backsquat:'3-5',deadlift:'3-0',lyingcurl:'3-4',barbench:'2-4',calf:'6-0',wall:'0-5'};
const allIds=()=>[...new Set([...fast,...EXERCISES.map(e=>e.id)])];
const favNames=['坐姿划船','高位下拉','哑铃划船','面拉','反向飞鸟','卧推','深蹲','硬拉','俯卧腿弯举','提踵'];


const comment={
 '8-0':'中部纤维近水平，划船时帮助肩胛骨靠近脊柱。菱形肌位于它的深面。',
 '4-1':'上部纤维从头颈连到锁骨外侧。它能协助上提肩带，抬高手时也会自然参与。',
 '8-1':'下部沿胸椎向外上方汇入肩胛冈。抬臂时与前锯肌等协同，不用始终下压肩膀。',
 '4-3':'从上颈椎连到肩胛骨内上角。上提肩胛时会参与，部分位于斜方肌深面。',
 '0-2':'小菱形肌在大菱形肌上方，连向肩胛冈内侧端附近。它也参与肩胛后收。',
 '0-3':'斜方肌下方的大菱形肌向外下走行，牵动肩胛骨内侧缘。后收时内侧缘靠近脊柱。',
 '1-0':'冈上肌在肩胛冈上方。它配合三角肌抬起上臂，同时帮助维持肱骨头的位置。',
 '1-1':'冈下肌从肩胛冈下方连到肱骨，帮助外旋。后束主要带上臂向后，两者作用有区别。',
 '1-2':'小圆肌在冈下肌下方。它和冈下肌都属于肩袖，参与上臂外旋和关节稳定。',
 '1-3':'大圆肌紧邻小圆肌，但不属于肩袖。它帮助上臂内收、后伸和内旋。',
 '0-4':'胸小肌在胸大肌深面，连到肩胛骨的喙突。它牵动肩胛骨，不直接跨过肩关节。',
 '0-5':'前锯肌沿肋骨外侧绕向肩胛骨深面，帮助肩胛贴住胸壁并上回旋。',
 '5-2':'肱肌藏在肱二头肌下方。即使手掌换方向，它仍然会协助弯肘。',
 '3-3':'梨状肌位于臀大肌深面。髋的角度会影响它的作用，不建议对着这张图找位置深压。',
 '3-10':'腰方肌位于后腹壁深处，协助腰椎和骨盆稳定。它和竖脊肌是不同的结构。',
 '6-1':'比目鱼肌藏在腓肠肌下方，只跨踝关节。屈膝提踵也能训练到它。',
 '6-5':'腘肌斜跨膝后，参与从伸膝位开始屈膝时的旋转控制。避免直接按压膝窝。'
};
const sites={back:'8-0',chest:'2-4',neck:'4-3',leg:'3-5',core:'abs',hip:'3-0',calf:'6-0',front:'2-4',rear:'8-0',all:'8-0'};
const start=()=>({id:'row',part:'back',local:'back',pin:null,layer:2,key:'8-0',scale:1,dx:0,dy:0,t:.18,playing:!matchMedia('(prefers-reduced-motion: reduce)').matches,rate:1});
const currentLab=start();let popup=null,lastLink='';
const dataFor=el=>el.closest('dialog')?popup:currentLab;
const elFor=b=>b.closest('.bl');
const button=(label,id,act,on,cl='')=>btn(label,act,id,cl+(on?' ison':''),'aria-pressed="'+!!on+'"');
const visible=(a,s)=>(!viewSide(s)||a[2]===viewSide(s))&&(s.layer===2||Number(a[5]||0)===s.layer);
const getZone=s=>zones[s.part];
const menu={back:'4-1 8-0 8-1 0-1 2-5 0-2 0-3 4-3 1-0 1-1 1-2 1-3 erectors',neck:'neck-rear 4-1 8-0 4-3 0-2 1-0',chest:'2-4 frontdelt sidedelt 5-0 triceps 0-4 0-5 5-2',core:'abs obliques 2-2 2-3 3-8 3-9',leg:'3-5 3-6 3-7 adductors 3-8 3-9 3-12',hip:'3-0 3-4 3-1 3-2 3-3 3-13',calf:'6-0 6-1 6-5'};
function menuContent(s){
 const keys=(menu[s.part]?.split(' ')||extra.map(a=>a[0])).filter(k=>visible(hitBy(k),s));
 return '<label class="mxSelect"><select class="blMuscle" aria-label="选择局部肌肉">'+[...new Set([s.key,...keys])].map(k=>'<option value="'+k+'" '+(k===s.key?'selected':'')+'>'+(s.part==='all'?sideName(hitBy(k))+' · ':'')+namedFor(k)+(hitBy(k)[5]?' · 深层投影':' · 浅层')+'</option>').join('')+'</select>'+I('down',16)+'</label><p class="mxSmall">'+layersNote[s.part]+'</p>'
}
function box(s){
 const [,x,y,size]=getZone(s),w=size/s.scale,h=viewOf(s)==='local'?w*.83:1254/s.scale;
 const bounds=viewSide(s)?[x-size/2,x+size/2]:[0,1254];
 return [Math.min(Math.max(x-w/2+s.dx,bounds[0]),bounds[1]-w),Math.min(Math.max(y-h/2+s.dy,0),1254-h),w,h]
}
const hitBy=k=>extra.find(v=>v[0]===k);
function head(s){const a=hitBy(s.key);return a?namedFor(s.key):''}
const matchTone=(a,s)=>{
 const e=ex[s.id],index=e.main.includes(a[1])?2:e.assist.includes(a[1])?1:0;
 if(['6-2','6-3','6-5','3-3','3-10','0-4','4-3'].includes(a[0]))return 0;
 if(a[0]==='1-3')return ['row','pulldown','dbrow','pullover'].includes(s.id)?1:0;
 if(a[0]==='5-2')return index?1:0;
 if(['8-1','4-1'].includes(a[0])&&['row','facepull','dbrow','rearraise','inclinet'].includes(s.id))return index?1:0;
 if(a[0]==='2-3')return index?1:0;
 if(s.id==='wall'&&a[1]==='traps')return a[0]==='8-0'?0:1;
 return index
};
function movers(s){
 const e=ex[s.id],id=primary[s.id];
 const preferred=id?hitBy(id):null;return preferred&&visible(preferred,s)?preferred[0]:extra.find(a=>visible(a,s)&&a[1]===e.main[0]&&matchTone(a,s))?.[0]||null
}
function setExercise(s,k){
 if(!Object.hasOwn(ex,k))return;
 const part=k==='wall'?'chest':regionFor(k);
 Object.assign(s,{id:k,part,local:part==='all'?'back':part,pin:null,scale:1,dx:0,dy:0,t:.17,layer:2});
 s.key=movers(s)||sites[s.part]
}
function layers(s){
 const active=extra.filter(a=>visible(a,s)).sort((a,b)=>Number(a[0]===s.key)-Number(b[0]===s.key));
 const regions=active.map(a=>{
  const [key,reg,side,d,axis,deep]=a,sel=key===s.key,tone=matchTone(a,s);
  const c=sel?'#ff8a39':deep?'#008d7e':'#2656ef',op=sel ? .94 : tone===2 ? .66 : tone ? .31 : deep ? .11 : .01;
  const drawing=`<path d="${d}" fill="${c}" fill-opacity="${op}" stroke="${c}" stroke-opacity="${sel||deep ? .93 : tone ? .62 : .08}" stroke-width="${sel?2.4:1}" ${deep?'stroke-dasharray="4 2"':''} vector-effect="non-scaling-stroke"/>`;
  const flow=axis&&sel?`<g class="blFiber" data-axis="${axis.join(',')}" pointer-events="none"><path fill="none" stroke="#984220" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path fill="none" stroke="#fff9ea" stroke-width="2.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>${[0,1].map(()=>'<circle r="4.3" fill="#fff" stroke="#882c13" stroke-width="1.1" vector-effect="non-scaling-stroke"/>').join('')}</g>`:'';
  return `<g class="blShape" data-region="${key}"><title>${namedFor(key)}</title>${drawing}${flow}${reflected(a)?'<g transform="'+mirror(a)+'">'+drawing+flow+'</g>':''}</g>`
 }).join('');
 const outline=s.layer===0||s.part==='front'?'':`<path d="M842 201 L762 220 L775 246 L814 302 L857 329 L849 250Z M840 234 L774 220" stroke="#ac9975" stroke-width="3" fill="#fff5d8" fill-opacity=".48"/>`;
 return outline+'<g transform="translate(1799 0) scale(-1 1)">'+outline+'</g>'+regions
}
const regionNames={obliques:'腹外斜肌',traps:'斜方肌上部',lowback:'竖脊肌',sideHip:'臀中肌'};
const namedFor=k=>regionNames[k]||(!['0-1','5-0','1-5','3-4'].includes(k)&&atlas[k]?.name)||MUSCLES[hitBy(k)[1]][0];
// The small charts keep their original exercise colors, with the same tap boundaries as the large map.
function plateAreas(main,assist){
 const active=extra.filter(a=>!a[5]||(['0-2','0-3','3-8','3-9'].includes(a[0])&&[...main,...assist].includes(a[1])));
 // Prefer what is visible at the surface unless this is a focused deep-muscle chart.
 const priority=a=>main.length===1&&main[0]===a[1]?2:a[5]?0:1;
 active.sort((a,b)=>priority(a)-priority(b));
 return active.map(a=>{
  const [key,group,,d]=a,name=namedFor(key),face=sideName(a),detail=atlas[key]?.name===name&&name!==MUSCLES[group][0];
  const other=reflected(a)?'<path d="'+d+'" transform="'+mirror(a)+'"/>':'';
  return `<g class="zone touchzone" data-muscle="${group}" data-key="${key}" data-face="${face}" data-name="${name}" data-detail="${detail?key:''}" role="button" aria-label="${face} · ${name}" tabindex="${key==='2-4'?0:-1}"><path d="${d}"/>${other}</g>`
 }).join('')
}
const pointers={back:[['4-1',848,193,640,136],['0-1',784,251,640,219],['2-5',826,364,640,382],['8-0',930,241,1158,162],['8-1',914,310,1158,355],['0-3',939,277,1158,296],['1-1',993,260,1158,226]],
 neck:[['4-3',859,174,728,91],['4-1',949,189,1072,126],['0-2',929,214,1072,182],['8-0',865,246,728,307]],
 chest:[['frontdelt',215,259,89,142],['2-4',403,262,615,149],['5-0',495,356,615,422],['0-4',297,291,89,322],['0-5',266,356,89,411]],
 hip:[['3-0',845,581,666,525],['3-3',972,549,1131,506],['3-4',827,723,666,814],['3-1',965,514,1131,465]],
 leg:[['3-5',271,672,115,543],['3-6',239,700,115,719],['3-7',398,752,589,833],['3-12',366,607,589,567]],
 calf:[['6-0',805,952,690,918],['6-1',976,1008,1108,1064],['6-5',984,867,1108,839]],
 core:[['abs',330,419,156,296],['2-3',396,428,545,347],['obliques',289,447,156,522],['2-2',431,461,545,523]]};
function labels(s){
 const size=getZone(s)[3]/25;
 return (pointers[s.part]||[]).map(([k,x,y,X,Y])=>{
  const a=hitBy(k);if(!a||!visible(a,s))return '';
  const name=namedFor(k).replace('三角肌',''),left=X<x,w=(name.length+.76)*size,h=size*1.6,sel=s.key===k;
  const c=sel?'#c14a16':a[5]?'#086b63':'#224caa';
  return `<g class="blTag" data-region="${k}" aria-hidden="true"><path d="M${x} ${y}L${X+(left?1:-1)*w*.68} ${Y}" stroke="${c}" stroke-width="1.1" vector-effect="non-scaling-stroke" fill="none"/><circle cx="${x}" cy="${y}" r="${size*.21}" fill="${c}" stroke="white" stroke-width="1.4"/><rect x="${left?X:X-w}" y="${Y-h/2}" width="${w}" height="${h}" fill="${sel?c:'#ffffff'}" stroke="${c}" rx="${size*.36}" stroke-opacity=".38"/><text x="${X+(left?1:-1)*w/2}" y="${Y+size*.34}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${sel?'white':c}">${name}</text></g>`
 }).join('')
}
const stages=s=>roles[s.id]||[...phaseNames(ex[s.id]),ex[s.id].effort,ex[s.id].returning];
const quicks=(s)=>fast.map((id,i)=>button(favNames[i],id,'blMove',s.id===id)).join('');
let atlas;
function regionInfo(s){
 const a=hitBy(s.key);if(!a)return '';
 const [k,reg]=a,target=atlas[k]?k:({obliques:'2-1',traps:'4-1',sideHip:'3-1'})[k]||sections[reg]?.[0],m=atlas[target];
 const text=({'3-4':'本图合并标出大腿后群。点下方局部图看外侧的股二头肌。','5-0':'着色为肱二头肌区域，局部图从短头开始。长头和短头都参与屈肘。','1-5':'着色为肱三头肌外侧区域，局部图从外侧头开始。长头还跨过肩关节。'})[k]||comment[k]||(m&&!['0-1','neck','neck-rear','rotator','traps'].includes(k)?m.role:MUSCLES[reg][3]);
 const others=[...new Set([...(sections[reg]||[]),...((reg==='traps'||reg==='rhomboids')?['8-0','0-3','4-3']:[])])].filter(i=>i!==target);
 return `<div class="blDetail"><h3>${head(s)} <span>${a[5]?'深层投影':'表面视图'}</span></h3>
 <p>${text}</p><div class="blLinks">${m?btn('看局部与起止点','atlasPick',target,'softbtn')+btn('怎么放松','knRelax',target,'secondary'):btn('查看肌群','muscle',reg,'secondary')+({erectors:'back',forearms:'wrist'}[reg]?btn('怎么放松','knArea',reg==='forearms'?'wrist':'back','secondary'):'')}
 ${m&&target!=='4-7'?btn('3D 解剖','dsBridge',target,'textbtn blue'):btn('3D 解剖','go','muscles/explore','textbtn blue')}
 ${others.map(k=>btn(atlas[k].name,hitBy(k)?'blFocus':'atlasPick',k,'textbtn blue')).join('')}</div></div>`
}
function autoIntro(s){
 const i=hitBy(s.key);if(!i)return '';
 const key=i[0],e=ex[s.id],id=s.id;
 if(!matchTone(i,s))return '位置参考 · 当前未标为主力';
 if(['abs','obliques','erectors','forearms','cuff'].includes(i[1])&&!['crunch','curl','cat','rotate','chin','facepull'].includes(id))return '稳定与控制 · 长度可能变化很小';
 if(id==='abduction'&&key==='3-1'||id==='crunch'&&key==='abs'||id==='adduction'&&key==='adductors')return 'cycle';
 if(roles[id]&&['8-0','0-3','0-2','0-1','2-5','2-4','3-0','3-4','3-5','3-6','3-7','6-0','6-1','5-0','5-2','1-5','1-4','1-3'].includes(key)&&!['wall','facepull','lateral','deltmachine','adduction','abduction','deadbug'].includes(id)&&!(i[1]==='traps'&&id==='pulldown')&&!(i[1]==='lats'&&id==='deadlift')&&!(i[1]==='hamstrings'&&['backsquat','squat','split'].includes(id)))return 'cycle';
 return matchTone(i,s)===2?'主要参与 · 看动作阶段说明':'协同参与 · 作用随关节角度变化'
}
function readout(s){return sideName(hitBy(s.key))+' · '+namedFor(s.key)}
function body(s){
 const e=ex[s.id],st=stages(s);
 const options=allIds().map(id=>'<option value="'+id+'" '+(s.id===id?'selected':'')+'>'+ex[id].name+'</option>').join('');
 return `<div class="blTop"><div class="blChoices">${quicks(s)}</div><label class="mxSelect"><select class="blSelect" aria-label="选择演示动作">${options}</select>${I('down',16)}</label></div>
 <div class="blGrid"><div class="blMap">
 <div class="mxSwitch blFilter">${['浅层','深层','叠看'].map((t,i)=>button(t,i,'blLayer',i===s.layer)).join('')}</div>
 <div class="blViews" role="group" aria-label="人体视角">${Object.entries(views).map(([v,label])=>button(label,v,'blView',viewOf(s)===v)).join('')}</div>
 <div class="blStage"><svg class="blSvg" role="img" aria-label="${getZone(s)[0]}肌肉分布，点肌肉显示名称，也可用下方菜单选择" viewBox="${box(s).join(' ')}"><image href="${assetUrl('assets/atlas.png')}" width="1254" height="1254" opacity=".92"/><g class="blColors">${layers(s)}</g><g class="blPointers">${labels(s)}</g></svg><output class="muscle-tip" hidden></output>
 <div class="blZoom">${btn('−','blZoom','-1','','aria-label="缩小"')}${btn(Math.round(s.scale*100)+'%','blZoom','0','blZoomVal','aria-label="复位视图"')}${btn('＋','blZoom','1','','aria-label="放大"')}</div></div>
 <div class="blKey"><i></i>浅层<i></i>深层投影<i></i><output class="blChosen" aria-live="polite">${readout(s)}</output></div>
 <div class="blParts">${Object.entries(zones).filter(([k])=>!Object.hasOwn(views,k)).map(([k,[title]])=>button(title,k,'blPart',k===s.part)).join('')}</div>
 <div class="blCompare">${menuContent(s)}</div></div>
 <div class="blRight"><div class="blExample"><div class="blFrame" aria-hidden="true">${motionSVG(e.id,s.t)}</div>
 <div class="blCaption"><b>${e.name}</b><span class="blTarget">${head(s)}</span><span class="blNow">${autoIntro(s)==='cycle'?(s.t<.5?'向心 · 受力缩短':'离心 · 受力拉长'):autoIntro(s)}</span></div></div>
 <div class="knTransport">${btn(I(s.playing?'pause':'play',17),'blPlay','','','aria-label="'+(s.playing?'暂停':'播放')+'"')}<input type="range" min="0" max="1000" value="${Math.round(s.t*1000)}" aria-label="动作进度" class="blTime">${btn(s.rate+'×','blSpeed','','','aria-label="切换速度"')}</div>
 <div class="blPhases">${[0,1].map(i=>button(st[i],i,'blJump',i===(s.t<.5?0:1))).join('')}</div>
 <p class="blCue">${st[s.t<.5?2:3]}</p>
 <div class="blSummary">${regionInfo(s)}</div></div></div>
 <div class="blFoot"><div><b>主要涉及</b>${chips(e.main,'strong')}</div>${e.assist.length?'<div><b>协同或稳定</b>'+chips(e.assist,'light')+'</div>':''}</div>
 <details class="blRead"><summary>怎样读这张图？</summary><p>切换正面或背面，点图查看肌肉名称。「叠看」中同一点若有多层，慢点两次可依次查看。可用双指、加减键放大，拖动查看局部。深层是按这张体表图估计的投影，选择「看局部与起止点」对照解剖原图。层次按局部相对位置简化。</p>
 <p>颜色深浅用于区分动作涉及区域。橙色只标当前查看的结构。白线提示部分纤维走向。两端白点靠近或分开只说明典型的缩短与拉长，无法表示实际长度、肌电大小或精确时序。单侧动作两侧合并显示。</p><p>动图仅用于理解动作。已有负荷限制时沿用原来的跟练安排。</p>
 ${link(e.sourceLabel,e.source)}　${link('OpenStax · 受力与长度','https://openstax.org/books/anatomy-and-physiology-2e/pages/10-4-nervous-system-control-of-muscle-tension')}　${btn('查动作要领','exercise',e.id,'textbtn blue')}</details>`
}


function paint(el,s){
 const k=s.t>=.5?1:0,st=stages(s),cycle=autoIntro(s);
 $('.blFrame',el).innerHTML=motionSVG(s.id,s.t);
 $('.blTime',el).value=Math.round(s.t*1000);
 const now=$('.blNow',el),msg=cycle==='cycle'?['向心 · 受力缩短','离心 · 受力拉长'][k]:cycle;
 if(now.textContent!==msg)now.textContent=msg;
 const title=$('.blTarget',el);if(title.textContent!==head(s))title.textContent=head(s);
 const cue=$('.blCue',el);if(cue.textContent!==st[k+2])cue.textContent=st[k+2];
 const b=$('[data-do="blPlay"]',el);
 if(b.dataset.state!==String(s.playing)){b.innerHTML=I(s.playing?'pause':'play',17);b.dataset.state=s.playing;b.setAttribute('aria-label',s.playing?'暂停':'播放')}
 for(const c of $$('.blPhases button',el)){const on=Number(c.dataset.id)===k;if(c.classList.contains('ison')!==on){c.classList.toggle('ison',on);c.setAttribute('aria-pressed',on)}}
 const shrink=cycle==='cycle'?.27*(1-Math.cos(s.t*2*Math.PI)):0;
 for(const fiber of $$('.blFiber',el)){
  const [x,y,a,b]=fiber.dataset.axis.split(',').map(Number),r=shrink/2;
  const m=x+(a-x)*r,n=y+(b-y)*r,u=a+(x-a)*r,v=b+(y-b)*r;
  const d='M'+m+' '+n+' L'+u+' '+v;
  for(const p of $$('path',fiber))p.setAttribute('d',d);
  $$('circle',fiber).forEach((c,i)=>{c.setAttribute('cx',i?u:m);c.setAttribute('cy',i?v:n);c.setAttribute('r',4.5/s.scale**.75)})
 }
}
function update(el,s,full=false){
 if(full){
  const scroll=$('.blChoices',el)?.scrollLeft||0;
  el.innerHTML=body(s);$('.blChoices',el).scrollLeft=scroll;
  const pick=$('.blChoices .ison',el);if(pick){const row=pick.parentNode;row.scrollLeft+=pick.getBoundingClientRect().left-row.getBoundingClientRect().left-(row.clientWidth-pick.clientWidth)/2}
 }else{
  $('.blColors',el).innerHTML=layers(s);
  $('.blPointers',el).innerHTML=labels(s);
  $('.blSummary',el).innerHTML=regionInfo(s);
  $('.blCompare',el).innerHTML=menuContent(s);
  $('.blChosen',el).textContent=readout(s);
  for(const b of $$('.blFilter button,.blParts button,.blViews button',el)){
   const on=b.dataset.id===String(b.dataset.do==='blView'?viewOf(s):b.dataset.do==='blPart'?s.part:s.layer);
   b.classList.toggle('ison',on);b.setAttribute('aria-pressed',on)
  }
 }
 adjust(el,s);paint(el,s)
}
function adjust(el,s){
 const svg=$('.blSvg',el),vb=box(s),[,x,y]=zones[s.part];
 s.dx=vb[0]-x+vb[2]/2;s.dy=vb[1]-y+vb[3]/2;
 svg.setAttribute('viewBox',vb.join(' '));
 svg.setAttribute('aria-label',getZone(s)[0]+'肌肉分布，点肌肉显示名称，也可用下方菜单选择');
 const stage=$('.blStage',el);
 stage.dataset.view=viewOf(s);
 musclePin.set(stage,s.pin);
 $('.blPointers',el).style.display=s.scale>1.2?'none':'';
 $('.blZoomVal',el).textContent=Math.round(s.scale*100)+'%';
 el.classList.toggle('blEnlarged',s.scale>1.01)
}
function zoom(el,s,v,x=.5,y=.5){
 const old=box(s);s.scale=Math.max(1,Math.min(v,viewOf(s)!=='local'?7:3.8));const cur=box(s);
 s.dx+=(old[2]-cur[2])*(x-.5);s.dy+=(old[3]-cur[3])*(y-.5);
 if(s.scale===1)s.dx=s.dy=0;
 adjust(el,s)
}
const hit=(el,k,pin=null)=>{
 const s=dataFor(el),a=hitBy(k);
 if(!a)return;
 if(viewSide(s)&&viewSide(s)!==a[2])Object.assign(s,{part:a[2]==='f'?'front':'rear',scale:1,dx:0,dy:0});
 s.key=k;s.pin=pin?{...pin,name:namedFor(k)}:null;
 if(!visible(a,s))s.layer=2;
 update(el,s)
};
actions.blFocus=(k,b)=>hit(elFor(b),k);
function bestKey(s){
 const candidates=(menu[s.part]?.split(' ')||extra.map(a=>a[0])).filter(k=>visible(hitBy(k),s));
 const best=movers(s);
 return candidates.includes(best)?best:candidates.find(k=>matchTone(hitBy(k),s)===2)||
  (candidates.includes(sites[s.part])?sites[s.part]:candidates[0])
}
function changePart(k,b,local=false){
 const s=dataFor(b);
 Object.assign(s,{part:k,pin:null,dx:0,dy:0,scale:1});
 if(local){
  s.local=k;
  s.key=sites[k];
  if(!visible(hitBy(s.key),s))s.layer=2
 }else if(!visible(hitBy(s.key),s))s.key=bestKey(s);
 update(elFor(b),s)
}
actions.blPart=(k,b)=>changePart(k,b,!Object.hasOwn(views,k));
actions.blView=(k,b)=>{
 const s=dataFor(b);
 if(k==='local'&&s.pin&&viewOf(s)!=='local'){
  // Retain the point the visitor chose, even when the exercise targets another region.
  const a=hitBy(s.key),y=s.pin.y;
  const part=Object.keys(menu).find(part=>menu[part].split(' ').includes(s.key))||
   (a[2]==='f'?(y>810?'calf':y>520?'leg':y>370&&a[1]!=='forearms'?'core':'chest'):
    (y>820?'calf':y>480&&a[1]!=='forearms'?'hip':'back'));
  const [,cx,cy]=zones[part];
  Object.assign(s,{part,local:part,scale:1.35,dx:s.pin.x-cx,dy:s.pin.y-cy});
  update(elFor(b),s);
  return
 }
 if(k==='local')return changePart(s.local,b,true);
 changePart(k,b)
};
actions.blLayer=(k,b)=>{
 const s=dataFor(b);s.layer=+k;s.pin=null;
 if(!visible(hitBy(s.key),s))s.key=bestKey(s);
 update(elFor(b),s)
};
actions.blZoom=(k,b)=>{const s=dataFor(b);zoom(elFor(b),s,+k?s.scale*1.38**Number(k):1)};
actions.blMove=(k,b)=>{const s=dataFor(b);setExercise(s,k);update(elFor(b),s,true)};
actions.blPlay=(k,b)=>{const s=dataFor(b);s.playing=!s.playing;paint(elFor(b),s)};
actions.blSpeed=(k,b)=>{const s=dataFor(b);s.rate=s.rate===1?.5:1;b.textContent=s.rate+'×'};
actions.blJump=(k,b)=>{const s=dataFor(b);s.t=+k?.86:.39;s.playing=false;paint(elFor(b),s)};
document.addEventListener('change',e=>{if(e.target.matches('.blSelect'))actions.blMove(e.target.value,e.target);if(e.target.matches('.blMuscle'))hit(elFor(e.target),e.target.value)});
document.addEventListener('input',e=>{const f=e.target;if(!f.matches('.blTime'))return;const s=dataFor(f);s.t=f.value/1000;s.playing=false;paint(elFor(f),s)});
const pt=new Map();let startP,distance,dragged=false;
const dist=()=>{const [a,b]=[...pt.values()];return Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))};
function relative(svg,e){
 const p=musclePin.point(svg,e),v=svg.viewBox.baseVal;
 return [(p.x-v.x)/v.width,(p.y-v.y)/v.height]
}
function pickAt(svg,e){
 const label=e.target.closest('.blTag');
 if(label)return label.dataset.region;
 const s=dataFor(svg),here=musclePin.point(svg,e);
 // Use actual paths under the pointer, regardless of which one was painted last.
 const keys=new Set(document.elementsFromPoint(e.clientX,e.clientY)
  .filter(n=>n.ownerSVGElement===svg).map(n=>n.closest('.blShape')?.dataset.region).filter(Boolean));
 const matches=extra.filter(a=>keys.has(a[0])).reverse().sort((a,b)=>(a[5]||0)-(b[5]||0));
 if(!matches.length)return null;
 const near=s.pin&&Math.hypot(s.pin.x-here.x,s.pin.y-here.y)*svg.getScreenCTM().a<7;
 const prev=near?matches.findIndex(a=>a[0]===s.key):-1;
 return matches[(prev+1)%matches.length][0]
}
document.addEventListener('pointerdown',e=>{
 const svg=e.target.closest('.blSvg');if(!svg)return;
 const pos={x:e.clientX,y:e.clientY};pt.set(e.pointerId,pos);svg.setPointerCapture(e.pointerId);
 if(pt.size===1){dragged=false;startP={...pos,hit:pickAt(svg,e),point:musclePin.point(svg,e)}}
 else{dragged=true;distance=dist()}
});
document.addEventListener('pointermove',e=>{
 const svg=e.target.closest('.blSvg');if(!svg||!pt.has(e.pointerId))return;
 const el=elFor(svg),s=dataFor(el),old=pt.get(e.pointerId);
 const p={x:e.clientX,y:e.clientY};pt.set(e.pointerId,p);
 if(pt.size>1){
  const d=dist(),[a,b]=[...pt.values()];zoom(el,s,s.scale*d/distance,...relative(svg,{clientX:(a.x+b.x)/2,clientY:(a.y+b.y)/2}));distance=d;return
 }
 if(Math.hypot(startP.x-p.x,startP.y-p.y)>5)dragged=true;
 if(!dragged||s.scale<=1)return;
 const unit=1/svg.getScreenCTM().a;
 s.dx-=(p.x-old.x)*unit;s.dy-=(p.y-old.y)*unit;adjust(el,s)
});
document.addEventListener('pointerup',e=>{if(!pt.delete(e.pointerId))return;const svg=e.target.closest('.blSvg');if(!svg||dragged)return;const el=elFor(svg);if(startP.hit)hit(el,startP.hit,startP.point);else{dataFor(el).pin=null;musclePin.set($('.blStage',el),null)}});
for(const name of ['pointercancel','lostpointercapture'])document.addEventListener(name,e=>pt.delete(e.pointerId));
document.addEventListener('dblclick',e=>{const svg=e.target.closest('.blSvg');if(!svg)return;const s=dataFor(svg);zoom(elFor(svg),s,s.scale>1?1:2,...relative(svg,e))});
document.addEventListener('wheel',e=>{
 const svg=e.target.closest('.blSvg');if(!svg||!e.ctrlKey)return;e.preventDefault();
 const s=dataFor(svg);zoom(elFor(svg),s,s.scale*Math.exp(-e.deltaY*.01),...relative(svg,e))
},{passive:false});
let last=0,live;
function frame(ts){
 requestAnimationFrame(frame);
 if(page!=='muscles'&&!panel.open||document.hidden||ts-last<42)return;
 const elapsed=Math.min(90,ts-last);last=ts;
 const el=$('.bl',panel.open?panel:$app);
 if(!el)return;
 const s=dataFor(el);
 if(live!==el){live=el;adjust(el,s);paint(el,s);return}
 if(!s.playing)return;
 const r=el.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0)return;
 s.t=(s.t+elapsed*s.rate/6400)%1;paint(el,s)
}
requestAnimationFrame(frame);
function openBody(s,part){
 Object.assign(s,{part,layer:0,key:sites[part],pin:null,dx:0,dy:0,scale:1})
}
function pageContent(){
 const hash=location.hash.split('/')[2]||'';
 if(hash&&hash!==lastLink&&Object.hasOwn(ex,hash))setExercise(currentLab,hash);
 if(hash!==lastLink&&['front','rear','all'].includes(hash))openBody(currentLab,hash);
 lastLink=hash;
 return '<section class="card mxCard blCard"><div class="bl">'+body(currentLab)+'</div></section>'
}
actions.blOpen=(k)=>{
 popup=start();const plan=k==='plan'?phaseItems().map(m=>m.id):[];
 const id=k==='plan'?plan.find(t=>fast.includes(t))||plan[0]:k;setExercise(popup,ex[id]?id:'row');
 if(k==='all')openBody(popup,'all');
 openPanel(()=>['动作与肌群分布','<div class="mx bl">'+body(popup)+'</div>','wide'])
};
return {pageContent,setup:e=>{atlas=e},regions:sections,plateAreas};
})();

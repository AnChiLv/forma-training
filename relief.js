'use strict';
// Professional demonstrations are linked to the source, never redrawn or mirrored.
// Dosage describes the original demonstration, not a universal prescription.
const Recovery=(()=>{
const sites={
 film:['剑桥大学医院 · 真人视频','https://www.cuh.nhs.uk/our-services/physiotherapy-outpatients/outpatient-physio-resources/resources/shoulder/seated-stretches/'],
 shoulder:['剑桥大学医院 · 肩关节图解','https://www.cuh.nhs.uk/patient-information/shoulder-range-of-movement-exercises-active/'],
 elbow:['剑桥大学医院 · 肘关节图解','https://www.cuh.nhs.uk/patient-information/elbow-range-of-movement-exercises/'],
 seated:['英国 NHS · 坐姿实拍','https://www.nhs.uk/live-well/exercise/sitting-exercises/'],
 back:['剑桥大学医院 · 腰背图解','https://www.cuh.nhs.uk/patient-information/back-mobility-exercises/'],
 upper:['UCSF 运动医学 · 原图第 1 页','https://sportsrehab.ucsf.edu/sites/g/files/tkssra10961/files/Upper%20Extremity%20Stretching%20Protocol.pdf#page=1'],
 lat:['UCSF 运动医学 · 原图第 2 页','https://sportsrehab.ucsf.edu/sites/g/files/tkssra10961/files/Upper%20Extremity%20Stretching%20Protocol.pdf#page=2'],
 mayoArm:['梅奥诊所 · 真人视频','https://www.mayoclinic.org/healthy-lifestyle/adult-health/multimedia/shoulder-stretches/vid-20084699'],
 mayo:['梅奥诊所 · 拉伸实拍','https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20546848'],
 michigan:['密歇根大学 · 拉伸图解','https://hr.umich.edu/benefits-wellness/health-well-being/mhealthy/faculty-staff-well-being/physical-activity/physical-activity-resources/physical-activity-educational-materials/stretching-flexibility'],
 wrist:['美国骨科医师学会 · 原图第 2 页','https://orthoinfo.aaos.org/globalassets/pdfs/a00790_therapeutic-exercise-program-for-epicondylitis_final.pdf#page=2'],
 nhs:['英国 NHS · 运动后拉伸实拍','https://www.nhs.uk/live-well/exercise/how-to-stretch-after-exercising/'],
 glute:['南蒂斯医院 · 实拍与视频','https://www.southtees.nhs.uk/resources/gluteal-stretch-in-sitting/'],
 hip:['剑桥大学医院 · 髋部图解','https://www.cuh.nhs.uk/patient-information/stretches-for-the-hip/'],
 oxford:['牛津大学医院 · 原图第 10 页','https://www.ouh.nhs.uk/media/ggzlylpj/73885padductor.pdf#page=10'],
 oxhip:['牛津大学医院 · 原图第 11 页','https://www.ouh.nhs.uk/media/ggzlylpj/73885padductor.pdf#page=11'],
 ankle:['英国 WWL 医院 · 原图第 1 页','https://www.wwl.nhs.uk/media/Services/MSK%20Physio/Exercise%20Programs/LEVEL%201%20ANKLE%20EXERCISES.pdf#page=1']
};
const films=['Q14tE13GNrs','GcPujVayIbI','IB-8SWyylME','Kvcc_DhFoeg'];
const moves={};
function add(key,title,kind,steps,cue,amount,source,section,hand=false){
 moves[key]={title,kind,steps:steps.split('|'),cue,amount,source,section,hand}
}
const gentle='原资料未固定次数，先在舒适范围试一次',video='跟随该段做一轮即可',short='原图示范每侧 15–20 秒',ucsf='原方案为每次 60 秒、3 组。仅供对照，无需照搬整套';
add('tilt','坐姿侧倾再微低头','牵伸','坐稳，双足踩实，双肩放松。|把耳朵轻轻靠向同侧肩膀，再稍稍向前低头。回正后换边。','留意对侧颈后到肩顶的轻微牵拉。下颌放松，不用手拉头。','视频每侧约 5 秒','film',[0,63,92]);
add('turn','坐姿左右转头','活动','坐直，眼睛平视，肩膀朝前。|头慢慢转向一侧，在舒服的位置停留，回正再换边。','只让颈部转动。出现头晕、放射痛立即停止。','视频每侧约 5 秒','film',[0,36,63]);
add('nod','坐姿轻低头','牵伸','坐在稳固的椅子前半部，膝盖下方是双足。|头慢慢前倾，颈后刚出现牵拉感就停。保持呼吸，缓慢回正。','不用追求下巴贴胸，也别用手压头。',video,'film',[0,25,36]);
add('reach','坐姿向前环抱','牵伸','坐稳，想象腿上放着一个大球。|双臂绕向前方，肩胛自然分开。放松颈部和下巴，呼吸后坐直。','牵拉感应在两侧肩胛骨之间。别耸肩，也不用锁住双手。',video,'film',[1,38,60]);
add('cross','横臂过胸','牵伸','坐直，让一侧上臂横过胸前。|用另一只手轻托肘部，温和地向对侧带。缓慢放下后换边。','应感觉到肩后侧。身体别跟着旋转，肩前夹痛就停。',video,'film',[1,7,38],true);
add('open','坐姿展臂开胸','牵伸','从放松的坐姿慢慢坐直。|两臂向外旋开，胸前轻轻展开，保持呼吸再放松。','感受胸前展开，避免挺腰、耸肩。','视频停留约 5 秒','film',[1,60,76]);
add('twist','交臂坐姿转体','活动','坐直，双脚平放，双臂交叉，手轻搭肩。|让骨盆保持朝前，胸廓缓慢转向一侧，再回到正中换边。','以胸背部舒适活动为准，不用手拉身体。','原图每侧 5 秒，重复 5 次','seated','Upper-body twist');
add('rotate','肘贴身肩外旋','活动','坐直，屈肘约 90 度，上臂自然贴近躯干。|上臂不离开身侧，两前臂从正前方向外打开，再缓慢收回。','动作来自肩关节，手腕保持自然，避免甩手或夹背借力。',gentle,'shoulder','双肘屈曲，前臂向外的插图');
add('armBack','站姿手臂后伸','活动','站直，一臂自然垂在身侧。|保持身体不前倾，将手臂缓缓向身后抬一点，再放下。','肩前侧有轻微伸展就够了。避免压腕或用另一只手扳。',gentle,'shoulder','单臂向后斜伸的插图');
add('pec','扶门框打开胸前','牵伸','两上臂抬到约肩高，前臂贴在门框两侧。|向门内小步迈进，感到胸前温和牵拉后退回。','身体整体向前。肩前顶住、手麻或手臂疼就停。',ucsf,'upper','Pectoralis Stretch',true);
add('table','站姿扶桌伸展背阔肌','牵伸','面对稳固桌面，双臂向前放在桌上。|从髋部向前折叠，胸口缓慢下沉，再站直。','留意腋下至背部外侧。避免把腰往下压，肩前夹痛时停止。',ucsf,'lat','Latissimus Dorsi Stretch · 站姿变式',true);
add('kneel','跪姿前伸下沉','牵伸','跪在垫子上，双臂向前伸出去。|头和胸口慢慢向地面靠近，背侧有轻微牵拉就停，再缓慢回到起点。','膝盖、手腕不能受力或抬臂不舒适时，跳过这个姿势。',ucsf,'lat','Latissimus Dorsi Stretch · 跪姿',true);
add('biceps','身后伸臂','牵伸','站直，双臂在身后伸直，手指轻轻交扣。|双手慢慢向后上方抬一点，再回到自然位置。','上臂前侧轻微牵拉即可。肩前不适或手腕受限就跳过。','图解为 20–30 秒','michigan','Arms: Biceps',true);
add('triceps','过顶屈肘','牵伸','抬起一只手臂，屈肘使前臂落到头后。|另一手轻扶弯曲的肘部，让上臂后侧出现轻微伸展，再换边。','别压颈或拱腰。肩部抬高受限时改选屈伸肘。','视频示范每侧 15–30 秒','mayoArm','肩部拉伸视频的第二个动作',true);
add('elbow','无负重屈伸肘','活动','站立，手臂放松靠近身体。|慢慢屈肘，随后主动伸直，往返时手掌自然放松。','不锁死肘关节，不用另一只手顶到极限。',gentle,'elbow','Elbow flexion and extension · 站姿');
add('palm','掌心向前伸腕','牵伸','向前伸臂，肘不锁死。掌心朝前，指尖向上。|另一手轻贴掌面，温和地向身体方向带一点，放松后换侧。','前臂掌侧轻轻拉开。有腕伤或手麻时跳过。','康复图示为每次 15 秒，具体用量遵医嘱','wrist','1. Wrist Extension Stretch',true);
add('down','指尖向下屈腕','牵伸','伸臂，掌心向下，手腕放松使指尖朝下。|用另一只手把手轻轻带向身体，感到前臂外侧拉伸即停。','肘保持自然。腕部有损伤、疼痛或麻木时跳过。','康复图示为每次 15 秒，具体用量遵医嘱','wrist','2. Wrist Flexion Stretch',true);
add('side','坐姿侧屈','牵伸','坐稳，放松肩颈。|躯干向一侧略倾，呼吸，慢慢回正，再换另一边。','对侧腰背轻微伸展即可。两边不必追求相同幅度。',video,'film',[2,6,38]);
add('fold','坐姿放松前倾','活动','稳坐椅面稍靠前的位置。|躯干缓慢向前放松，双手沿小腿向下滑，舒适停留后慢慢坐直。','双手不用撑住身体。弯腰诱发腰腿不适就跳过。',video,'film',[2,38,57]);
add('roll','仰卧屈膝左右摆','活动','仰卧屈双膝，双膝靠拢，足底放稳。|保持上背贴稳地面，双膝一起小幅向两侧缓慢摆动。','让骨盆自然跟随，不把膝盖硬压向地面。',gentle,'back','3. Knee rolls');
add('pelvis','仰卧骨盆前后倾','活动','仰卧，双膝弯曲。|轻轻卷起尾骨，使腰背靠近地面。再反向转动骨盆，让腰部微微离开地面。','幅度小，正常呼吸，臀部不需要抬高。',gentle,'back','7. Pelvic tilts');
add('glute','坐姿四字伸展','牵伸','坐在稳固的椅子上，把一侧脚踝放在对侧膝上，用手轻稳脚踝。|上身坐直，从髋部向前倾，感觉到臀部牵拉再回正。','不要往下压膝盖。髋前、膝盖出现夹痛就停止。',gentle,'glute','Fig A–C',true);
add('figure','仰卧四字伸展','牵伸','仰卧屈膝，一侧脚踝搭在另一侧大腿上。|双手环住下方的大腿，把它轻带向胸口，慢慢放开再换边。','感受上方腿的臀部，膝关节保持舒适。',short,'nhs','Buttock stretch',true);
add('across','坐姿交腿靠向对侧肩','牵伸','在地垫上坐直，一腿伸直，另一腿弯曲跨过它。|将弯曲的膝盖轻轻带向对侧肩，感到臀部牵拉后慢慢松开。','不要用力拧腰或扭膝。这个动作不能诊断梨状肌问题。',gentle,'hip','4. Piriformis stretch',true);
add('hip','半跪髋前伸展','牵伸','要拉的一侧膝下垫软垫，另一腿向前踩稳。|躯干直立，骨盆缓慢前移，让后侧腿的髋前方有牵拉感，再换侧。','不向后仰。跪姿疼痛或无法稳定起身时跳过。','原方案为 30–60 秒，量力而行','oxhip','Hip flexor stretch');
add('inner','站姿宽距侧移','牵伸','两脚比肩略宽，脚尖朝前，双脚踩实。|屈一边膝盖，重心慢慢移向它，另一条腿保持伸展，回正再换边。','牵拉在较直那条腿的大腿内侧。不要弹振或压得过低。','原康复图示为 30–60 秒，量力而行','oxford','Adductor stretch');
add('butterfly','坐姿足底相对','牵伸','坐在垫子上，背部舒展，屈膝，双脚脚底相贴。|双手扶住双脚，让膝盖自然向两侧下沉。','应在大腿内侧有轻微牵拉，不用肘压膝。','原图示范 15–20 秒','nhs','Inner thigh stretch',true);
add('backleg','坐姿伸膝折髋','牵伸','坐稳，一腿放到前方，膝盖舒适地伸直。|放松肩颈，从髋部略向前倾。坐回直立，再换侧。','大腿后侧有轻拉即可，不用低头去够脚。',video,'film',[2,57,92]);
add('raise','仰卧直腿上抬','牵伸','仰卧，一腿屈膝踩地，另一腿上抬。|双手扶住抬起腿靠近膝部的小腿，伸直这条腿，慢慢向身体靠近，再换侧。','避免直接推压膝关节。出现电击感或麻木时停止。',short,'nhs','Hamstring stretch',true);
add('standing','站姿重心后移','牵伸','前后脚站稳，前腿伸直，将手轻放在后腿的大腿上。|重心移向后脚，感受前腿后侧的牵拉，再回到起点。','保持平衡，不把重量压在手上。',gentle,'hip','5. Hamstring stretch');
add('quad','侧卧屈膝拉大腿前侧','牵伸','侧卧，弯曲上方腿，用手轻握脚背。|双膝靠拢，慢慢把脚跟带向同侧臀部，再放松换边。','感受前侧大腿，避免腰向前拱。屈膝疼痛就跳过。',short,'nhs','Thigh stretch',true);
add('knee','坐姿收脚屈膝','活动','坐稳，把一只脚慢慢往椅子下方收。|在舒适范围内弯曲膝盖，再放回起点，左右交替。','目的是活动膝关节。没有牵拉感也没关系。',video,'film',[3,6,32]);
add('calf','坐姿伸膝勾脚','牵伸','坐稳，一腿向前伸直。|把脚尖缓缓勾向自己，肩背放松，再换另一侧。','感受小腿后侧，不要憋气或用手拉脚。',video,'film',[3,32,62]);
add('wallCalf','站姿直膝压跟','牵伸','双脚前后分开，前膝略屈。|保持后腿伸直，脚跟向地面落，身体略前移，回正换边。','小腿后侧应有轻微伸展。需要手撑才能站稳时改坐姿。',short,'nhs','Calf stretch');
add('bent','扶墙屈膝压跟','牵伸','面朝墙站稳，前后脚朝前。|前膝弯曲，后脚跟不抬，后膝也略微弯曲，让重心小幅前移。','脚跟不离地，跟腱疼痛时停止。','原图每侧约 30 秒','mayo','Calf stretch · 屈后膝变式',true);
add('pump','脚踝上下活动','活动','坐下，把小腿放在支撑面上，脚踝放松。|在无痛范围内，脚尖先勾向身体，再向前下方伸展。','主要由踝关节活动，避免用力蜷脚趾。',gentle,'ankle','Ankle pumps');
add('circle','坐姿踝关节画圈','活动','坐稳，放松小腿。|脚踝沿一个方向缓慢画小圈，再反向重复。','只在无痛范围里转，不追求大幅度。','图示为每方向数次','ankle','Ankle circles');
// Region choices are navigation aids. They do not imply selective release of a single muscle.
const regions={
 tilt:['肩顶与颈侧','4-1 4-3 4-0 4-4','tilt turn nod','手不要压头，颈部和锁骨附近不做深压。'],
 turn:['颈后与枕下','4-2 4-5 4-6 4-7','nod turn tilt','枕下和颈椎深层不适合按图找点。保持小幅度，避免绕颈。'],
 scap:['肩胛骨之间','0-0 8-0 8-1 0-2 0-3','reach twist open','肩胛间有牵拉感可选环抱。坐久后想活动上背可选转体。'],
 shoulder:['肩后侧与肩袖','0-1 1-0 1-1 1-2 7-0','cross rotate reach','横臂针对肩后侧，外旋用来轻柔活动肩关节。避免把痛侧肩硬拉过胸。'],
 lat:['背阔肌与背外侧','2-5 1-3','table kneel side reach','扶桌与跪姿是同一伸展的两种体位。坐姿侧屈和环抱用于活动邻近的腰背与肩胛。'],
 chest:['胸前与肩前侧','0-4 2-4','open pec armBack','从坐姿开胸开始。若肩前有卡压感，避免继续向后伸。'],
 rib:['胸廓与肋侧','0-5','twist side reach','转动或侧倾胸廓可活动躯干侧面。不要用力压肋骨或腋窝。'],
 biceps:['上臂前侧','5-0 5-1 5-2','biceps elbow armBack','二头肌跨肩和肘，肱肌只跨肘。如果不舒服，选不负重的肘部活动。'],
 triceps:['上臂后侧','1-4 1-5','triceps elbow reach','过顶姿势需要能舒适举臂。屈伸肘可在肩膀放松时完成。'],
 wrist:['前臂','', 'palm down','前臂掌侧与背侧选择的方向相反。存在腕伤或手麻时请跳过。'],
 core:['腹壁与腰侧','2-0 2-1 2-2 2-3','side twist pelvis','呼吸自然，选侧屈或转体活动躯干，无需直接按压腹部深层。'],
 back:['腰背','3-10','side roll fold pelvis','并非人人都适合弯腰。可先选仰卧摆膝或坐姿侧屈。'],
 glute:['臀部与髋后侧','3-0 3-1 3-2 3-3','glute figure across roll pelvis','四字伸展侧重臀后侧。腰髋联动也可选仰卧摆膝或骨盆前后倾。'],
 hip:['髋前侧','3-8 3-9','hip pelvis knee','半跪姿可牵伸髋前，骨盆前后倾适合先探索活动范围。不要向腹股沟深压。'],
 inner:['大腿内侧','3-11 3-12 3-13','inner butterfly roll','想站着拉内侧可侧移重心，想坐下可选足底相对。仰卧摆膝用于轻柔活动髋部。'],
 knee:['大腿前侧','3-5 3-6 3-7','quad knee hip','侧卧适合舒适屈膝的人。坐姿收脚较轻，半跪更偏髋前侧。'],
 ham:['大腿后侧','3-4','backleg raise standing','先选坐姿折髋。若感觉从腰部一路放射到小腿，别继续拉。'],
 pop:['膝后侧','6-5','knee backleg pump','膝窝不做深压。优先用坐姿屈伸膝，避免用力顶直。'],
 calf:['小腿后侧','6-0 6-1','calf wallCalf bent pump','坐姿适合不便久站时。直膝和微屈膝是不同的站姿变式。'],
 ankle:['小腿前外侧与踝','6-2 6-3 6-4','pump circle calf','从无痛的小幅勾脚、绷脚或踝关节画圈开始。']
};
const byId={};
for(const [reg,[,ids]] of Object.entries(regions))for(const k of ids.split(' ').filter(Boolean))byId[k]=reg;
let atlas={};
const timer=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
const player=(item)=>{
 const [i,start,end]=item.section;
 return `<div class="rcMovie"><div class="rcLoad">${btn(I('play',17)+' 看真人示范 · '+timer(start)+'–'+timer(end),'rcVideo',[i,start,end].join(','),'primary full')}</div>
 <div class="rcLinks">${link('剑桥大学医院 · 原文及字幕',sites.film[1])}${link('从 '+timer(start)+' 看原片','https://www.youtube.com/watch?v='+films[i]+'&t='+start+'s')}</div></div>`
};
actions.rcVideo=(id,button)=>{
 const [i,a,b]=id.split(',').map(Number);
 if(!films[i]||!(b>a&&a>=0))return;
 const el=button.closest('.rcLoad'),frame=document.createElement('iframe');
 frame.title='剑桥大学医院物理治疗示范，从 '+timer(a)+' 开始';
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.src='https://www.youtube-nocookie.com/embed/'+films[i]+'?start='+a+'&end='+b+'&playsinline=1&rel=0';
 frame.allowFullscreen=true;
 el.replaceChildren(frame)
};
function list(reg,guard=limited){
 const ids=regions[reg][2].split(' ').filter(k=>!guard||!moves[k].hand);
 // With a wrist restriction use only nearby joint movement. Never offer loaded wrist work.
 if(guard&&reg==='wrist')return ['elbow','armBack'];
 return ids.slice(0,3)
}
function card(id,n){
 const item=moves[id],film=item.source==='film';
 return `<article class="rcCard" data-method="${id}"><div class="rcTitle"><b>${n+1}　${item.title}</b><span>${item.kind}</span></div>
 <ol>${item.steps.map(step=>'<li>'+step+'</li>').join('')}</ol><p class="rcFeel">${item.cue}</p>
 <div class="rcDose">${item.amount}</div>
 ${film?player(item):'<div class="rcSource">'+link(...sites[item.source])+'<span>'+item.section+'</span></div>'}</article>`
}
function body(reg){
 const ids=list(reg),hasVideo=ids.some(id=>moves[id].source==='film'),restricted=limited&&regions[reg][2].split(' ').some(k=>moves[k].hand);
 const note=restricted?({wrist:'已隐藏腕部牵伸。以下只用于放松邻近的肩肘，不活动伤处，也不替代康复。',glute:'已隐藏需要扶握腿部的姿势。以下仅为轻柔的腰髋活动。',inner:'选不需抓握的侧移或仰卧摆膝。后者用于活动髋部。',lat:'已隐藏手撑或负重动作。以下为上背和体侧活动，避免强行伸展背阔肌。',biceps:'用屈伸肘或轻微肩后伸活动上臂前侧。'}[reg]||'当前档案已过滤需要抓握、手撑或手部施力的示范。选择舒适的活动即可。'):regions[reg][3];
 return `<div class="rcBody"><div class="rcIntro"><b>${regions[reg][0]} · 任选一种</b><p>${note}</p></div>
 <p class="rcStop">轻微牵拉即可。出现疼痛、麻木、头晕或无力就停止。${['calf','ankle','pop'].includes(reg)?'单侧小腿新发肿痛、发热先就医。'+link('NHS 警示','https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/'):''}</p>
 ${ids.map(card).join('')}
 <p class="rcFine">中文步骤是资料摘要，选择建议由 Forma 整理。医院给出的康复用量仅作参考，活动关节不等于单独松解某块深层肌肉。${hasVideo?'点按钮后才连接 YouTube。视频无法加载时可直接阅读上方步骤或医院文字稿。':''}</p></div>`
}
actions.knRelax=id=>{if(byId[id])openPanel(()=>[atlas[id].name+' · 放松方法',body(byId[id]),'narrow'])};
actions.knArea=reg=>{if(Object.hasOwn(regions,reg))openPanel(()=>[regions[reg][0]+' · 放松方法',body(reg),'narrow'])};
function guide(){
 return `<div class="knHub"><h2>按部位找放松方法</h2><p>先选紧的地方，再选一种舒服的姿势。每个部位有两到三种选择，附医院或大学的实拍、视频或图解。</p>
 <div class="knOptions">${Object.entries(regions).map(([r,[n]])=>{
  const ids=list(r);return btn('<b>'+n+'</b><span>'+moves[ids[0]].title+' '+I('next',14)+'</span>','knArea',r)
 }).join('')}</div>
 <p class="mxSmall">训练后可以按需拉伸。现有研究尚未显示拉伸比被动休息更能缓解延迟性酸痛或恢复力量，证据有限。${link('Afonso 等 · 2021 系统综述','https://pubmed.ncbi.nlm.nih.gov/34025459/')}</p></div>`
}
const planAreas={P:['chest','shoulder','triceps','core'],L:['lat','scap','shoulder','tilt'],D:['knee','ham','glute','calf'],X:['core','glute','back'],S:['tilt','scap','hip']};
function choices(code){
 const set=planAreas[code];if(!set)return '';
 const zones=limited&&code==='P'?['core','scap','shoulder']:set;
 return '<div class="rcPlan"><b>练后放松 · 按需选择</b><div>'+zones.map(k=>btn(regions[k][0],'knArea',k,'softbtn')).join('')+'</div></div>'
}
function walk(m){
 return '<div class="rcWalk"><b>逐步慢走　'+esc(m.reps)+'</b><p>'+esc(m.cue||'逐渐放慢步伐，保持自然呼吸。')+'</p>'+link('美国心脏协会 · 运动后减速','https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/warm-up-cool-down')+'</div>'
}
return {setup:a=>{atlas=a},byId,guide,choices,walk,regions,moves,sites,list}
})();

// Anatomical regions approximated on our own front and back plate (1254 × 1254).
// Each half is reflected across its own body midline. Deep muscles are projections.
(() => {
const muscles = {
  chest:['胸大肌','Pectoralis major','上肢','使上臂向胸前靠拢、内收和内旋。推起哑铃时，上臂朝身体中线靠拢。'],
  frontdelt:['三角肌前束','Anterior deltoid','上肢','帮助上臂向前抬起，推胸时也会参与。'],
  sidedelt:['三角肌中束','Middle deltoid','上肢','帮助上臂向侧面抬起，侧平举时由肘带动手臂。'],
  reardelt:['三角肌后束','Posterior deltoid','上肢','帮助上臂向后伸、水平外展，划船时协同发力。'],
  biceps:['肱二头肌','Biceps brachii','上肢','屈肘和前臂旋后，也就是让手掌转向上方。弯举和拉类动作都会用到。'],
  triceps:['肱三头肌','Triceps brachii','上肢','主要负责伸肘。将绳索往下推、把哑铃推离胸口时都会参与。'],
  forearms:['前臂肌群','Forearm muscles','上肢','协助手指抓握、手腕稳定和前臂旋转。图中合并显示屈肌群与伸肌群。'],
  neck:['颈部肌群','Cervical muscles','肩背','共同控制头颈的位置和运动。轻收下巴练习的是细微控制，无需用力后仰。图示为颈部区域。'],
  traps:['斜方肌','Trapezius','肩背','上、中、下部纤维分工不同，参与肩胛骨的上旋、后缩和升降。抬手时要允许肩胛自然转动。'],
  rhomboids:['菱形肌','Rhomboids','肩背','位于斜方肌深面，连接脊柱和肩胛骨内侧缘，参与肩胛后缩与下旋。显示大致投影。'],
  lats:['背阔肌','Latissimus dorsi','肩背','帮助上臂内收、后伸和内旋。下拉时想象把手肘带向身体两侧。'],
  cuff:['肩袖肌群','Rotator cuff','肩背','由冈上肌、冈下肌、小圆肌、肩胛下肌组成，参与肩关节旋转和动态稳定。仅标后侧近似区域。'],
  serratus:['前锯肌','Serratus anterior','肩背','帮助肩胛贴近胸廓、向前滑动并上旋。推离高台和靠墙上滑时都可参与。'],
  abs:['腹直肌','Rectus abdominis','核心','参与躯干屈曲。在死虫式中与其他腹肌一起抵抗腰部过度伸展。'],
  obliques:['腹斜肌','Obliques','核心','内、外腹斜肌帮助躯干旋转、侧屈和抵抗旋转。鸟狗式要求在伸手时保持躯干稳定。'],
  erectors:['竖脊肌','Erector spinae','核心','沿脊柱两侧分布，参与伸展和稳定躯干。硬拉时帮助躯干抵抗向前弯曲的力。图示腰背段。'],
  glutes:['臀大肌','Gluteus maximus','下肢','主要负责伸髋和协助髋外旋。臀桥和深蹲起身时，靠髋部伸展完成动作。'],
  glutemed:['臀中肌','Gluteus medius','下肢','主要参与髋外展，单脚承重时帮助控制骨盆侧倾。图示为臀部外上方投影。'],
  quads:['股四头肌','Quadriceps femoris','下肢','包括股直肌、股外侧肌、股内侧肌和股中间肌，主要负责伸膝。深蹲下放时也在控制屈膝。'],
  hamstrings:['腘绳肌','Hamstrings','下肢','大腿后侧肌群，参与屈膝，多数也参与伸髋。罗马尼亚硬拉时，髋向后移会让它们在负荷下拉长。'],
  adductors:['大腿内收肌群','Hip adductors','下肢','帮助大腿向身体中线靠拢。其中大收肌部分纤维也可在深蹲起身时协助伸髋。'],
  calves:['小腿三头肌','Gastrocnemius & soleus','下肢','腓肠肌与比目鱼肌共同使脚掌向下蹬，提踵时带动脚跟上抬。'],
  hipflexors:['髋屈肌群','Hip flexors','下肢','髂腰肌、股直肌等参与把大腿向躯干抬起。髂腰肌位置较深，图示为髋前方的大致区域。']
};
const front = {
  neck:'M312 129 Q352 156 392 129 L392 163 Q383 188 393 205 L357 215 L348 215 L311 206 Q317 184 312 163Z',
  traps:'M251 204 Q298 180 311 165 L310 204 L307 207Z',
  chest:'M225 285 Q250 253 277 217 C286 212 334 214 342 225 Q351 242 349 292 C348 321 313 326 287 328 Q252 327 225 285Z',
  frontdelt:'M196 315 C199 255 226 221 251 210 L278 216 C247 243 221 278 196 315Z',
  sidedelt:'M188 331 C170 295 172 252 203 223 Q215 211 248 209 C213 229 201 263 194 316Z',
  biceps:'M179 425 C166 374 190 312 225 287 C245 320 216 403 179 425Z',
  triceps:'M166 387 Q163 335 178 314 L186 335 Q175 352 166 387Z M230 292 Q244 327 235 357 L211 402 Q237 336 230 292Z',
  forearms:'M165 388 Q168 417 179 430 L209 409 C205 500 174 493 148 574 L110 564 C125 508 113 463 165 388Z',
  serratus:'M243 314 Q255 329 280 329 L294 385 Q273 346 262 350 L271 365 L257 360 L267 378 L253 373 Q245 360 243 314Z',
  abs:'M300 330 L346 319 Q352 330 351 357 L351 556 Q326 553 318 535 C304 490 306 399 300 330Z',
  obliques:'M245 353 Q263 372 275 342 L300 331 Q308 431 317 532 L257 490 Q262 441 245 353Z',
  hipflexors:'M274 510 Q294 536 306 546 L341 614 Q319 598 308 588 Q282 563 274 510Z',
  quads:'M270 512 C261 575 205 616 225 725 Q231 772 264 797 Q270 776 273 745 Q277 780 295 810 Q314 839 327 785 Q340 704 276 529 C278 587 255 583 270 512Z',
  adductors:'M283 550 Q300 579 343 606 Q356 659 334 743 Q320 642 283 550Z'
};
const back = {
  neck:'M855 99 Q899 142 944 99 L940 166 L900 189 L858 166Z',
  traps:'M899 114 C886 169 852 168 797 204 Q801 211 831 226 C854 232 857 287 883 337 L898 402Z',
  reardelt:'M740 300 Q752 243 802 217 Q828 224 834 237 L798 260 Q760 280 740 300Z',
  sidedelt:'M728 309 C712 250 748 213 789 208 L801 215 C771 224 740 268 737 301Z',
  cuff:'M772 279 L834 240 L857 300 Q835 313 806 306 C788 302 781 294 772 279Z',
  rhomboids:'M842 248 Q863 261 895 223 L895 298 Q882 311 868 316Z',
  triceps:'M716 389 C707 330 729 300 773 280 Q806 345 757 413 L748 430 Q727 443 716 389Z',
  forearms:'M713 388 Q720 428 723 446 L757 420 C747 510 730 490 698 575 L659 562 Q670 534 674 483 Q681 430 713 388Z',
  lats:'M781 302 Q812 321 865 302 Q886 343 896 417 L879 492 Q868 481 848 479 C836 430 781 389 781 302Z',
  erectors:'M856 390 Q881 407 899 393 L899 523 Q884 504 864 492Z',
  obliques:'M809 414 Q836 443 848 480 Q823 474 805 489Z',
  glutes:'M799 516 Q822 461 877 508 C899 527 907 554 897 600 Q887 630 840 636 Q814 638 798 663 C806 618 785 568 799 516Z',
  glutemed:'M791 536 Q800 462 862 496 C815 497 804 540 795 578Z',
  hamstrings:'M791 666 Q813 634 877 628 Q896 705 868 808 L855 853 L825 813 L789 857 Q776 773 791 666Z',
  adductors:'M875 631 L895 617 L881 728 Q885 688 875 631Z',
  calves:'M789 866 L822 814 L851 869 C858 911 879 963 844 1002 L820 1074 L795 1003 C758 979 760 915 789 866Z'
};
let uid=0;
function anatomy(main=[],assist=[],opts={}){
 const prefix='plate'+(++uid);
 const half=(regions,axis)=>Object.entries(regions).map(([id,shape])=>{
   let tone=main.includes(id)?'prime':assist.includes(id)?'also':'';
   const clone=id==='neck'?'':`<path transform="translate(${axis*2} 0) scale(-1 1)" d="${shape}"/>`;
   return `<g class="zone ${tone}" pointer-events="none"><path d="${shape}"/>${clone}</g>`;
 }).join('');
 const caption=opts.small?'':'<div class="plate-caption"><div class="sides"><span>正面</span><span>背面</span></div><button type="button" class="plate-pick" hidden></button></div>';
 return `<div class="plate ${opts.small?'mini':''}" data-plate="${prefix}"><img src="${assetUrl('assets/atlas.png')}" alt="全身肌群体表示意，左侧正面，右侧背面" width="1254" height="1254"><svg viewBox="0 0 1254 1254" role="group" aria-label="点正面或背面的肌肉查看名称">${half(front,351.5)}${half(back,899.5)}${BodyLab.plateAreas(main,assist)}</svg><output class="muscle-tip" hidden></output></div>${caption}`;
}
// Store the point in the drawing's coordinates so the caption follows zoom, pan and resize.
function point(svg,e){
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
 return {x:p.x,y:p.y}
}
function show(host,pin){
 const tip=host.querySelector('output.muscle-tip'),svg=host.querySelector('svg');
 if(!pin||!svg.getScreenCTM()){tip.hidden=true;return}
 const r=host.getBoundingClientRect(),screen=new DOMPoint(pin.x,pin.y).matrixTransform(svg.getScreenCTM());
 const x=screen.x-r.left-host.clientLeft,y=screen.y-r.top-host.clientTop;
 if(x<0||y<0||x>host.clientWidth||y>host.clientHeight){tip.hidden=true;return}
 if(tip.textContent!==pin.name)tip.textContent=pin.name;
 tip.hidden=false;
 const half=tip.offsetWidth/2,cx=Math.max(half+4,Math.min(host.clientWidth-half-4,x));
 const below=y<tip.offsetHeight+18;
 tip.style.left=cx+'px';tip.style.top=(below?y+11:y-11)+'px';
 tip.style.setProperty('--anchor',(x-cx)+'px');
 tip.classList.toggle('below',below);
}
const pins=new WeakMap();
function set(host,pin){
 if(pin)pins.set(host,pin);else pins.delete(host);
 show(host,pin)
}
function restore(host){show(host,pins.get(host))}
window.addEventListener('resize',()=>document.querySelectorAll('.plate,.blStage').forEach(restore));
window.musclePin={point,set,show,restore};
window.MUSCLES=muscles;
window.anatomy=anatomy;
window.bodyRegions={front,back};
})();

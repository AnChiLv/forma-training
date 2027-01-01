'use strict';
const paths={
  cube:'M12 2 3.5 6.75v10.5L12 22l8.5-4.75V6.75L12 2Zm0 10L3.5 6.75M12 12l8.5-5.25M12 12v10M7.75 4.4l8.5 5.2v3.15',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5L16 13',
  plan:'M3 5h6l2 3h10v11H3z',
  body:'M9.4 5a2.6 2.6 0 1 0 5.2 0 2.6 2.6 0 1 0-5.2 0ZM3 9l9 2 9-2m-9 2v4m-5 6 5-6 5 6',
  book:'M12 6C9 3 4 4 2 4.8v14C5 18 9 18 12 20c3-2 7-2 10-1.2v-14C20 4 15 3 12 6Zm0 0v14',
  grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  trend:'M3 3v17h18M6 14l5-5 4 3 6-7m-5 0h5v5',
  prev:'m14.5 6-6 6 6 6',next:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',arrow:'M4 12h16m-7-7 7 7-7 7',
  swap:'M3 7h16m-4-4 4 4-4 4m6 6H5m4-4-4 4 4 4',
  sliders:'M3 7h5m4 0h9M3 17h10m4 0h4M8 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0zm5 10a2 2 0 1 1 4 0 2 2 0 1 1-4 0z',
  dumbbell:'m6 4-2 2 4 4 2-2zm-4 5 6 6m8-6 6 6m-8 1 2-2 4 4-2 2zM9 9l6 6',
  weight:'m6 3 3 3-6 6-2-2M4 4l2 2M15 18l3 3 4-4-3-3zM8 8l8 8M5 11l-2-2 6-6 2 2zM13 19l6-6 2 2-6 6z',
  gym:'m6 10 8 8m-6-10 8 8M7 4l-4 4 3 3 4-4zM17 14l-4 4 3 3 4-4zM3 4l-2 2 2 2 2-2zm18 14-2 2 2 2 2-2z',
  ball:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM5 5l14 14M5 19 19 5M2 11c6 0 11 5 11 11M11 2c0 6 5 11 11 11',
  moon:'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
  leaf:'M21 3C16 7 5 2 4 13c-.5 8 11 10 15 2 2-4 2-8 2-12ZM3 21l11-11',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  play:'M7 4v16l13-8z',pause:'M8 5v14M16 5v14',plus:'M12 4v16M4 12h16',minus:'M4 12h16',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  check:'m4 12 5 5L20 6',close:'M6 6l12 12m0-12L6 18',
  timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM9 2h6M12 14l3-4m3-2 2-2',
  person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
  shield:'m12 2 8 3v7c0 4-4 8-8 10-4-2-8-6-8-10V5zM8.5 12l2.5 2.5 5-5',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.5',
  heart:'M3 12h5l2-6 4 12 2-6h5',
  search:'M16 16l5 5m-3-11a8 8 0 1 1-16 0 8 8 0 1 1 16 0Z',
  external:'M10 5H4v15h15v-6M13 4h7v7m0-7L10 14',
  file:'M14 2H5v20h14V7l-5-5Zm0 0v6h5M9 12h6m-6 4h4',
  save:'M5 16v4h14v-4M12 3v13m-5-5 5 5 5-5',
  bookmark:'M6 21V4h12v17l-6-4z',
  list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  edit:'M3 21l5-1L21 7l-4-4L4 16Zm11-15 4 4',
  target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 0v4h4',
  heat:'M12 22c-6 0-9-6-7-11 2 2 3 2 4 2C8 8 14 6 12 2c6 3 10 11 6 17a7 7 0 0 1-6 3Z',
  bell:'M3 17h18l-2-3V9A7 7 0 1 0 5 9v5ZM10 21h4',
  trash:'M3 6h18M9 6V3h6v3M5 6l2 15h10l2-15M10 10v7m4-7v7'
};
paths.gym='M8 8l8 8M7 2l4 4-5 5-4-4zM18 13l4 4-5 5-4-4zM2 3l2 2m16 14 2 2';
const I=(name,n=18)=>`<svg class="icon" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='pause'?4:1.8}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const logo=`<svg viewBox="0 0 35 32" width="36" height="33" aria-hidden="true"><path d="M10 2H35L30.5 9H5.5ZM3.6 12H27L22.5 19H14L7.3 30H0L6.5 19H0Z" fill="#285BFF"/></svg>Forma`;
const $=(q,el=document)=>el.querySelector(q), $$=(q,el=document)=>Array.from(el.querySelectorAll(q));
const esc=s=>String(s??'').replace(/[<>"'&]/g,x=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[x]));
const action=(doWhat,id='')=>`data-do="${doWhat}" data-id="${esc(id)}"`;
const btn=(label,act,id='',cls='ghost',attr='')=>`<button type="button" class="${cls}" ${action(act,id)} ${attr}>${label}</button>`;
const ib=(ico,label,act,id='',cls='iconbtn')=>btn(I(ico),act,id,cls,`aria-label="${label}" title="${label}"`);
const pad=n=>String(n).padStart(2,'0'), dateKey=(d=new Date())=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const day=(s,n=0)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)};
const weekday=s=>(new Date(s+'T12:00:00').getDay()+6)%7, monday=s=>day(s,-weekday(s));
const days='一二三四五六日', md=s=>Number(s.slice(5,7))+'月'+Number(s.slice(8))+'日', week=s=>Array.from({length:7},(_,i)=>day(monday(s),i));
const now=()=>dateKey(), pretty=s=>md(s)+' 周'+days[weekday(s)];
const ex=Object.fromEntries(EXERCISES.map(e=>[e.id,e])), byId=(a,id)=>a.find(r=>r.id===id);
const $app=$('#app'), panel=$('#panel'), actions={}, pages={};
const KEY='forma-22.v1';
let db={cycles:{},daily:{},training:[],saved:[],profile:{},custom:{},venues:{},observe:null,active:null},volatile=false;
try{const data=JSON.parse(localStorage.getItem(KEY));if(data)db={...db,...data};}catch{volatile=true}
const localPack=window.OFFLINE_CONFIG||db.local;
const limited=!!localPack;
const historySeed=localPack?.history||{},datePlans=localPack?.plans||{};
if(limited){
 Object.assign(SOURCES,localPack.sources);
 for(const g of localPack.guides){const i=GUIDES.findIndex(x=>x.id===g.id);if(i<0)GUIDES.push(g);else GUIDES[i]=g}
 db.local=localPack;db.profile=localPack.profile;db.daily={...historySeed,...db.daily};
}
for(const e of EXERCISES){
 const advice=localPack?.restrictions?.[e.id]||[limited?'loaded':'free',limited?'此动作尚未核对，暂缓跟练。':''];
 [e.wrist,e.wristNote]=advice;
}
const guardGuide=limited?'wrist':'safety';
const gymIds=new Set('bench row pulldown incline lateral curl pushdown squat rdl extension legcurl fly deltmachine roman legpress abduction adduction seatedcalf bike reversefly chestpress pullover inclinet barbench backsquat deadlift dbrow facepull rearraise lyingcurl'.split(' '));
let current=now(),page='anatomy',stack=[],noticer,panels=[];
function toast(t){$('#notice').textContent=t;$('#notice').classList.add('on');clearTimeout(noticer);noticer=setTimeout(()=>$('#notice').classList.remove('on'),2600)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch{volatile=true;toast('浏览器存储不可用，本次更改仅在当前页面保留。');return false}}
const link=(text,url)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ${I('external',14)}</a>`;
const sectionTitle=(title,sub='',right='')=>`<div class="pagehead"><div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${right}</div>`;
const banner=(txt,id=guardGuide,ico='shield',cl='')=>btn(I(ico,19)+'<span>'+txt+'</span>'+I('next',16),'guide',id,'banner '+cl);
const note=(txt,ico='info')=>`<div class="note">${I(ico,18)}<span>${txt}</span></div>`;
paths.diet='M4 3v5c0 2 1 3 3 3s3-1 3-3V3M7 3v18M19 21V3c-3 2-4 5-4 9h4';
const navs={
 anatomy:['cube','3D 解剖','3D'],plan:['calendar','训练计划','计划'],
 posture:['body','体态改善','体态'],diet:['diet','饮食营养','饮食'],
 library:['grid','动作图谱','动作'],muscles:['layers','肌肉与筋膜','肌肉'],
 records:['trend','进度记录','记录'],learn:['book','知识库','知识']
};
function routeFor(k){
 if(!k||/^(?:anatomy|muscles\/explore)(?:\/|$)/.test(k))return 'anatomy';
 if(/^posture\/(analysis|plan|check)$/.test(k))return 'posture';
 if(k.startsWith('muscles/'))return 'muscles';
 return Object.hasOwn(navs,k)?k:'plan'
}
function navigation(){
 return Object.entries(navs).map(([k,[icon,label,short]])=>{
  const content=I(icon,19)+'<span class="navfull">'+label+'</span><span class="navcompact">'+short+'</span>';
  return btn(content,'go',k,'navbtn'+(page===k?' active':''),'aria-label="'+label+'"'+(page===k?' aria-current="page"':''))
 }).join('')
}
function layout(){
 if(typeof PoseLab!=='undefined')PoseLab.stop();
 if(typeof PoseBody!=='undefined')PoseBody.release();
 if(typeof Volume!=='undefined')Volume.release();
 if(typeof Shoulder!=='undefined')Shoulder.release();
 $('#top').innerHTML=`<div class="bar wrap">${btn(logo,'go','','logo','aria-label="Forma 首页"')}
 <nav aria-label="主导航">${navigation()}</nav>
 ${btn('<span class="avatar">'+I('person',20)+'</span><span>'+(limited?'我的档案':'导入与设置')+'</span>'+I('down',14),'profile','','profilebtn','aria-label="档案与设置"')}</div>`;
 $('#bottom').innerHTML=`<div class="wrap row spread"><span>Forma · ${volatile?'本次数据仅临时保留':'记录保存在当前浏览器'}</span><div class="row">${btn('训练安全','guide','safety','textbtn')}${btn('参考资料','sources','','textbtn')}</div></div>`;
 document.title='Forma · '+navs[page][1];
 const inReport=page==='posture'&&location.hash.startsWith('#posture/');
 $app.innerHTML=(volatile?note('本地存储不可用，请在关闭页面前导出记录。'):'')+(db.active?btn(I('timer')+'<span>'+esc(db.active.name)+' · 训练中</span>继续训练 '+I('arrow',16),'resume','','resume'):'')+(inReport?PoseLab.screen():pages[page]());
}
function go(k){
 closePanels();
 const target=routeFor(k);
 if(target==='plan')k='plan';
 if(location.hash.slice(1)!==k){location.hash=k;return}
 page=target;layout();window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>go(location.hash.slice(1)));
actions.go=go;
function openPanel(builder,replace=false){
 if(replace){stack.pop();panels.pop()}
 else if(stack.length){
  const form=$$('input,textarea,select',panel).map(f=>({value:f.value,checked:f.checked}));
  panels[stack.length-1]={form,top:$('.scrollbox',panel).scrollTop,clip:{...anim}};
 }
 stack.push(builder);panels.push(null);drawPanel();
}
function drawPanel(keep=false){
 if(!stack.length)return closePanels();
 const [title,content,cls='',foot='',extra='']=stack.at(-1)();
 const scroll=keep?$('.scrollbox',panel)?.scrollTop||0:0;
 panel.className=cls;
 panel.innerHTML=`<div class="modalhead">${stack.length>1?ib('prev','返回','back'):''}<h2 id="modal-title">${title}</h2>${extra}${ib('close','关闭','close')}</div><div class="scrollbox">${content}</div>${foot?'<div class="modalfoot">'+foot+'</div>':''}`;
 if(!panel.open)panel.showModal();
 document.documentElement.classList.add('locked');
 $('.scrollbox',panel).scrollTop=scroll;
}
function closePanels(){panels=[];stack=[];if(panel.open)panel.close();panel.innerHTML='';document.documentElement.classList.remove('locked')}
actions.close=closePanels;actions.back=()=>{
 stack.pop();panels.pop();
 const last=panels.at(-1);drawPanel();
 if(!last||!panel.open)return;
 $$('input,textarea,select',panel).forEach((f,i)=>{let saved=last.form[i];if(saved&&f.type!=='file'){f.value=saved.value;f.checked=saved.checked}});
 if($('#readyInfo'))showReady();
 if($('[data-demo]',panel)){Object.assign(anim,last.clip);updateMotion()}
 $('.scrollbox',panel).scrollTop=last.top;
};
panel.addEventListener('cancel',e=>{e.preventDefault();actions.back()});
panel.addEventListener('click',e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePanels()}});
// A phone can retarget a click to the centre of a neighbouring muscle. Keep
// the original contact for hit testing, but wait for a click so scrolling is safe.
let plateContact=null;
document.addEventListener('pointerdown',e=>{
 plateContact=null;
 const host=e.target.closest('.plate');if(!host)return;
 const exact=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-muscle]');
 if(exact&&host.contains(exact))plateContact={host,region:exact,event:e}
});
document.addEventListener('pointercancel',()=>{plateContact=null});
document.addEventListener('click',e=>{
 const contact=plateContact;plateContact=null;
 if(contact&&e.detail&&contact.host.contains(e.target)){pickOnPlate(contact.region,contact.event);return}
 const plate=e.target.closest('.plate');
 if(plate&&!e.target.closest('[data-muscle]')){clearPlate(plate);return}
 const b=e.target.closest('[data-do],[data-muscle]');
 if(!b||b.disabled)return;
 if(b.dataset.muscle){pickOnPlate(b,e);return}
 const fn=actions[b.dataset.do];if(fn)fn(b.dataset.id,b)
});
function pickOnPlate(region,event){
 const p=region.closest('.plate'),info=region.dataset;
 const path=region.querySelector('path'),bounds=path.getBoundingClientRect();
 const at=event?.detail||event?.pointerType?event:{clientX:bounds.left+bounds.width/2,clientY:bounds.top+bounds.height/2};
 for(const other of $$('.touchzone',p)){
  other.classList.toggle('picked',other===region);
  other.setAttribute('aria-pressed',String(other===region));
  other.setAttribute('tabindex',other===region?'0':'-1')
 }
 musclePin.set(p,{...musclePin.point(region.ownerSVGElement,at),name:info.name});
 const result=p.nextElementSibling?.querySelector('.plate-pick');
 if(!result||p.classList.contains('mini'))return;
 result.dataset.do=info.detail?'atlasPick':'muscle';result.dataset.id=info.detail||info.muscle;
 result.innerHTML='<span>'+info.face+' · <b>'+info.name+'</b></span><span>详情 '+I('next',15)+'</span>';
 result.hidden=false;result.previousElementSibling.hidden=true
}
document.addEventListener('pointerover',e=>{
 const r=e.target.closest('[data-muscle]');if(!r||e.pointerType!=='mouse')return;
 const p=r.closest('.plate');if($('.picked',p))return;
 musclePin.show(p,{...musclePin.point(r.ownerSVGElement,e),name:r.dataset.name})
});
document.addEventListener('pointerout',e=>{
 const zone=e.target.closest('[data-muscle]');if(zone)musclePin.restore(zone.closest('.plate'))
});
function clearPlate(p){
 const r=$('.picked',p);if(r){r.classList.remove('picked');r.setAttribute('aria-pressed','false')}
 musclePin.set(p,null);
 const info=p.nextElementSibling?.querySelector('.plate-pick');
 if(info&&!p.classList.contains('mini')){info.hidden=true;info.previousElementSibling.hidden=false}
}
document.addEventListener('keydown',e=>{
 const r=e.target.closest('[data-muscle]');if(!r)return;
 if(e.key==='Enter'||e.key===' '){e.preventDefault();pickOnPlate(r);return}
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 const list=$$('.touchzone',r.closest('.plate')),i=list.indexOf(r);
 const next=list[(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+list.length)%list.length];
 next.focus({preventScroll:true});pickOnPlate(next)
});
let lastDate=now();
function startApp(){
 const k=location.hash.slice(1);page=routeFor(k);layout();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!panel.open&&lastDate!==now()){if(current===lastDate)current=now();if(foodDate===lastDate)foodDate=now();lastDate=now();layout()}});
}

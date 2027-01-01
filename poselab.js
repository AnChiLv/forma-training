'use strict';
// All geometry and notes come from a local profile. The public shell contains no example subject.
const PoseLab=(()=>{
 const snapshot=!!window.poseReportData;
 const model=()=>snapshot?window.poseReportData:db.local?.poseLab;
 const safe=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
 const find=q=>document.querySelector(q);
 const two=n=>String(n).padStart(2,'0');
 const time=ms=>(ms/1000).toFixed(1);
 const tabNames={analysis:'动作分析',plan:'练习计划',check:'复测记录'};
 const tabs=Object.keys(tabNames);
 const tab=()=>tabs.find(k=>location.hash==='#posture/'+k)||'analysis';
 let clip=2,step=0,section=0,overlay=false,joints=true,timer=0,anim=0,rate=.5,solid=true;
 const in3d=()=>solid&&!!model()?.fit3d;
 function validate(o){
  const list=(a,lo,hi)=>{ensure(Array.isArray(a)&&a.length>=lo&&a.length<=hi);return a};
  const fields=(r,keys,max=500)=>Object.fromEntries(keys.split(' ').map(k=>[k,plain(r[k],max)]));
  const value=(v,a,b)=>{ensure(Number.isFinite(v)&&v>=a&&v<=b);return v};
  ensure(o.format===1&&validDate(o.entered));
  const sections=list(o.sections,2,12).map(s=>({...fields(s,'title intro'),items:list(s.items,1,12).map(p=>{
   const item=fields(p,'name dose why how check exercise');
   ensure(!item.exercise||['turn','punch','external','prone'].includes(item.exercise)||Object.hasOwn(ex,item.exercise));
   return item
  })}));
  const refs=list(o.refs,0,50).map(r=>{
   const u=new URL(plain(r.url,600));ensure(u.protocol==='https:'&&!u.username&&!u.password);
   return {name:plain(r.name,100),url:u.href}
  });
  const val=(n,i)=>num(n,0,i%2?1280:720);
  let budget=0;
  const clips=list(o.clips,1,25).map(c=>{
   let prev=-1;
   const frames=list(c.frames,2,250).map(f=>{
    list(f,3,3);
    const t=num(f[0],prev+1,3600000);prev=t;
    const pts=list(f[1],12,12).map(p=>p===null?null:list(p,2,2).map(val));
    const outlines=list(f[2],1,8).map(a=>{
     list(a,6,640);budget+=a.length;ensure(a.length%2===0&&budget<=240000);
     return a.map(val)
    });
    return [t,pts,outlines]
   });
   return {...fields(c,'name title seen limit tryNext sample left right'),section:num(c.section,0,sections.length-1),focus:num(c.focus,0,frames.length-1),frames}
  });
  const data={format:1,entered:o.entered,height:value(o.height,1,300),weight:value(o.weight,1,700),
   ...fields(o,'summary caution method',1000),clips,sections,refs}
  if(o.fit3d!=null){
   const f=o.fit3d,n=clips.length;
   const aligned=(a,parse)=>list(a,n,n).map((track,i)=>{
    const count=clips[i].frames.length;return list(track,count,count).map(parse)
   });
   data.fit3d={shape:list(f.shape,6,6).map(v=>value(v,.01,3)),
    tracks:aligned(f.tracks,row=>list(row,6,6).map((v,i)=>value(v,i===5?-2:-360,i===5?2:360))),
    lean:aligned(f.lean,v=>value(v,-2,2))}
  }
  return data
 }
 function stop(){
  cancelAnimationFrame(anim);anim=0;
  clearTimeout(timer);timer=0;
  const b=find('[data-ps="play"]');if(b)b.textContent='播放'
 }
 const line=(a,b,style)=>a&&b?`<path d="M${a}L${b}" ${style}/>`:'';
 function pathData(loops){
  return loops.map(c=>{
   const p=['M',(c.at(-2)+c[0])/2,(c.at(-1)+c[1])/2,'Q'];
   for(let i=0;i<c.length;i+=2)p.push(c[i],c[i+1],(c[i]+c[(i+2)%c.length])/2,(c[i+1]+c[(i+3)%c.length])/2);
   return p.join(' ')+'Z'
  }).join(' ')
 }
 function frame(c,k,mini=false){
  const [,p,outline]=c.frames[k];
  let drawing=`<path d="${pathData(outline)}" fill-rule="evenodd" fill="${mini?'#d9ebff':'url(#ps-person)'}" stroke="#c4dee9" stroke-width="2"/>`;
  if(!mini&&overlay)drawing+=`<path d="${pathData(c.frames[0][2])}" stroke="#fff" stroke-width="3" stroke-dasharray="13 11" fill="none" opacity=".8"/>`;
  if(!mini&&!joints)return drawing;
  const colors=['#00e6bb','#ffb74b'];
  if(!mini&&c.sample){
   for(let i=0;i<2;i++){
    let d='',prev=false;
    for(const [,pt] of c.frames){
     const e=pt[i+2];
     if(e)d+=(prev?' L':' M')+e.join(' ');
     prev=!!e
    }
    drawing+=`<path d="${d}" stroke="${colors[i]}" stroke-width="4" stroke-dasharray="7 10" opacity=".88" fill="none"/>`
   }
  }
  const bone='stroke-width="6" stroke-linecap="round"';
  for(const [a,b] of [[0,1],[6,7],[0,6],[1,7],[6,10],[7,11]]){
   drawing+=line(p[a],p[b],bone+' stroke="#254259" opacity=".7"')
  }
  for(let i=0;i<2;i++){
   for(const a of [i,i+2]){
    drawing+=line(p[a],p[a+2],'stroke="#142e41" stroke-width="13" stroke-linecap="round"');
    drawing+=line(p[a],p[a+2],bone+' stroke="'+colors[i]+'"')
   }
  }
  return drawing+p.map((q,i)=>q?`<circle cx="${q[0]}" cy="${q[1]}" r="${i<6?12:8}" fill="${i<6?colors[i%2]:'#e3f2fc'}" stroke="#0c273e" stroke-width="5"/>`:'').join('')
 }
 const picture=(c,k,mini=false)=>`<svg class="ps-figure" viewBox="0 0 720 1280" role="img" aria-label="${safe(c.name)}的二维剪影与可见关节点">
 ${mini?'':`<defs><linearGradient id="ps-person" x1="0" x2=".7" y1="0" y2="1"><stop stop-color="#ebf6ff"/><stop offset=".45" stop-color="#b6d8eb"/><stop offset="1" stop-color="#5c819a"/></linearGradient></defs>`}
 <g class="ps-draw">${frame(c,k,mini)}</g></svg>`;
 const jump=(id,label,cls='primary')=>`<a class="${cls}" href="#posture/${id}">${label}</a>`;
 function card(){
  const m=model();
  if(!m)return `<section class="card ps-empty"><div><h3>动态体态档案</h3><p>从设备导入带有姿态模型的私人档案，即可回放动作、查看个人计划和记录复测。数据保存在当前浏览器。</p></div>${btn('导入私人档案','import','','secondary')}</section>`;
  return `<section class="card ps-home"><div class="ps-preview">${m.clips.slice(0,2).map(c=>picture(c,c.focus,true)).join('')}</div>
   <div><small>${safe(m.entered)} 录入　·　${m.height} cm　·　${m.weight} kg</small><h2>我的动态体态</h2><p>${safe(m.summary)}</p>
   <div class="ps-links">${jump('analysis',m.fit3d?'查看我的三维体态':'回看 '+m.clips.length+' 段动作')+jump('plan','练习计划','softbtn')+jump('check','记录复测','secondary')}</div></div></section>`
 }
 function controls(c){
  return `<div class="ps-video">
   ${in3d()?PoseBody.panel(picture(c,step,true),time(c.frames[step][0])):`<div class="ps-stage"><span class="ps-tc">${time(c.frames[step][0])} s</span><span class="ps-view">${safe(c.name)}</span>
    ${picture(c,step)}
    <button data-ps="overlay" aria-pressed="${overlay}">起始轮廓</button><button data-ps="joints" aria-pressed="${joints}">关节点</button>
   </div>`}
   <div class="ps-controls"><div class="ps-seek"><span>${time(c.frames[0][0])}</span><input type="range" aria-label="逐帧查看动作" min="0" max="${c.frames.length-1}" value="${step}"><span>${time(c.frames.at(-1)[0])} s</span></div>
    <div class="ps-play"><button data-ps="play">播放</button><button data-ps="prev" aria-label="上一帧">‹</button><button data-ps="next" aria-label="下一帧">›</button><button data-ps="focus">关键帧</button><button data-ps="rate" aria-label="切换播放速度">${rate}×</button></div>
   </div></div>`
 }
 function readout(c,k){
  const [t,p]=c.frames[k];
  const angle=(a,b)=>!a||!b?'—':Math.round(Math.atan2(Math.abs(b[0]-a[0]),b[1]-a[1])*180/Math.PI)+'°';
  const tilt=p[0]&&p[1]?(Math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0])*180/Math.PI).toFixed(1)+'°':'—';
  const side=[3,5,7,8].includes(clip);
  const u=clip===5?1:0;
  const stats=side?[['近侧上臂',angle(p[u],p[2+u])],['近侧前臂',angle(p[2+u],p[4+u])]]:[['肩线',tilt],['画面左上臂',angle(p[0],p[2])],['画面右上臂',angle(p[1],p[3])]];
  return `<header>视频投影<span>${time(t)} s</span></header>`+(clip===6?'<p>转身时遮挡较多，本段只对照轮廓，不显示角度。</p>':
   `<div>${stats.map(([label,n])=>`<span>${label}<b>${n}</b></span>`).join('')}</div>
   <p>${side?'':'肩线相对水平，右端低为正。'}臂段相对竖直向下计角。缺失点留空，转动模型不改变原片读数。</p>`)
 }
 function explain(c){
  const stat=c.sample?`<div class="ps-angles"><div><b>高位的上臂投影角</b><small>${safe(c.sample)}</small></div><div><small>画面左</small><strong>${safe(c.left)}</strong></div><div><small>画面右</small><strong>${safe(c.right)}</strong></div></div><p class="ps-key">肩到肘的连线相对画面竖直向下的角度。仅供同机位复拍对照。</p>`:'';
  return `<article class="ps-explain"><small>动作 ${two(clip+1)}　/　${two(model().clips.length)}</small><h2>${safe(c.title)}</h2><p>${safe(c.seen)}</p>${stat}
  <h4>这段能判断到哪里</h4><p>${safe(c.limit)}</p>
  <div class="ps-action"><h4>下次这样试</h4><p>${safe(c.tryNext)}</p>
   <button class="textbtn blue" data-ps="recommend">查看「${safe(model().sections[c.section].title)}」 →</button></div>
  ${in3d()?`<div class="pb-readout">${readout(c,step)}</div>`:''}
  </article>`
 }
 // Relative to image vertical. Back and front are ordered by screen side in the local model.
 function armPlot(c){
  if(!c.sample)return '';
  const plot=(side)=>{
   let d='',prev=false;
   for(let i=0;i<c.frames.length;i++){
    const p=c.frames[i][1],s=p[side],e=p[side+2];
    if(!s||!e){prev=false;continue}
    const angle=Math.atan2(Math.abs(e[0]-s[0]),e[1]-s[1])*180/Math.PI;
    d+=(prev?' L':' M')+px(c,i)+' '+(105-angle*.5).toFixed(1);prev=true
   }
   return `<path d="${d}" fill="none" stroke="${side?'#d27c10':'#007f71'}" stroke-width="2" ${side?'stroke-dasharray="5 3"':''}/>`
  };
  return `<section class="ps-trace"><header><h3>从抬起到放下</h3><span><i></i>画面左　<i></i>画面右</span></header>
   <div><svg viewBox="0 0 405 131" role="img" aria-label="双侧上臂与画面向下方向的夹角随时间变化">
    ${[0,90,180].map(a=>`<text x="1" y="${108-a/2}">${a}°</text><path d="M36 ${105-a/2}H396" stroke="#d8e2eb"/>`).join('')}
    ${plot(0)+plot(1)}
    <path class="ps-now" stroke="#192e4a" stroke-width="1" d="M${px(c,step)} 15V105"/>
    <text x="36" y="123">${time(c.frames[0][0])} s</text><text x="396" y="123" text-anchor="end">${time(c.frames.at(-1)[0])} s</text>
   </svg><p>竖线跟着回放移动。两条线越接近，两侧上臂在画面里的方向越相似。空缺表示关节点被遮挡或追踪不稳，不能据此判断动作卡顿。</p></div>
   </section>`
 }
 function px(c,i){return 36+360*i/(c.frames.length-1)}
 function analysis(m){
  const c=m.clips[clip];
  if(in3d())queueMicrotask(()=>{if(in3d())PoseBody.mount(m,clip,step)});
  return `<div class="ps-analysis"><nav class="ps-clips" aria-label="动作片段">${m.clips.map((x,i)=>`<button data-ps="clip" data-index="${i}" aria-pressed="${i===clip}"><span>${two(i+1)}</span>${safe(x.name)}</button>`).join('')}</nav>
  <div class="ps-body ${in3d()?'pb-mode':''}">${controls(c)+explain(c)}</div>
  ${in3d()?PoseBody.notes(m,clip):''}</div>
  <div class="ps-take"><strong>本次重点</strong><p>${safe(m.summary)}</p></div>${armPlot(c)}`
 }

 function detail(x){
  let link='';
  if(!snapshot&&x.exercise){
   const i=db.local?.shoulderDaily?.items.findIndex(item=>item.id===x.exercise)??-1;
   if(i>=0&&db.local.shoulderDaily.start<=now())link=btn('动图与记录','sdOpen',now()+'|'+i,'softbtn');
   else if(Object.hasOwn(ex,x.exercise))link=btn('查看动作示范','exercise',x.exercise,'softbtn')
  }
  return `<article class="ps-item"><header><h3>${safe(x.name)}</h3><b>${safe(x.dose)}</b></header>
   <p>${safe(x.why)}</p><p><strong>做法</strong>${safe(x.how)}</p><p><strong>留意</strong>${safe(x.check)}</p>${link}</article>`
 }
 const sectionContent=s=>`<div class="ps-sbody"><h2>${safe(s.title)}</h2><p>${safe(s.intro)}</p>${s.items.map(detail).join('')}</div>`;
 function plan(m){
  return `<div class="ps-warning">${safe(m.caution)}</div><div class="ps-plan"><nav aria-label="计划章节">${m.sections.map((s,i)=>`<button data-ps="part" data-index="${i}" aria-pressed="${i===section}"><span>${two(i+1)}</span>${safe(s.title)}</button>`).join('')}</nav>
   <div>${sectionContent(m.sections[section])}<div class="ps-links">${section<m.sections.length-1?`<button class="primary" data-ps="part" data-index="${section+1}">下一节　${safe(m.sections[section+1].title)} →</button>`:''}${jump('check','记录复测','softbtn')}</div></div></div>`
 }
 function check(m){
  const summary=snapshot?'<div class="ps-warning">本页是离线报告。<a href="../Forma.html#posture/check">到本机 Forma 记录复测 →</a></div>':PostureCheck.card();
  return `<div class="ps-check">${summary}${sectionContent(m.sections.at(-1))}${snapshot?'':`<div class="ps-links">${btn('记身体感受','log',now(),'secondary')}<a class="softbtn" href="#posture">14 天紧感观察</a></div>`}</div>`
 }
 function screen(){
  const m=model(),cur=tab();
  if(!m)return '<a href="#posture">‹ 返回体态页</a>'+card();
  if(clip>=m.clips.length)clip=0;
  if(section>=m.sections.length)section=0;
  solid=!!m.fit3d;
  step=m.clips[clip].focus;
  return `<div class="ps-root">
   <header class="ps-top"><div>${snapshot?'<a href="../Forma.html#posture">Forma　/　离线报告</a>':'<a href="#posture">‹　体态与活动度</a>'}
   <h1>${m.fit3d?'我的三维体态':'动态体态档案'}</h1></div><div class="ps-info"><div>${m.height} <span>cm</span>　${m.weight} <span>kg</span></div><small>${safe(m.entered)} 录入　·　个人档案</small></div></header>
   <nav class="ps-tabs" aria-label="体态档案">${tabs.map(k=>`<a href="#posture/${k}" ${k===cur?'aria-current="page"':''}>${k==='check'&&snapshot?'复测方法':tabNames[k]}</a>`).join('')}</nav>
   ${m.fit3d&&cur==='analysis'?`<div class="pb-switch"><div><button data-ps="solid" aria-pressed="true">三维模型</button><button data-ps="flat" aria-pressed="false">二维剪影</button></div><span>${m.clips.length} 段视频动作　·　${m.clips.reduce((n,c)=>n+c.frames.length,0)} 帧</span></div>`:''}
   <section class="ps-content">${cur==='analysis'?analysis(m):cur==='plan'?plan(m):check(m)}</section>
   <details class="ps-sources"><summary>模型说明与参考资料</summary><p>${safe(m.method)}</p>
   <p>练习量按本次试用计划设定，不能据此诊断。资料链接用于核对动作、判读边界与就医提示。</p>
   ${m.fit3d?PoseBody.credits:''}<div>${m.refs.map(r=>`<a target="_blank" rel="noopener noreferrer" href="${safe(r.url)}">${safe(r.name)} ↗</a>`).join('')}</div></details>
   </div>`
 }
 function refresh(){
  const m=model(),body=find('.ps-content'),el=body.querySelector('nav');
  const pos=el?.scrollLeft||0;
  const stage=in3d()?find('#pb-stage'):null;
  body.innerHTML=tab()==='plan'?plan(m):analysis(m);
  if(stage){
   find('#pb-stage').replaceWith(stage);
   const c=m.clips[clip];
   stage.querySelector('.pb-ref svg').outerHTML=picture(c,step,true);
   stage.querySelector('.ps-tc').textContent=time(c.frames[step][0])+' s'
  }
  const nav=body.querySelector('nav'),active=nav.querySelector('[aria-pressed=true]');
  nav.scrollLeft=pos;
  const a=active.getBoundingClientRect(),n=nav.getBoundingClientRect();
  if(a.right>n.right||a.left<n.left)nav.scrollLeft+=a.left-n.left-8;
  if(body.getBoundingClientRect().top<0)body.scrollIntoView({block:'start'})
 }
 function show(i){
  const c=model().clips[clip],target=find('.ps-draw');if(!target)return stop();
  step=Math.min(Math.max(0,i),c.frames.length-1);
  target.innerHTML=frame(c,step,in3d());
  if(in3d()){
   find('.pb-readout').innerHTML=readout(c,step);
   PoseBody.setFrame(step,!!anim)
  }
  find('.ps-seek input').value=step;
  find('.ps-tc').textContent=time(c.frames[step][0])+' s';
  find('.ps-now')?.setAttribute('d','M'+px(c,step)+' 15V105');
 }
 function play(){
  if(timer||anim)return stop();
  const c=model().clips[clip],end=c.frames.length-1;
  if(step===end||step===c.focus)show(0);
  find('[data-ps="play"]').textContent='暂停';
  if(in3d()){
   let then=performance.now(),t=c.frames[step][0];
   const tick=now=>{
    if(!find('#pb-stage'))return stop();
    t+=Math.max(0,now-then)*rate;then=now;
    let n=step;
    while(n<end&&t>=c.frames[n+1][0])n++;
    if(n!==step)show(n);
    if(n===end)return stop();
    const f=n+(t-c.frames[n][0])/(c.frames[n+1][0]-c.frames[n][0]);
    PoseBody.setFrame(f,true);
    anim=requestAnimationFrame(tick)
   };
   anim=requestAnimationFrame(tick);return
  }
  const next=()=>{
   if(step>=end||!find('.ps-video'))return stop();
   timer=setTimeout(()=>{show(step+1);next()},Math.max(32,(c.frames[step+1][0]-c.frames[step][0])/rate))
  };
  next()
 }
 document.addEventListener('input',e=>{
  if(e.target.matches('.ps-seek input')){stop();show(Number(e.target.value))}
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 document.addEventListener('click',e=>{
  const b=e.target.closest('.ps-root [data-ps]');if(!b)return;
  const act=b.dataset.ps,n=Number(b.dataset.index);
  if(act==='play')return play();
  if(act==='rate'){rate=rate===.5?1:rate===1 ? .25 : .5;b.textContent=rate+'×';return}
  stop();
  if(act==='solid'||act==='flat'){
   if(solid===(act==='solid'))return;
   solid=act==='solid';if(!solid)PoseBody.release();
   for(const k of ['solid','flat'])find('[data-ps='+k+']').setAttribute('aria-pressed',String(k===act));
   return refresh()
  }
  if(act==='clip'){clip=n;step=model().clips[clip].focus;return refresh()}
  if(act==='part'){section=n;return refresh()}
  if(act==='recommend'){section=model().clips[clip].section;location.hash='posture/plan';return}
  if(act==='overlay')b.setAttribute('aria-pressed',String(overlay=!overlay));
  if(act==='joints')b.setAttribute('aria-pressed',String(joints=!joints));
  show(act==='prev'?step-1:act==='next'?step+1:act==='focus'?model().clips[clip].focus:step)
 });
 function openReport(){
  const draw=()=>{stop();PoseBody.release();find('#poseReport').innerHTML=screen();window.scrollTo(0,0)};
  window.addEventListener('hashchange',draw);draw()
 }
 return {card,screen,validate,openReport,stop}
})();

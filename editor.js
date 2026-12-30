'use strict';
let edit=null,editPart=1;
actions.why=()=>openPanel(()=>{
 const plan=thisDay();
 return ['这一天为什么这样练？',`<article><p class="lead">${plan.reason}</p><p>${plan.explanation||''}</p></article>${guideRows(plan.related||['back','principles',guardGuide])}`]
});
function editorView(){
 const list=edit[phaseKeys[editPart]];
 const candidates=EXERCISES.filter(e=>e.wrist!=='loaded'&&(!limited||e.id!=='roman')).sort((a,b)=>(+gymIds.has(b.id)- +gymIds.has(a.id))*(venue()==='gym'?1:-1));
 return ['编辑 '+md(current)+' 的计划',
 `<p class="intro">只改这一天。已开始的跟练保留当时的内容。可以分别编辑健身房和居家计划。</p>
 <div class="segments">${phaseLabels.map((label,i)=>btn(label,'editPart',i,editPart===i?'selected':'')).join('')}</div>
 <div class="row spread durationEdit"><label for="minutesEdit">预估时长（分钟）</label><input id="minutesEdit" type="number" min="1" max="100" value="${edit.time[editPart]}"></div>
 <div class="editlist">${list.map((m,i)=>`<section><div class="row spread"><b>${i+1}. ${ex[m.id].name}</b><div class="row">${i?ib('prev','上移','earlier',i,'iconbtn turn'):''}${i<list.length-1?ib('next','下移','later',i,'iconbtn turn'):''}${list.length>1?ib('trash','移除','removeItem',i):''}</div></div>
 <div class="row editorfields"><label>组数<input type="number" data-pos="${i}" data-key="sets" min="1" max="8" value="${m.sets}"></label><label>每组次数或时长<input data-pos="${i}" data-key="reps" maxlength="20" value="${esc(m.reps)}"></label><label>休息（秒）<input type="number" data-pos="${i}" data-key="rest" min="0" max="600" value="${m.rest}"></label></div>
 ${editPart===1&&usesWeight(m.id)?'<div class="editload" data-target="'+i+'">'+effortTarget(m).label+'</div>':''}</section>`).join('')}</div>
 <div class="row"><select id="addSelect" aria-label="添加动作" class="grow">${candidates.filter(e=>!list.some(m=>m.id===e.id)).map(e=>`<option value="${e.id}">${e.name}${machine(e.id)?' · 可选':''}</option>`).join('')}</select>${btn(I('plus',15)+'添加','addExercise','','secondary')}</div>
 <p id="editError" role="alert"></p>${note('器械仍需在跟练前确认。更换训练类型或改成休息日，请使用「调整计划」。')}`,'narrow',btn('还原当天','resetDay','','ghost')+btn('保存当天计划','saveDay','','primary grow')];
}
actions.editDay=()=>{editPart=phase;const p=thisDay();edit=structuredClone({warm:p.warm,items:p.items,cool:p.cool,time:p.time});openPanel(editorView)};
function collectEdits(){
 let list=edit[phaseKeys[editPart]];
 for(const field of $$('.editorfields input,#minutesEdit')){
  if(!field.value.trim()||!field.checkValidity()){field.focus();$('#editError').textContent='请填完整，并检查组数、休息秒数和时长。';return false}
  const {pos,key}=field.dataset;
  if(key)list[pos][key]=key==='reps'?field.value.trim():+field.value;
  else edit.time[editPart]=+field.value;
 }
 return true;
}
actions.editPart=i=>{if(collectEdits()){editPart=+i;drawPanel()}};
function rearrange(i,move){
 if(!collectEdits())return;
 const list=edit[phaseKeys[editPart]];
 if(move==='remove')list.splice(+i,1);
 else if(move==='add'){const id=$('#addSelect').value;if(!id)return;list.push(mv(id,1,['walk','bike'].includes(id)?'3 分钟':id==='balance'?'每侧 15 秒':['dbrow','split','side','deadbug','rotate','hip'].includes(id)?'每侧 6':'8',45,machine(id)?'可选 · 确认合适的器械后再练':''))}
 else list.splice(+i+move,0,list.splice(+i,1)[0]);
 drawPanel(true)
}
actions.earlier=i=>rearrange(i,-1);actions.later=i=>rearrange(i,1);actions.removeItem=i=>rearrange(i,'remove');actions.addExercise=()=>rearrange(0,'add');
actions.saveDay=()=>{if(!collectEdits())return;db.custom[editKey(current)]={key:codeFor(current),...edit};save();closePanels();layout();toast('仅更新了 '+md(current)+' 的安排')};
actions.resetDay=()=>{if(db.custom[editKey(current)]){delete db.custom[editKey(current)];save()} closePanels();layout();toast('已恢复当天原计划')};

document.addEventListener('input',e=>{
 const f=e.target;
 if(!f.matches('.editorfields [data-key="reps"]')||editPart!==1)return;
 const i=f.dataset.pos,hint=$('.editload[data-target="'+i+'"]');
 if(hint)hint.textContent=effortTarget({...edit.items[i],reps:f.value}).label
});

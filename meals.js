'use strict';
const makeMealId=()=>crypto.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);
const mealById=id=>db.meals.find(m=>m.id===id);
const mealLookup=q=>String(q).normalize('NFKC').trim().toLowerCase().replace(/\s+/g,'');
const wordIndex=new Map();
for(const f of FOODS)for(const word of [f.name,...f.aliases]){
 const w=mealLookup(word);
 if(!wordIndex.has(w))wordIndex.set(w,f.id);else if(wordIndex.get(w)!==f.id)wordIndex.set(w,null)
}
for(const [food,names] of Object.entries({egg:['鸡蛋','水煮蛋','煮鸡蛋'],rice:['米饭','白米饭'],chicken:['鸡胸','鸡胸肉'],milk:['牛奶','纯牛奶'],oats:['燕麦','燕麦片'],banana:['香蕉'],soymilk:['豆浆']})){
 if(foodMap.has(food))for(const n of names)wordIndex.set(n,food)
}
const sortedWords=[...wordIndex.keys()].filter(w=>w&&wordIndex.get(w)).sort((a,b)=>b.length-a.length);
function quickFood(segment){
 const s=mealLookup(segment).replace(/^(?:我|又|还|刚才|吃了|吃的|吃|喝了|喝|大概|约|加了|还有|和)+/,'');
 for(const token of sortedWords){
  if(!s.startsWith(token)&&!s.endsWith(token))continue;
  const part=s.startsWith(token)?s.slice(token.length):s.slice(0,-token.length);
  const match=part.match(/^(\d+(?:\.\d+)?|[一二三四五六七八九十两半])([a-z\u4e00-\u9fa5]+)$/);
  if(!match)continue;
  const amount=Number(match[1])||({一:1,两:2,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,半:.5})[match[1]];
  const food=wordIndex.get(token),u=match[2],unit=({g:'克',kg:'克',千克:'克',公斤:'克',斤:'克',两:'克',ml:'毫升',l:'毫升',升:'毫升'})[u]||u;
  const factor=({kg:1000,千克:1000,公斤:1000,斤:500,两:50,l:1000,升:1000})[u]||1;
  if(!Object.hasOwn(portionUnits(food),unit))continue;
  try{return checkItem({food,amount:amount*factor,unit})}catch{}
 }
 return null
}
const mealDuplicate=(m,arr=db.meals)=>arr.some(x=>x.id!==m.id&&x.date===m.date&&x.time===m.time&&JSON.stringify(x.items)===JSON.stringify(m.items));
const detailMacros=s=>macroKeys.map(k=>`<div><small>${nutInfo[k][0]} · ${nutInfo[k][1]}</small><b>${qty(s.total[k],k)}${s.missing(k)&&s.known[k]?'*':''}</b></div>`).join('');
const mealSummary=s=>`<div class="mealnums">${detailMacros(s)}</div>`;
const foodSource=i=>{if(!i.food)return i.estimate?'手动或聊天估算，按整份记录。':'按输入的营养标签折算。';
 const f=foodMap.get(i.food);
 return link(f.ref,f.source)+'<small>每 100 克可食部 · 包装标签和实际称重优先</small>'
};
actions.mealDetail=id=>openPanel(()=>{
 const m=mealById(id),s=combineFoods(m.items);
 return [m.time+'　'+m.type,`<div class="foodscope"><p>${pretty(m.date)} · ${m.items.length} 项食物</p>${mealSummary(s)}
 ${m.memo?'<p>'+esc(m.memo)+'</p>':''}${m.tolerance?'<p>进食后 · '+esc(m.tolerance)+'</p>':''}
 ${m.items.map(i=>`<details class="itemDetails"><summary>${esc(itemTitle(i))} <small>${esc(itemCaption(i))}</small></summary>
 <div class="fooditemfacts">${nutKeys.map(k=>`<span>${nutInfo[k][0]}　${qty(itemNumbers(i)[k],k)} ${nutInfo[k][1]}</span>`).join('')}</div><div class="refitem">${foodSource(i)}</div></details>`).join('')}
 <p>“—”表示未提供，星号表示小计不完整。点开食物查看换算后的各项数值。</p>
 <div class="row spread">${btn('照这餐再记','repeatMeal',id,'textbtn blue')}${btn(I('trash')+'删除','deleteMeal',id,'textbtn')}</div></div>`,'narrow',btn('编辑这餐','editMeal',id,'primary full')]
});
actions.deleteMeal=id=>openPanel(()=>{
 const m=mealById(id);return ['移除这餐',`<p>确定移除 ${md(m.date)} ${m.time} 的${m.type}记录？移除后会重新计算当天摄入。</p>`,'narrow',btn('取消','back','','secondary')+btn('确认移除','confirmMealDelete',id,'danger grow')]
});
const reopenFood=(c,d)=>c.foodDays[d]={...c.foodDays[d],full:false};
actions.confirmMealDelete=id=>saveFood(c=>{reopenFood(c,mealById(id).date);c.meals=c.meals.filter(m=>m.id!==id)},'已移除餐次');
let mealDraft,foodQ='',foodGroup='',itemPos=-1,foodServing,manualRow;
function mealEditor(){
 const m=mealDraft,s=combineFoods(m.items);
 return [mealById(m.id)?'编辑这餐':'记一餐',`<div class="foodscope">
 <form id="mealForm">
 <label class="foodfield">日期<input type="date" id="mealDay" value="${m.date}" min="2000-01-01" max="${now()}" required></label>
 <div class="fields"><label>进餐时间<input type="time" id="mealTime" value="${m.time}" required></label>
 <label>餐次<select id="mealType">${selectedOpts(dailyTypes,m.type)}</select></label></div>
 </form>
 <div class="line"></div><div class="row spread"><h3>吃了什么</h3>${btn('自填营养标签','manualItem','','textbtn blue')}</div>
 <div class="quickentry"><input id="quickFood" placeholder="两个鸡蛋，一碗米饭" aria-label="输入食物和数量" maxlength="400" value="${esc(m.quick||'')}">${btn('识别','parseFood','','softbtn')}</div>
 <p class="foodfine">每项写食物和份量，用逗号隔开。识别后请核对生熟和换算克数。</p>
 <p class="parsemsg" id="parseMsg" role="status">${esc(m.hint||'')}</p>
 ${m.items.map((i,j)=>`<div class="draftrow">${btn(`<span class="grow"><b>${esc(itemTitle(i))}</b><small>${esc(itemCaption(i))}　·　${qty(itemNumbers(i).kcal,'kcal')} kcal</small></span>${I('edit',16)}`,'editIngredient',j,'row grow') }${ib('trash','移除食物','removeIngredient',j)}</div>`).join('')}
 ${btn(I('search')+'从食物库添加','browseFoods','','secondary full browsefoods')}
 ${s.n?mealSummary(s):''}
 ${db.diet.lactose||m.tolerance?'<label class="foodfield">进食后感受（可稍后补记）<select id="mealTolerance">'+selectedOpts(['','无不适','腹胀或排气','腹痛或腹泻','其他不适'],m.tolerance)+'</select></label>':''}
 ${db.diet.lactose&&m.items.some(dairyCheck)?note('含乳食物可能带来不适。无乳糖产品按实际包装录入，症状也可能由其他原因引起。'):''}
 <label class="memo">备注（可选）<textarea id="mealMemo" maxlength="320" placeholder="做法、品牌、油盐或份量不确定的地方">${esc(m.memo)}</textarea></label>
 <p id="dietError" role="alert"></p></div>`,'narrow',btn('保存这餐','saveMeal','','primary full')]
}
function startMeal(existing,repeat=false){
 const time=stampTime(new Date());
 mealDraft=existing?structuredClone(existing):{id:makeMealId(),date:foodDate,time,type:mealType(time),memo:'',items:[]};
 if(repeat)Object.assign(mealDraft,{id:makeMealId(),date:now(),time,type:mealType(time),tolerance:'',memo:''});
 openPanel(mealEditor)
}
actions.newMeal=()=>startMeal();
actions.editMeal=id=>startMeal(mealById(id));
actions.repeatMeal=id=>startMeal(mealById(id),true);
function captureMeal(){
 if(!$('#mealForm'))return;
 Object.assign(mealDraft,{date:$('#mealDay').value,time:$('#mealTime').value,type:$('#mealType').value,tolerance:$('#mealTolerance')?.value||'',memo:$('#mealMemo').value,quick:$('#quickFood').value})
}
actions.parseFood=()=>{
 captureMeal();const m=mealDraft;
 const items=m.quick.split(/[,，、;；+\n。]/).map(s=>s.trim()).filter(Boolean);
 const missed=[];let added=0;
 for(const s of items){
  const item=quickFood(s);
  if(item&&m.items.length<60){m.items.push(item);added++}else missed.push(s)
 }
 m.quick=missed.join('，');m.hint=missed.length?'还有 '+missed.length+' 项未加入，已留在输入框。请从食物库选择或自填标签。':added?'已加入 '+added+' 项。点食物即可修改份量。':'请输入带数量的食物。';
 drawPanel(true)
};
actions.removeIngredient=i=>{captureMeal();mealDraft.items.splice(Number(i),1);mealDraft.hint='';drawPanel(true)};
actions.saveMeal=()=>{
 captureMeal();
 const err=$('#dietError');
 if(!$('#mealForm').reportValidity())return;
 if(mealDraft.quick?.trim()){err.textContent='输入框里还有未添加的食物。请点识别，或清空后再保存。';$('#quickFood').focus();return}
 if(!mealDraft.items.length){err.textContent='请先添加至少一项食物。';return}
 let m;try{m=checkMeal(mealDraft)}catch{err.textContent='请检查日期、时间和数量（最多 60 项）。';return}
 if(mealDuplicate(m)){err.textContent='这一天同一时间已经有相同食物，请检查是否重复。';return}
 saveFood(c=>{
  const old=mealById(m.id);if(old)reopenFood(c,old.date);
  c.meals=c.meals.filter(x=>x.id!==m.id);c.meals.push(m);foodDate=m.date;reopenFood(c,m.date)
 },'已记入 '+md(m.date)+' '+m.time)
};
const foodMatches=()=>{
 const q=mealLookup(foodQ),list=FOODS.filter(f=>(!foodGroup||foodGroup===f.group)&&[f.name,...f.aliases].some(s=>mealLookup(s).includes(q)));
 return `<p class="foodfine">共 ${list.length} 项 · 每 100 克可食部</p>`+list.map(f=>btn(`<span class="grow"><b>${esc(f.name)}</b><small>蛋白质 ${qty(f.v.protein,'protein')} g　碳水 ${qty(f.v.carb,'carb')} g　脂肪 ${qty(f.v.fat,'fat')} g</small></span><span>${qty(f.v.kcal,'kcal')} kcal</span>${I('plus',16)}`,'portion',f.id,'foodoption')).join('')+(list.length?'':'<p>试试简短的食材名，或者直接填包装数值。</p>')
};
function foodBrowser(){
 return ['选择食物',`<div class="foodscope"><div class="searchbar">${I('search',19)}<input type="search" id="foodSearch" placeholder="搜索食物" aria-label="搜索食物" value="${esc(foodQ)}"></div>
 <div class="chips filters">${['',...foodGroupNames].map(g=>btn(g||'全部','foodGroup',g,'chip '+(g===foodGroup?'strong':''))).join('')}</div>
 <div id="foodMatches">${foodMatches()}</div></div>`,'narrow',btn('自填营养标签','manualItem','','secondary full')]
}
actions.browseFoods=()=>{captureMeal();foodQ='';foodGroup='';itemPos=-1;openPanel(foodBrowser)};
actions.foodGroup=g=>{foodGroup=g;drawPanel()};
actions.editIngredient=i=>{captureMeal();itemPos=+i;const r=mealDraft.items[itemPos];if(r.food){foodServing={...r};openPanel(portionView)}else{manualRow=structuredClone(r);openPanel(manualView)}};
function portionView(){
 const s=foodServing,f=foodMap.get(s.food);
 return [f.name,`<div class="foodscope">
 <p class="foodfine">按实际吃下的可食部填写，确认是生重还是熟重。碗、杯等是近似份量。</p>
 <form class="fields" id="portionForm"><label>数量<input value="${s.amount}" id="foodAmount" type="number" min=".01" max="10000" step=".01" required inputmode="decimal"></label>
 <label>单位<select id="foodUnit">${selectedOpts(Object.keys(portionUnits(f.id)),s.unit)}</select></label></form>
 <div id="portionPreview">${portionPreview()}</div>
 <div class="refitem">${foodSource(s)}</div><p id="dietError"></p></div>`,'narrow',btn('确认份量','savePortion','','primary full')]
}
const portionPreview=()=>{
 const item=foodServing;
 try{checkItem(item)}catch{return '<p>请输入大于 0 且总量不超过 10 千克的份量。</p>'}
 return `<h3>${esc(itemCaption(item))}</h3>${mealSummary(combineFoods([item]))}
 <p class="foodfine">${Object.entries(portionUnits(item.food)).slice(1).map(([u,w])=>'1 '+esc(u)+' ≈ '+foodNum(w,2)+' 克').join('　')}</p>`
};
actions.portion=food=>{foodServing={food,unit:'克',amount:100};openPanel(portionView)};
function acceptItem(item){
 if(itemPos<0)mealDraft.items.push(item);else mealDraft.items[itemPos]=item;
 itemPos=-1;mealDraft.hint='';while(stack.length>1&&stack.at(-1)!==mealEditor){stack.pop();panels.pop()}
 drawPanel()
}
actions.savePortion=()=>{
 if(!$('#portionForm').reportValidity())return;
 try{acceptItem(checkItem(foodServing))}catch{$('#dietError').textContent='请检查数量和单位。'}
};
document.addEventListener('input',ev=>{
 if(ev.target.id==='foodSearch'){foodQ=ev.target.value;$('#foodMatches').innerHTML=foodMatches()}
 if(['foodAmount','foodUnit'].includes(ev.target.id)){
  foodServing.amount=Number($('#foodAmount').value);foodServing.unit=$('#foodUnit').value;$('#portionPreview').innerHTML=portionPreview()
 }
});
document.addEventListener('keydown',ev=>{
 if(ev.target.id==='quickFood'&&ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();actions.parseFood()}
});
function manualView(){
 const x=manualRow,field=k=>`<label>${nutInfo[k][0]} <span>${nutInfo[k][1]}</span><input name="${k}" type="number" inputmode="decimal" value="${x.v[k]??''}" min="0" step="any" max="100000" placeholder="未知留空"></label>`;
 return ['手动填写营养',`<form class="foodscope" id="manualFood">
 <label class="foodfield">食物或菜名<input name="title" required maxlength="100" value="${esc(x.title)}" placeholder="品牌、菜名或这餐的描述"></label>
 <div class="fields"><label>数值标示基准<select name="base" id="manualBase"><option value="total">这次吃的总量</option><option value="gram">每 100 克</option><option value="ml">每 100 毫升</option><option value="each">每份</option></select></label>
 <label><span id="manualTitle">份量说明（可选）</span><input name="portion" id="manualPortion" maxlength="80" placeholder="如 1 盒" value="${esc(x.portion||'')}"></label></div>
 <p>按上方标示基准填写，未知请留空。修改已保存的食物时，显示的是本次实际摄入总量。</p>
 <div class="fields foodfacts"><label>能量 <select name="energyUnit" aria-label="能量单位"><option>kcal</option><option>kJ</option></select><input name="kcal" type="number" min="0" step="any" max="100000" inputmode="decimal" placeholder="未知留空" value="${x.v.kcal??''}"></label>${macroKeys.slice(1).map(field).join('')}</div>
 <details><summary>纤维、钠和其他营养素</summary><div class="fields foodfacts">${nutKeys.slice(4).map(field).join('')}</div></details>
 ${choice('manualEstimate','来自大致估算或聊天分析',x.estimate)}
 <p id="dietError"></p></form>`,'narrow',btn('加入这餐','saveManual','','primary full')]
}
actions.manualItem=()=>{captureMeal();itemPos=-1;manualRow={title:'',v:{}};openPanel(manualView)};
document.addEventListener('change',e=>{
 if(e.target.id!=='manualBase')return;
 const k=e.target.value,f=$('#manualPortion');f.value='';f.type=k==='total'?'text':'number';f.step='any';f.min='.01';f.max='10000';f.required=k!=='total';f.placeholder=f.required?'实际吃了多少':'如 1 盒';f.inputMode=f.required?'decimal':'text';
 $('#manualTitle').textContent=({gram:'吃了多少克',ml:'喝了多少毫升',each:'吃了几份',total:'份量说明（可选）'})[k]
});
actions.saveManual=()=>{
 const f=$('#manualFood');if(!f.reportValidity())return;
 const input=Object.fromEntries(new FormData(f)),base=input.base,mult=base==='total'?1:Number(input.portion)/(base==='each'?1:100);
 const v=nutrientsAt(k=>!input[k]?null:Number(input[k])*mult/(k==='kcal'&&input.energyUnit==='kJ'?4.184:1));
 try{
  ensure(mult>0);acceptItem(checkItem({title:input.title.trim(),portion:input.portion+({total:'',gram:' 克',ml:' 毫升',each:' 份'})[base],v,estimate:$('#manualEstimate').checked}))
 }catch{$('#dietError').textContent='请填名称和至少一个有效营养数值，并检查数量。'}
};

// A short plain-text interchange for future replies. Never send meals to a server.
const pastedFieldNames={纤维:'fiber',膳食纤维:'fiber',钠:'sodium',钙:'calcium',钾:'potassium',铁:'iron',镁:'magnesium',锌:'zinc',维C:'vitC',维D:'vitD',维B12:'vitB12',饱和脂肪:'sat'};
const mealFormatExample='08:00 | 早餐 | 水煮蛋2个、米饭150克 | 350 | 16.6 | 43.4 | 11 | 纤维=0.6';
function parseMealLine(raw,date){
 const line=raw.normalize('NFKC').trim();
 const a=line.split('|').map(w=>w.trim());
 if(a.length===1){
  const match=line.match(/^(\d{1,2}:\d\d)\s*(早餐|午餐|晚餐|加餐|练前餐|练后餐)?\s*(.+)$/);
  ensure(match);
  const time=match[1].padStart(5,'0'),items=match[3].split(/[,，、;；+]/).filter(x=>x.trim()).map(quickFood);
  ensure(items.every(Boolean));
  return checkMeal({id:makeMealId(),date,time,type:match[2]||mealType(time),items,memo:''})
 }
 ensure(a.length>=7&&a.length<=20&&a[2]&&a[0]);
 const v=nutrientsAt(()=>null),read=s=>{if(s==='?'||s==='—')return null;ensure(/^\d+(?:\.\d+)?$/.test(s));return Number(s)};
 macroKeys.forEach((k,i)=>v[k]=read(a[i+3]));
 let memo='';
 for(const pair of a.slice(7)){
  const eq=pair.indexOf('=');ensure(eq>0);const key=pair.slice(0,eq).trim(),val=pair.slice(eq+1).trim();
  if(key==='备注'){memo=val;continue}
  const k=pastedFieldNames[key];ensure(nutKeys.includes(k)&&v[k]===null);v[k]=read(val)
 }
 return checkMeal({id:makeMealId(),date,time:a[0].padStart(5,'0'),type:a[1],items:[{title:a[2],portion:'整餐',estimate:true,v}],memo})
}
let pasted=[];
actions.pasteMeals=()=>{
 pasted=[];
 openPanel(()=>['粘贴饮食分析',`<div class="foodscope">
 <label class="foodfield">哪一天<input type="date" id="pasteDay" value="${foodDate}" min="2000-01-01" max="${now()}"></label>
 <p>同一天每餐一行，可用时间和常见食物，也可直接粘贴我给你的分析行。</p>
 <textarea class="pastefood" id="pasteText" aria-label="饮食分析文本" placeholder="08:00 两个鸡蛋，一根香蕉&#10;12:30 一碗米饭，熟鸡胸肉100克"></textarea>
 <details><summary>聊天分析格式与示例</summary>
 <p>时间 | 餐次 | 食物与份量 | 千卡 | 蛋白质克 | 碳水克 | 脂肪克</p>
 <code>${mealFormatExample}</code>
 <p>餐次可选早餐、午餐、晚餐、加餐、练前餐、练后餐。未知数值写 ?。可在末尾用竖线添加纤维、饱和脂肪（克），钠、钙、钾、铁、镁、锌、维C（毫克），维D、维B12（微克）或备注。例如 | 钠=400 | 备注=油量不确定。</p></details>
 <div class="line"></div><div id="pastePreview" aria-live="polite"><p>粘贴后会在这里预览。保存前请复核日期、时间和份量。</p></div>
 <p id="dietError"></p></div>`,'narrow',btn('确认导入','commitMeals','','primary full','disabled')])
};
function previewMeals(){
 const raw=$('#pasteText').value.trim(),date=$('#pasteDay').value,area=$('#pastePreview'),button=$('[data-do="commitMeals"]');
 button.disabled=true;pasted=[];
 const rows=raw.split(/\n/).map(s=>s.trim()).filter(Boolean);
 if(!validDate(date)||date>now()||!rows.length||rows.length>30){area.innerHTML='<p>请确认日期，每次可录入同一天的 1–30 行。</p>';return}
 let failed=false;
 area.innerHTML=rows.map((line,i)=>{
  try{
   const m=parseMealLine(line,date),same=mealDuplicate(m)||mealDuplicate(m,pasted);
   if(!same)pasted.push(m);
   const a=combineFoods(m.items);
   return `<div class="parsedmeal"><h3>${m.time}　${m.type} ${same?'<small>重复，跳过</small>':''}</h3><p>${m.items.map(x=>esc(itemTitle(x))+' '+esc(itemCaption(x))).join('、')}</p>${mealSummary(a)}${m.memo?'<p>'+esc(m.memo)+'</p>':''}${m.tolerance?'<p>进食后 · '+esc(m.tolerance)+'</p>':''}</div>`
  }catch{failed=true;return '<p class="parsemsg">第 '+(i+1)+' 行有未识别的食物、时间或数值。请核对格式，未保存。</p>'}
 }).join('');
 button.disabled=failed||!pasted.length;button.textContent=failed?'请先修正格式':!pasted.length?'没有新增餐次':'确认导入 '+pasted.length+' 餐'
}
document.addEventListener('input',ev=>{if(['pasteText','pasteDay'].includes(ev.target.id))previewMeals()});
actions.commitMeals=()=>{
 if(!pasted.length||$('[data-do="commitMeals"]').disabled)return;
 saveFood(c=>{foodDate=pasted[0].date;c.meals.push(...pasted);reopenFood(c,foodDate)},'饮食已导入')
};

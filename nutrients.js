'use strict';
// All values are edible amounts. Standard entries are per 100 g. Label or
// chat-assisted estimates are per recorded portion. Null is always unknown.
const nutInfo={
 kcal:['能量','kcal'],protein:['蛋白质','g'],carb:['碳水','g'],fat:['脂肪','g'],fiber:['膳食纤维','g'],
 sat:['饱和脂肪','g'],sodium:['钠','mg'],potassium:['钾','mg'],calcium:['钙','mg'],iron:['铁','mg'],
 magnesium:['镁','mg'],zinc:['锌','mg'],vitC:['维生素 C','mg'],vitD:['维生素 D','μg'],vitB12:['维生素 B12','μg']
};
const nutKeys=Object.keys(nutInfo),macroKeys=nutKeys.slice(0,4),dailyTypes=['早餐','午餐','晚餐','加餐','练前餐','练后餐'];
const foodMap=new Map(FOODS.map(f=>[f.id,f]));
const foodGroupNames=[...new Set(FOODS.map(f=>f.group))];
const nutrientsAt=entries=>Object.fromEntries(nutKeys.map(k=>[k,entries(k)]));
const foodNum=(n,dp=1)=>Number.isFinite(n)?Number(n.toFixed(dp)).toLocaleString('zh-CN',{maximumFractionDigits:dp}):'—';
const qty=(n,k)=>foodNum(n,['kcal','sodium','potassium','calcium','magnesium'].includes(k)?0:k==='vitB12'?2:1);
const foodTime=t=>typeof t==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const minAt=t=>Number(t.slice(0,2))*60+Number(t.slice(-2));
const stampTime=t=>pad(t.getHours())+':'+pad(t.getMinutes());
const mealType=t=>minAt(t)<600?'早餐':minAt(t)<690?'加餐':minAt(t)<855?'午餐':minAt(t)<1020?'加餐':minAt(t)<1230?'晚餐':'加餐';
const mealsOn=d=>db.meals.filter(m=>m.date===d).sort((a,b)=>a.time.localeCompare(b.time));
const emptyFoodConfig=()=>({sex:'',activity:'',age:null,height:null,weight:null,kcal:null,monitor:false,avoid:'',lactose:false,steps:''});
db.meals??=[];db.foodDays??={};db.diet??={...emptyFoodConfig(),...(db.local?.diet||{})};
if(window.OFFLINE_CONFIG?.diet&&!db.dietChanged&&!Object.values(db.diet).some(Boolean))db.diet={...db.local.diet};
const dairyCheck=i=>i.food?['milk','lowmilk','skimmilk','yogurt','lowyogurt','greek','greekwhole','cheddar','mozzarella'].includes(i.food):/牛奶|酸奶|奶茶|鲜奶|乳清|冰淇淋|奶酪/.test(i.title)&&!/(无乳糖|零乳糖|0乳糖)/.test(i.title);
const showIntolerance=(s)=>db.diet.lactose&&s.meals.some(m=>m.items.some(dairyCheck));
const portionUnits=id=>({'克':1,...foodMap.get(id)?.units});
const gramCount=item=>item.food?item.amount*portionUnits(item.food)[item.unit]:null;
const itemTitle=item=>item.food?foodMap.get(item.food).name:item.title;
const itemCaption=item=>item.food?foodNum(item.amount,2)+item.unit+(item.unit==='克'?'':' ≈ '+foodNum(gramCount(item))+' 克'):item.portion||'整份';
const itemNumbers=item=>item.food?nutrientsAt(k=>{
 const v=foodMap.get(item.food).v[k];return Number.isFinite(v)?v*gramCount(item)/100:null
}):item.v;
function combineFoods(items){
 const values=items.map(itemNumbers),n=items.length;
 const known=nutrientsAt(k=>values.reduce((s,v)=>s+Number(Number.isFinite(v[k])),0));
 const total=nutrientsAt(k=>known[k]?values.reduce((s,v)=>s+(v[k]??0),0):null);
 const estimate=items.some(x=>x.estimate||x.food&&x.unit!=='克');
 return {total,known,n,estimate,missing:k=>n>0&&known[k]!==n,ready:k=>n>0&&known[k]===n}
}
const rollFood=(d,n=7)=>Array.from({length:n},(_,i)=>day(d,i-n+1));
function dayFood(d){
 const meals=mealsOn(d),data=combineFoods(meals.flatMap(m=>m.items));
 const full=meals.length>0&&db.foodDays[d]?.full===true;
 return {...data,meals,full}
}
const useMean=arr=>arr.length?arr.reduce((s,v)=>s+v,0)/arr.length:null;
const measureFor=(k,d)=>measures(k,rollFood(d)).map(x=>x.v).filter(x=>x>0);
const energyActivity=['低活动','轻度活动','活跃','高度活跃'];
// Health Canada / National Academies DRI EER, 19+, weight stability.
// Each equation includes habitual activity. No extra calories from the calendar.
const eerTerms={
 M:[[753.07,-10.83,6.50,14.10],[581.47,-10.83,8.30,14.94],[1004.82,-10.83,6.52,15.91],[-517.88,-10.83,15.61,19.11]],
 F:[[584.90,-7.01,5.72,11.71],[575.77,-7.01,6.60,12.14],[710.25,-7.01,6.54,12.34],[511.83,-7.01,9.07,12.56]]
};
function dietTargets(d,c=db.diet){
 const w=measureFor('weight',d),kg=c.weight||useMean(w)||db.profile.weight,h=c.height||db.profile.height,age=c.age||db.profile.age;
 const source=c.weight?'手动体重':w.length?'近 7 日晨重均值（'+w.length+' 天）':'档案体重';
 const adult=age>=19&&age<=49&&!c.monitor;
 const canCalc=adult&&c.sex&&kg>=30&&kg<=250&&h>=125&&h<=230;
 const energy=canCalc?eerTerms[c.sex].map(([a,b,u,v])=>Math.round((a+b*age+u*h+v*kg)/50)*50):[];
 const auto=energy[c.activity]||null;
 const kcal=adult?(c.kcal||auto):null;
 const protein=adult&&kg>=30&&kg<=250?Math.round(1.6*kg):null;
 const result=nutrientsAt(()=>null);
 if(adult){
  Object.assign(result,{kcal,protein,carb:kcal?Math.round(.55*kcal/4):null,fat:kcal?Math.round(.25*kcal/9):null,fiber:25,sodium:2000,calcium:800,potassium:2000,magnesium:330,iron:c.sex==='M'?12:c.sex==='F'?20:null,zinc:c.sex==='M'?12.5:c.sex==='F'?7.5:null,vitC:100,vitD:10,vitB12:2.4});
  if(kcal&&protein){
   const carbs=Math.round((kcal*.75-protein*4)/4);
   // Avoid incompatible goals with very atypical or manually entered values.
   result.carb=carbs>=.45*kcal/4&&carbs<=.7*kcal/4?carbs:null;
  }
 }
 return {kg,h,age,source,adult,energy,ref:result}
}
function singleDayRef(stats,target){
 return {...target.ref,sat:target.adult&&stats.ready('kcal')&&stats.total.kcal>0?stats.total.kcal/90:null}
}
const upperKeys=new Set(['sodium','sat']);
// WS/T 578.2–5, adult tolerable upper intake levels in the units in nutInfo.
const foodMax={calcium:2000,iron:42,zinc:40,vitC:2000,vitD:50};
function nutStatus(k,stats,t){
 const target=singleDayRef(stats,t)[k],v=stats.total[k];
 if(!stats.n)return ['待记录',''];
 if(!stats.known[k])return ['缺数据','muted'];
 if(t.adult&&foodMax[k]&&v>=foodMax[k])return ['核对高摄入','high'];
 if(!target)return [stats.missing(k)?'数据不全':'仅记录','muted'];
 if(k==='sodium'&&v>=target)return ['达到限量','high'];
 if(stats.missing(k))return ['数据不全','muted'];
 if(k==='sat')return stats.full?[v>target?'占比偏高':'占比内',v>target?'high':'good']:['待全天',''];
 if(k==='sodium')return [stats.full?'低于限量':'未到限量',''];
 if(!stats.full&&v<target)return [macroKeys.includes(k)?'距参考 '+qty(target-v,k)+' '+nutInfo[k][1]:'记录中',''];
 if(k==='kcal')return !stats.full?[v>target?'已超参考':'达到参考',v>target?'high':'good']:v<.95*target?['低于参考','low']:v>1.05*target?['高于参考','high']:['接近参考','good'];
 if(k==='carb'||k==='fat'){
  if(!stats.full||!stats.ready('kcal')||!stats.total.kcal)return ['达到参考','good'];
  const fraction=v*(k==='carb'?4:9)/stats.total.kcal,[lo,hi]=k==='fat'?[.2,.30]:[.5,.65];
  return fraction<lo?['占比偏低','low']:fraction>hi?['占比偏高','high']:['占比内','good']
 }
 if(k==='protein'&&t.kg&&v>2*t.kg)return ['高于常用范围','high'];
 if(v<target)return [k==='potassium'?'低于 AI 参考':'低于参考','low'];
 return ['达到参考','good']
}
function foodLogLines(d){
 const a=dayFood(d);
 return a.meals.map(m=>m.time+' '+m.type+' '+m.items.map(i=>itemTitle(i)+' '+itemCaption(i)).join('、')+(m.tolerance?' 进食后'+m.tolerance:'')+(m.memo?' （'+m.memo+'）':'')).join('\n')
}
function foodReviewText(d,n=1){
 const t=dietTargets(d);
 const list=rollFood(d,n).filter(x=>mealsOn(x).length);
 const totals=list.map(date=>{
  const a=dayFood(date),sport=dayActivity(date);
  return date+' · '+(a.full?'已记完':'未记完')+' · '+sport.label+(sport.start?' '+sport.start+(sport.end?'–'+sport.end:''):'')+'\n'+foodLogLines(date)+'\n'+(n===1?nutKeys:macroKeys).map(k=>nutInfo[k][0]+' '+(a.known[k]?qty(a.total[k],k)+nutInfo[k][1]:'未知')+(a.missing(k)&&a.known[k]?'（部分）':'')).join('，')
 });
 return ['饮食记录 · '+(n===1?d:'截至 '+d+' 的 '+n+' 天'),t.ref.protein?'蛋白质参考 '+t.ref.protein+' g，'+(t.ref.kcal?'能量参考 '+t.ref.kcal+' kcal':'待估算维持热量'):'',db.diet.lactose?'普通奶可能引起不适，优先无乳糖或非乳制品。':'',db.diet.avoid?'饮食限制或偏好：'+db.diet.avoid:'',...totals].filter(Boolean).join('\n')
}
function checkItem(x){
 if(x.food){
  ensure(foodMap.has(x.food)&&Number.isFinite(x.amount)&&x.amount>0&&Object.hasOwn(portionUnits(x.food),x.unit)&&gramCount(x)<=10000);
  return {food:x.food,amount:x.amount,unit:x.unit}
 }
 const r={title:plain(x.title,100),portion:plain(x.portion||'',80),estimate:!!x.estimate};
 ensure(r.title.trim());
 r.v=nutrientsAt(k=>{
  const v=x.v[k];if(v==null)return null;
  ensure(Number.isFinite(v)&&v>=0&&v<=100000);return v
 });
 ensure(nutKeys.some(k=>r.v[k]!==null));return r
}
function checkMeal(m){
 ensure(validDate(m.date)&&foodTime(m.time)&&Array.isArray(m.items)&&m.items.length>=1&&m.items.length<=60);
 ensure(typeof m.id==='string'&&/^[a-z0-9_-]{1,90}$/i.test(m.id));
 return {id:m.id,date:m.date,time:m.time,type:known(dailyTypes,m.type),items:m.items.map(checkItem),tolerance:known(['','无不适','腹胀或排气','腹痛或腹泻','其他不适'],m.tolerance||''),memo:plain(m.memo||'',320)}
}
function checkDiet(o){
 const r={sex:known(['','M','F'],o.sex),activity:known(['','0','1','2','3'],o.activity),monitor:!!o.monitor,lactose:!!o.lactose,steps:known(['','under5k','5to8','8to12','over12'],o.steps||''),avoid:plain(o.avoid||'',160)};
 for(const [k,low,high] of [['age',1,110],['weight',30,250],['height',125,230],['kcal',1200,6000]]){
  const v=o[k]??null;ensure(v===null||Number.isFinite(v)&&v>=low&&v<=high&&(k==='weight'||Number.isInteger(v)));r[k]=v
 }
 return r
}
function mergeNutrition(o,merged){
 const existed=new Set(merged.meals.map(m=>m.id)),hasMeals=new Set(merged.meals.map(m=>m.date));
 const changed=new Set();
 for(const m of (o.meals||[])){
  const clean=checkMeal(m);if(existed.has(clean.id))continue;
  merged.meals.push(clean);existed.add(clean.id);changed.add(clean.date)
 }
 for(const [d,info] of Object.entries(o.foodDays||{})){
  ensure(validDate(d));if(!merged.foodDays[d])merged.foodDays[d]={full:!!info.full,activity:known(['','rest','lift','shoot','ball','other'],info.activity||''),start:info.start?knownTime(info.start):'',end:info.end?knownTime(info.end):''}
 }
 for(const d of changed)if(hasMeals.has(d)&&merged.foodDays[d])merged.foodDays[d].full=false;
 const config=o.diet||o.local?.diet;
 if(config&&!db.dietChanged&&(!Object.values(db.diet).some(Boolean)||o.dietChanged)){merged.diet=checkDiet(config);merged.dietChanged=!!o.dietChanged}
}
function knownTime(s){ensure(foodTime(s));return s}
const dietRefs=[
 ['中国卫生行业标准 WS/T 578.1 · 能量与宏量营养素','https://www.nhc.gov.cn/ewebeditor/uploadfile/2017/10/20171017152901174.pdf'],
 ['WS/T 578.2 · 钙、镁、钾等常量元素','https://www.nhc.gov.cn/ewebeditor/uploadfile/2018/05/20180516113247253.pdf'],
 ['WS/T 578.3 · 铁、锌等微量元素','https://www.nhc.gov.cn/ewebeditor/uploadfile/2017/10/20171017153105952.pdf'],
 ['WS/T 578.4 · 脂溶性维生素','https://www.nhc.gov.cn/ewebeditor/uploadfile/2018/05/20180516113316628.pdf'],
 ['WS/T 578.5 · 水溶性维生素','https://www.nhc.gov.cn/ewebeditor/uploadfile/2018/05/20180516113333796.pdf'],
 ['加拿大卫生部 · 成年人能量需求方程与活动水平','https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/equations-estimate-energy-requirement.html'],
 ['WHO · 饱和脂肪、钠与膳食纤维','https://www.who.int/news-room/fact-sheets/detail/healthy-diet'],
 ['Morton 等 · 抗阻训练与蛋白质摄入','https://pubmed.ncbi.nlm.nih.gov/28698222/'],
 ['ISSN · 蛋白质与运动','https://pubmed.ncbi.nlm.nih.gov/28642676/'],
 ['美国 NIDDK · 乳糖不耐受与饮食选择','https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance/eating-diet-nutrition'],
 ['USDA · FoodData Central 数据库','https://fdc.nal.usda.gov/data-documentation/']
];

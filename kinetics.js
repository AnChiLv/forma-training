'use strict';
// Orthographic teaching models. Coordinates are illustrative, never an estimate of tension or activation.
const Kinetics=(()=>{
const D=Math.PI/180,cos=a=>Math.cos(a*D),sin=a=>Math.sin(a*D);
const add=([x,y],dx,dy)=>[x+dx,y+dy],ray=([x,y],angle,r)=>[x+r*cos(angle),y+r*sin(angle)];
const mean=(a,b,f=.5)=>a.map((v,i)=>v+(b[i]-v)*f);
const round=n=>Math.round(n*10)/10,P=a=>a.map(round).join(' '),M=a=>'M'+P(a),L=a=>'L'+P(a);
const at=(a,b,f,w=0)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1;return add(mean(a,b,f),-dy*w/n,dx*w/n)};
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const g=(s,t='',extra='')=>'<g transform="'+t+'" '+extra+'>'+s+'</g>';
const ink='#91846f',ivory='url(#knBone)',faint='#d7cbb7',cool='#245bde';
const path=(d,f='none',c='none',w=1,opt='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'" '+opt+'/>';
const dot=(a,rx,ry=rx,fill=ivory,c=ink,w=1)=>'<ellipse cx="'+round(a[0])+'" cy="'+round(a[1])+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'"/>';
const line=(a,b,c,w,opt='')=>path(M(a)+L(b),'none',c,w,opt);
const arc=(a,angle,stop,r)=>path(M(ray(a,angle,r))+'A'+r+' '+r+' 0 0 '+(stop>angle?1:0)+' '+P(ray(a,stop,r)),'none','#6797f1',1.6,'stroke-dasharray="3 4"');
const defs=`<defs>
 <linearGradient id="knBone" x1="0" y1="0" x2=".9" y2=".42"><stop stop-color="#ddcdb4"/><stop offset=".4" stop-color="#fff9eb"/><stop offset=".78" stop-color="#f4ecdd"/><stop offset="1" stop-color="#cbbca5"/></linearGradient>
 <linearGradient id="knMus" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="#aa3543"/><stop offset=".38" stop-color="#ef7765"/><stop offset=".65" stop-color="#e55850"/><stop offset="1" stop-color="#a03143"/></linearGradient>
 <linearGradient id="knShirt" x1="0" x2="1" y1="0" y2=".35"><stop stop-color="#4576fa"/><stop offset=".55" stop-color="#325fdb"/><stop offset="1" stop-color="#183fa0"/></linearGradient>
 </defs>`;
function bone(a,b,w=7){
 const q=(t,h)=>P(at(a,b,t,h*w));
 return path('M'+q(0,.98)+'C'+q(.18,.84)+' '+q(.16,.47)+' '+q(.43,.49)+'Q'+q(.83,.42)+' '+q(.94,.94)+'Q'+q(1.07,1.15)+' '+q(1.02,0)+'Q'+q(1.08,-1.18)+' '+q(.94,-1)+'C'+q(.75,-.4)+' '+q(.17,-.49)+' '+q(.06,-.91)+'Q'+q(-.08,-1.2)+' '+q(-.04,0)+'Q'+q(-.08,1.09)+' '+q(0,.98)+'Z',ivory,ink,1.1)+line(at(a,b,.19,-w*.21),at(a,b,.76,-w*.26),'#fffdf5',w*.32)
}
// Muscle fibres follow the line between bony landmarks, with two independent tendon lengths.
function belly(a,b,w,bend=0,tendon=.09){
 const pt=(t,s)=>P(at(a,b,t,s)),curve=s=>'C'+pt(.27,bend+s*w)+' '+pt(.59,bend+s*w)+' '+pt(1,0);
 return line(a,b,'#fdf9ed',2.8)+path(M(a)+curve(1)+'C'+pt(.59,bend-w)+' '+pt(.27,bend-w)+' '+P(a),'url(#knMus)','#aa3e40',1.2)+
 many(5,i=>path(M(a)+curve((i-2)*.33),'none','#ffd5ae',.75,'opacity=".61"'))+
 [0,1].map(k=>line(k?b:a,at(a,b,k?1-tendon:tendon,bend*tendon*2.6),'#ffe6cd',2.3)).join('')
}
function fan(a,b,tip,r=5){
 return path(M(a)+L(b)+L(tip)+'Z','url(#knMus)','#a43c40',1)+many(r,i=>line(mean(a,b,(i+.5)/r),tip,'#ffc6a3',.95,'opacity=".75"'))+line(mean(mean(a,b),tip,.86),tip,'#ffe1ca',2.8)
}
const pivot=(p,r=4)=>dot(p,r,r,cool,'#fff',2);
const mirror=s=>g(s,'translate(340 0) scale(-1 1)');
function skull(x,y,turn=0,front=false){
 return g(path('M-10 1 Q-11 -7 -18 -10 Q-27 -14 -26 -33 C-26 -63 26 -63 26 -33 Q27 -16 19 -11 Q13 -8 11 1 Q1 6 -10 1Z',ivory,ink)+
 path('M-18 -20Q-11 -27 -15 -38 M18 -20Q11 -27 15 -38 M-12 -10Q0 -15 12 -10','none',faint,1.5)+
 (front?g(dot([-10,-25],6,5,'#b6a68c')+dot([10,-25],6,5,'#b6a68c')+path('M-3 -15L0 -22L3 -15ZM-7 -9H7','#b6a68c',ink),'translate('+turn+' 0)'):''),
 'translate('+x+' '+y+')')
}
const spine=(start,n,gap=8)=>many(n,i=>g(path('M-10 -2Q-4 -5 0 -3Q5 -5 10 -2L8 2L3 2L0 5L-3 2L-9 2Z',ivory,ink,.85)+dot([0,0],2.3,2.8,'#ede2cc',faint,.6),'translate(170 '+(start+i*gap)+')'));
function chest(){
 const half=many(10,i=>{
  const x=42+Math.min(i,5)*4-Math.max(i-5,0)*3,y=82+i*9;
  const d='M176 '+y+' Q'+(170+x)+' '+(y-19)+' '+(170+x)+' '+(y+10)+' Q'+(169+x)+' '+(y+20)+' '+(194-i/2)+' '+(y+27);
  return path(d,'none','#b4a994',5.4)+path(d,'none','#f5eede',3.9)
 });
 return g(half+mirror(half),'','opacity=".78"')+spine(70,19,8);
}
function scapula(p,rot){
 return g(path('M-21 -10Q1 -14 13 -10L30 -15Q40 -8 29 -2L24 7Q16 15 7 39L-12 58Q-19 61 -17 46L-22 17Z',ivory,ink,1.15)+path('M-21 2Q-1 1 22 -11L33 -13Q39 -14 38 -9Q34 -5 26 -5L-3 8L-21 6Z',ivory,ink)+path('M-13 45Q-6 18 17 5M-17 17L-13 32','none','#b6a88f',1.3),'translate('+P(p)+') rotate('+rot+')')
}
function shoulder(k,t,move){
 const high=move==='lift'||move==='down',v=move==='down'?1-t:t,up=move==='shrug'?t:0,back=move==='row'?t:0,out=move==='reach'?t:0;
 const rot=high?-34*v:up*8+back*3-out*6;
 const c=[218-15*back+10*out-3*up,94-21*up-6*(high?v:0)+9*out];
 const sc=(x,y)=>add(c,x*cos(rot)-y*sin(rot),y*cos(rot)+x*sin(rot));
 const s=sc(36,-2),ang=high?84-108*v:move==='row'?37+42*t:move==='reach'?68-20*t:77;
 const e=ray(s,ang,69),w=ray(e,move==='row'?20-86*t:ang-(high?12+46*v:18),48);
 const front=k==='0-4'||k==='7-0',left=mirror(scapula([218,94],0)+bone([254,92],[267,158],10)+bone([267,158],[281,204],6)+bone([263,160],[275,205],4));
 let s1=chest()+spine(39,4)+skull(170,37)+g(left,'','opacity=".56"')+bone([172,91],sc(27,-11),5)+scapula(c,rot);
 s1+=bone(s,e,10)+dot(s,10)+bone(e,w,5.6)+bone(at(e,w,.04,-5),at(e,w,.98,-5),4.2)+dot(e,6);
 const draw={
  '0-0':()=>fan([170,34],[170,93],sc(31,-10))+fan([170,94],[170,132],sc(7,0))+fan([170,134],[170,211],sc(-17,4)),
  '4-1':()=>fan([170,32],[170,94],sc(25,-10)),
  '8-0':()=>fan([170,88],[170,128],sc(25,-10))+fan(sc(24,-9),sc(-18,5),[170,127]),
  '8-1':()=>fan([170,125],[170,213],sc(-17,4)),
  '0-2':()=>belly([175,78],sc(-19,1),6),
  '0-3':()=>fan([175,91],[175,124],sc(-16,53))+fan(sc(-19,8),sc(-16,53),[175,91]),
  '4-3':()=>many(4,i=>belly([178,38+i*6],sc(-19+i,-9),3,-2)),
  '0-5':()=>many(7,i=>fan([217+i%3*4,99+12*i],[224+i%3*4,107+12*i],sc(-18,3+8*i),3)),
  '1-0':()=>belly(sc(-19,-4),add(s,6,-8),9,-7),
  '1-1':()=>fan(sc(-19,8),sc(-16,44),add(s,5,-5)),
  '1-2':()=>belly(sc(-3,40),add(s,6,0),7,-1),
  '1-3':()=>belly(sc(-13,53),mean(s,e,.24),10,2),
  '7-0':()=>fan(sc(-18,-7),sc(-14,53),add(s,-6,-1),10),
  '0-4':()=>fan([188,111],[195,144],sc(16,-4)),
  '0-1':()=>belly(sc(16,-8),at(s,e,.5,-5),15,-16)+fan(sc(3,-4),add(s,8,-10),at(s,e,.5,-5)),
  '2-5':()=>fan([172,136],[172,221],mean(s,e,.2),12)+fan([172,220],[213,208],mean(s,e,.2)),
  '5-2':()=>belly(mean(s,e,.42),mean(e,w,.14),9,-7)
 };
 if(high)s1+=arc(s,84,-24,69);
 return [g(s1+draw[k]()+pivot(high?s:sc(-16,54)),'translate(0 21) scale(.915)'),front?'前面透视':k==='0-5'?'背面透视':'背面',high?'肩关节':'肩胛下角']
}

function neck(k,t){
 const side=k==='4-4',turn=['4-0','4-2','4-5','4-7'].includes(k),dx=side?14*t:turn?(k==='4-0'?-10:10)*t:2*t;
 const h=[170+dx,80],a=side?12*t:k==='4-6'?1.8*t:0;
 const ref=(x,y)=>add(h,x*cos(a)-y*sin(a),x*sin(a)+y*cos(a));
 const nodes=Array.from({length:8},(_,i)=>[170+dx*(1-i/7)**2,86+i*11]);
 const cord=nodes.map((p,i)=>g(path('M-17 -4Q-7 -6 0 -4Q9 -6 17 -3L17 1L8 3L0 6L-8 3L-17 1Z',ivory,ink)+dot([0,1],3,4),'translate('+P(p)+') rotate('+(a*(1-i/7))+')')).join('');
 const base=bone([170,177],[69,161],9)+bone([170,177],[271,161],9)+spine(173,6,9);
 const muscles={
 '4-0':()=>belly([162,177],ref(-26+13*t,-6),13,-7),
 '4-2':()=>belly([169,176],ref(27-17*t,-6),14,9),
 '4-4':()=>many(3,i=>belly(add(nodes[1+i],12,0),[212+8*i,162+7*i],5,1)),
 '4-5':()=>belly(add(nodes[1],0,0),add(nodes[0],14,0),6)+belly(add(nodes[0],14,0),ref(22,-8),6)+belly(nodes[1],ref(12,-7),6)+belly(nodes[0],ref(2,-6),4),
 '4-6':()=>many(5,i=>belly(add(nodes[i+3],15,0),add(nodes[i],2,-3),6,4)),
 '4-7':()=>belly([152,201],ref(-12+11*t,-6),13,-6)};
 return [base+cord+g(skull(0,0,turn?-10*t:0,k==='4-0'),'translate('+P(h)+') rotate('+a+') scale(1.4)')+muscles[k]()+pivot(ref(0,-3)),k==='4-0'?'正面 · 转头方向按本人':'后面 · 局部透视','枕骨下缘']
}
function elbow(k,t){
 const ext=k.startsWith('1'),a=[144,34],b=[144,134],rot=ext?-33+102*t:69-117*t,c=ray(b,rot,94),fore=at(b,c,.22,-4);
 let s=bone(a,b,14)+dot(a,14)+bone(b,c,8)+bone(at(b,c,.02,-9),at(b,c,1,-11),5)+dot(b,10)+arc(b,69,-48,75);
 s+=ext?belly(add(a,-9,k==='1-4'?-1:26),ray(b,rot+120,11),16+4*t,11):
 belly(add(a,k==='5-1'?2:9,k==='5-2'?39:0),fore,14+t*7,-14);
 return [s+pivot(b),'侧面 · 肘部','肘关节']
}
const pelvis=()=>{const half=path('M170 186Q185 185 191 171C212 148 245 160 233 184L218 197Q208 205 200 198L186 219Q176 228 170 217L173 211Q193 210 187 197Q173 195 170 186Z',ivory,ink);return half+mirror(half)+path('M151 178L170 208L189 178Z',ivory,ink)};
function trunk(k,t){
 const turns=['2-1','2-2'].includes(k),exhale=k==='2-3',bend=k==='3-10',f=k==='2-0'?17*t:0;
 const r=bend?13*t:0;
 const joint=(x,y)=>[170+(x-170)*cos(r)-(y-165)*sin(r)+(turns?18*t:0),165+(x-170)*sin(r)+(y-165)*cos(r)+f];
 const bones=g(chest(),'translate('+P(joint(170,42))+') rotate('+r+') scale('+(turns?1-.16*t:1)+' 1) translate(-170 -100)');
 const muscles={
 '2-0':()=>many(2,i=>{let u=joint(170+(i?15:-15),87),l=[i?181:159,194];return belly(u,l,19)+many(3,j=>{const [x,y]=mean(u,l,(j+1)/4);return line([x-11,y],[x+11,y],'#ffeece',2.2)})}),
 '2-1':()=>many(5,i=>belly(joint(124-i*2,70+14*i),[166,137+i*11],7,5)),
 '2-2':()=>many(6,i=>belly([227-i*5,166+i*3],joint(198-i*4,93+i*10),7,1)),
 '2-3':()=>many(8,i=>belly([226-8*t,100+i*9],[174,104+i*11],8,0)),
 '3-10':()=>fan([189,164],[212,162],joint(214,98))+belly([188,162],joint(188,109),11)
 };
 return [bones+pelvis()+muscles[k]()+pivot(joint(170,87)),bend?'后面 · 腰部':'正面 · 腹壁','胸廓下缘']
}
function hip(k,t){
 const front=['3-8','3-9'].includes(k),ad=['3-11','3-12','3-13'].includes(k);
 const base=g(pelvis(),'translate(0 -121)')+spine(9,6,10);
 const h=[208,77],a=ad?50+36*t:front?89-50*t:k==='3-0'?44+46*t:88-31*t,b=ray(h,a,120);
 const boneMap=bone(h,b,12)+dot(h,11)+bone([132,77],[132,197],12)+dot([132,77],11);
 
 const mus={
 '3-1':()=>fan([180,43],[231,39],add(h,9,6),9),
 '3-2':()=>fan([193,55],[229,47],add(h,9,5)),
 '3-3':()=>belly([175,68],add(h,9,3),10,3),

 '3-11':()=>belly([175,92],at(h,b,.5,6),13,2),
 '3-12':()=>belly([175,91],at(h,b,.31,6),10,1),
 '3-13':()=>fan(at(h,b,.19,5),at(h,b,.95,6),[173,94],9)
 };
 if(front||k==='3-0'){
  const p=[157,82],l=ray(p,a,119);
  const ilium=path('M102 32 Q140 12 188 42 L181 77 Q210 94 185 104 L153 92 L124 105 Q112 81 102 32Z',ivory,ink);
  const fibre=k==='3-0'?fan([105,37],[108,86],at(p,l,.34,6),10):front&&k==='3-8'?fan([128,37],[184,43],at(p,l,.22,-4)):belly([119,9],at(p,l,.22,-4),13,-35);
  return [ilium+bone(p,l,14)+dot(p,12)+fibre+arc(p,40,90,85)+pivot(p),'侧面 · 髋部','髋关节']
 }
 return [base+boneMap+mus[k]()+pivot(h),ad?'正面':k==='3-3'?'屈髋位 · 后面投影':'后面 · 骨盆','髋关节']
}
function knee(k,t){
 const bend=k==='3-4'||k==='6-5',a=[79,61],b=[185,66],c=ray(b,k==='6-5'?10+18*t:bend?7+86*t:93-86*t,115);
 const kneecap=ray(b,(k==='6-5'?10+18*t:bend?7+86*t:93-86*t)/2-90,16);
 let s=bone(a,b,15)+bone(b,c,13)+bone(at(b,c,.08,10),at(b,c,.93,10),4)+dot(b,13)+dot(kneecap,8);
 s+=k==='6-5'?belly(add(b,-6,3),at(b,c,.26,6),8,3):bend?belly(add(a,1,9),at(b,c,.12,9),18,16):
 belly(add(a,k==='3-5'?-6:k==='3-7'?46:17,-9),kneecap,17+3*t,-12)+line(kneecap,at(b,c,.18,-8),'#bf9a71',4);
 return [s+arc(b,8,93,91)+pivot(b),'侧面 · 膝部','膝关节']
}
function foot(k,t){
 const front=k==='6-2',coronal=k==='6-3'||k==='6-4';
 const a=[148,40],b=[151,158],r=coronal?(k==='6-3'?-18:18)*t:front?-25*t:28*t-12;
 const p=(x,y)=>add(b,x*cos(r)-y*sin(r),x*sin(r)+y*cos(r));
 let s=bone(a,b,13)+bone(add(a,17,5),add(b,12,2),5)+bone(add(a,0,-32),a,13)+dot(a,11);
 if(coronal){
  const sign=k==='6-3'?1:-1;
  s+=g(path('M-11 -9Q-21 -1 -31 22Q-32 39 3 36Q28 38 29 25L13 -6Z',ivory,ink)+many(5,i=>dot([-22+i*11,30],5-i*.38,8)),'translate('+P(b)+') rotate('+r+')')+belly(add(a,sign*15,14),add(b,sign*15,-8),12,-sign*6)+line(add(b,sign*15,-8),p(sign*12,20),'#b68062',3);
 }else{
 s+=g(path('M-22 22 Q-28 8 -12 -9 L9 -10 Q20 3 47 10 L86 17 Q94 25 77 26 L46 24 Q10 13 3 20Z',ivory,ink)+path('M31 8L38 21 M47 11L48 22 M67 17L66 24','none',faint,2),'translate('+P(b)+') rotate('+r+')');
 s+=front?belly([166,49],p(30,6),11,-6):belly([142,k==='6-0'?29:62],p(-19,13),k==='6-0'?21:14,17,.19)
 }
 return [s+pivot(b),coronal?'后面 · 足跟向你':'侧面 · 踝部','踝关节']
}


// Looking down on the bent elbow to show axial rotation around the humerus.
function overhead(k,t){
 const close=k==='2-4',x=k==='7-0'||k==='1-3'?1-t:t;
 const b=[223,121],hand=ray(b,-84+56*x,83);
 const tor=dot([146,122],84,48,ivory,ink)+dot([146,122],67,38,'#fbf7f0',faint)+dot([145,158],13,11);
 if(close){
  const e=ray(b,-14-88*t,77);
  return [tor+bone(b,e,11)+dot(b,12)+fan([135,73],[184,76],mean(b,e,.27),8)+arc(b,-100,-12,70)+pivot(b),'俯视 · 上方是胸前','肩关节']
 }
 const edge=[161,148],blade=path('M142 161Q177 159 210 119L214 136Q174 173 142 161Z',ivory,ink);
 const dest=ray(b,-12+56*x,13);
 return [tor+blade+bone(b,hand,6)+bone(add(b,4,3),add(hand,5,5),5)+dot(b,14)+belly(add(edge,0,k==='7-0'?-7:13),dest,11,k==='7-0'?-18:16)+arc(b,-84,-28,74)+pivot(b),'俯视 · 屈肘，前臂作指针','上臂转轴']
}
const motion={
 lift:['抬起上臂','放回身侧'],shrug:['肩胛上提','缓慢回落'],row:['肩胛后收','向前滑回'],reach:['肩带前移','回到原位'],down:['上臂内收','上臂抬回'],
 ext:['上臂外旋','转回前方'],int:['上臂内旋','缓慢转回'],press:['上臂合拢','重新打开'],turn:['轻轻转头','回到正中'],tilt:['头向侧倾','回到正中'],stabilize:['维持稳定','回到中立'],
 bend:['弯曲肘部','伸肘还原'],straight:['伸直肘部','屈肘还原'],abs:['靠近骨盆','回到原位'],twist:['躯干转动','回到正中'],draw:['腹壁收紧','腹壁回弹'],lean:['向一侧倾','回到正中'],
 extend:['伸髋起身','屈髋还原'],abduct:['大腿外展','收回中线'],adduct:['大腿内收','重新打开'],flex:['大腿抬起','缓慢放下'],knee:['膝盖伸直','小腿落下'],curl:['膝盖弯曲','小腿伸回'],toe:['脚尖下压','回到起点'],dorsi:['脚背勾起','脚尖落下'],out:['足底向外','缓慢回正'],inside:['足底向内','缓慢回正']
};
const keys={lift:'0-0 0-1 0-5 1-0 8-1',shrug:'4-1 4-3',row:'8-0 0-2 0-3',reach:'0-4',ext:'1-1 1-2',int:'7-0',down:'2-5 1-3',press:'2-4',turn:'4-0 4-2 4-5 4-7',tilt:'4-4',stabilize:'4-6',straight:'1-4 1-5',bend:'5-0 5-1 5-2',abs:'2-0',twist:'2-1 2-2',draw:'2-3',lean:'3-10',extend:'3-0',abduct:'3-1 3-2 3-3',adduct:'3-11 3-12 3-13',flex:'3-8 3-9',knee:'3-5 3-6 3-7',curl:'3-4 6-5',toe:'6-0 6-1',dorsi:'6-2',out:'6-3',inside:'6-4'};
const byId=Object.fromEntries(Object.entries(keys).flatMap(([m,s])=>s.split(' ').map(k=>[k,m])));
function model(k,t,m=byId[k]){
 const type=['ext','int','press'].includes(m)?overhead:['bend','straight'].includes(m)?elbow:['abs','twist','draw','lean'].includes(m)?trunk:
 ['turn','tilt','stabilize'].includes(m)?neck:['extend','abduct','adduct','flex'].includes(m)?hip:['knee','curl'].includes(m)?knee:['toe','dorsi','inside','out'].includes(m)?foot:shoulder;
 const [svg,view,point]=type(k,t,m);
 return {svg,view,point,phases:motion[m]}
}
function wrap(svg){return '<svg viewBox="0 0 340 235" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+defs+svg+'</svg>'}


function render(key){
 const item=model(key,.35),art=item.svg;
 return `<div class="kn" data-kn="${key}">
 <div class="knDrawing">${wrap(art)}<small>${item.view}</small></div>
 <div class="knTransport">${btn(I('play',17),'knPlay','','','aria-label="播放"')}<input class="knTime" type="range" min="0" max="1000" step="1" value="200" aria-label="演示进度">${btn('1×','knSpeed','','','aria-label="切换速度"')}</div>
 <div class="blPhases">${item.phases.map((s,i)=>btn(s,'knStep',i,i?'':'ison','aria-pressed="'+!i+'"')).join('')}</div>
 <div class="knKey"><b>红色</b> 肌肉示意　<i></i> ${item.point}</div></div>`
}
const memo=new WeakMap();
function state(el){
 if(!memo.has(el))memo.set(el,{t:.2,rate:1,on:!matchMedia('(prefers-reduced-motion: reduce)').matches});
 return memo.get(el)
}
function play(el){
 const s=state(el),t=(1-Math.cos(2*Math.PI*s.t))/2,k=el.dataset.kn;
 const draw=model(k,t).svg;
 $('.knDrawing svg',el).innerHTML=defs+draw;
 $('.knTime',el).value=Math.round(s.t*1000);
 const b=$('[data-do="knPlay"]',el);
 if(b.dataset.state!==String(s.on)){b.innerHTML=I(s.on?'pause':'play',17);b.setAttribute('aria-label',s.on?'暂停':'播放');b.dataset.state=s.on}
 for(const c of $$('.blPhases button',el)){
  const yes=c.dataset.id===(s.t<.5?'0':'1');
  if(yes!==c.classList.contains('ison')){c.classList.toggle('ison',yes);c.setAttribute('aria-pressed',yes)}
 }
}
actions.knPlay=(k,b)=>{const el=b.closest('.kn'),s=state(el);s.on=!s.on;play(el)};
actions.knSpeed=(k,b)=>{const s=state(b.closest('.kn'));s.rate=s.rate===1?.5:1;b.textContent=s.rate+'×'};
actions.knStep=(k,b)=>{const el=b.closest('.kn'),s=state(el);s.t=+k?.86:.39;s.on=false;play(el)};
document.addEventListener('input',e=>{if(!e.target.matches('.knTime'))return;const el=e.target.closest('.kn'),s=state(el);s.on=false;s.t=e.target.value/1000;play(el)});
let tm=0;
function frame(ms){
 requestAnimationFrame(frame);if(ms-tm<44||document.hidden||(!panel.open&&page!=='muscles'))return;
 const elapsed=Math.min(90,ms-tm);tm=ms;
 const el=$('.kn',panel.open?panel:$app);if(!el)return;
 const r=el.getBoundingClientRect();if(r.top>innerHeight||r.bottom<0||!r.width)return;
 const s=state(el);if(!s.on)return;
 s.t=(s.t+elapsed*s.rate/6300)%1;play(el)
}
requestAnimationFrame(frame);
return {render,byId,model,wrap};
})();

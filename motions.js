// Original, self-contained SVG movement studies. Screen coordinates, degrees clockwise.
// A repetition starts at the loaded position or the beginning of a mobility drill.
// The caller supplies a linear phase in [0,1]. No clock, dependencies, IDs or network I/O.
(() => {
  'use strict';
  const rad = Math.PI / 180, cos = a => Math.cos(a * rad), sin = a => Math.sin(a * rad);
  const f = a => Math.round(a * 100) / 100;
  const plus = ([x,y], dx, dy) => [x+dx,y+dy];
  const ray = (p, a, length) => plus(p, cos(a)*length, sin(a)*length);
  const mid = (a,b,t=.5) => [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const pt = p => p.map(f).join(',');
  const ang = (a,b) => Math.atan2(b[1]-a[1],b[0]-a[0])/rad;
  const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);

  // Two-link inverse kinematics. bend=1 bends in the clockwise direction.
  function joint(a,b,u,v,bend=1) {
    const d = dist(a,b) || .001;
    const t = Math.max(-1, Math.min(1,(u*u+d*d-v*v)/(2*u*d)));
    return ray(a, ang(a,b) + bend*Math.acos(t)/rad, u);
  }

  const blue='#245bff', sky='#93b5ff', ink='#18243a', gym='#2b3d57', gym2='#4a6183',
    steel='#9daec6', trim='#c7d5e7', skin='#ecc1a1', tan='#cd9576', shade='#b97c5a', hair='#18233a';
  const group = (tr,s) => '<g transform="'+tr+'">'+s+'</g>';
  const place = (p,a,s,x=1,y=1) => group('translate('+pt(p)+') rotate('+f(a)+') scale('+f(x)+' '+f(y)+')',s);
  const path = (d,fill,c='none',w=1,attr='') => '<path d="'+d+'" fill="'+fill+'" stroke="'+c+'" stroke-width="'+w+'" '+attr+'/>';
  const line = (a,b,c,w=2,attr='') => path('M'+pt(a)+'L'+pt(b),'none',c,w,attr);
  const dot = (p,r,c) => '<circle cx="'+f(p[0])+'" cy="'+f(p[1])+'" r="'+f(r)+'" fill="'+c+'"/>';
  const ellipse = (p,rx,ry,c,opacity=1) => '<ellipse cx="'+f(p[0])+'" cy="'+f(p[1])+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+opacity+'"/>';
  const box = (x,y,w,h,r,c) => '<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" rx="'+r+'" fill="'+c+'"/>';
  const screen = (vb, elements) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" width="100%" height="100%" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+elements+'</svg>';
  function floor(x,y,w,mat=false) {
    return ellipse([x,y+2],w*.44,6,gym2,.08)+line([x-w*.5,y],[x+w*.5,y],trim,1.3)
      + (mat ? box(x-w*.44,y-.6,w*.88,4,2,'#a6bce1') + box(x-w*.44,y-1,w*.88,2,1,'#cddcf5') : '');
  }
  // The arrow indicates the first half of the action even during the return.
  function route(points, t, color=blue) {
    const n=points.length-1, a=points[n-1], b=points[n], i=Math.min(n-1,Math.floor(t*n));
    const p=mid(points[i],points[i+1],t*n-i);
    return path('M'+points.map(pt).join('L'),'none',color,1.8,'stroke-dasharray="3 4" opacity=".68"')
      +place(b,ang(a,b),path('M-7,-5L0,0 -7,5','none',color,2.4))
      +dot(p,5,'#ffffff')+dot(p,3.6,color);
  }
  function trace(fn,t) {return route(Array.from({length:25},(_,i)=>fn(i/24)),t)}
  const cue = (a,b,t) => route([a,b],t);
  const shadow = p => ellipse(plus(p,7,12),21,2.2,ink,.15);

  // An articulated athlete. Separate silhouettes at each joint preserve proportions.
  function face(front=false) {
    if (front) return path('M-12,-3 Q-16,-5 -14,2 L-11,4 Q-8,15 -3,16 H3 Q8,15 11,4 L14,2 Q16,-4 12,-3 L12,-10 H-12Z',skin)
      + path('M-12,0 Q-18,-13 -11,-16 Q-8,-22 6,-18 Q18,-18 12,0 L9,-9 Q4,-6 -9,-9Z',hair)
      + path('M-8,-3L-4,-3 M4,-3L8,-3','none',gym,1.35)+path('M-2,8Q0,9 2,8','none',shade,1.1)
      + path('M0,-1L-1,4H1','none',tan,1);
    return path('M-10,6 Q-16,0 -12,-10 L6,-14 L12,-10 L13,-3 L16,2 L13,3 L12,10 Q12,15 4,13 L-5,11Z',skin)
      +path('M-12,6Q-21,-12 -9,-17 Q-3,-20 8,-18 L11,-19 L10,-17 Q17,-17 13,-10 Q10,-7 3,-8 Q1,-3 -1,-1 L-2,3 L-5,4 L-7,8Z',hair)
      +ellipse([-3,1],3,4,skin)+path('M-4,0Q-2,-2 -2,2','none',tan,1.2)
      +path('M8,-3L11,-3','none',ink,1.4)+dot([10.5,-.6],.75,ink)+path('M10,7H12','none',shade,1);
  }
  function head(S,tilt=0,nod=0,shift=0,front=false) {
    const C=plus(ray(ray(S,tilt-90,30),tilt,front?0:3),shift,0);
    const N=ray(C,tilt+90,7);
    return line(S,N,tan,16)+line(plus(S,3,1),plus(N,3,1),skin,11)
      +place(C,tilt+nod,face(front));
  }
  const belt = path('M-17,-8Q-2,-6 17,-9 L17,1Q1,4 -18,1Z',ink)
    +path('M-14,-5L-6,-4','none',gym2,1.3);
  function torso(H,S,front=false,headOptions={}) {
    const a=ang(H,S)+90;
    const {nod=0,shift=0,neck=a}=headOptions;
    const tee = front
      ? path('M-9,-89 Q-4,-79 9,-89 L25,-86 Q33,-76 28,-60 L21,-21 L22,-5 Q0,-1 -22,-5 L-21,-21 L-28,-60 Q-33,-76 -25,-86Z',blue)
        +path('M-26,-79L-20,-61 -15,-22 -19,-11 0,-16 19,-10 14,-21 21,-60 27,-79 29,-57 22,-28 23,-4 Q0,-1 -23,-4 L-21,-27 -29,-59Z','#1745c9')
        +path('M-10,-89Q0,-77 10,-89 M-21,-82L-23,-72 M21,-82L23,-72','none',sky,1.6)
        +path('M9,-68H16L14,-65H7Z','#f7faff')
      : path('M-8,-89 Q-19,-84 -19,-71 C-20,-56 -12,-41 -14,-28 L-17,-9 Q-10,-3 18,-8 L18,-19 L17,-42 Q23,-54 21,-68 Q20,-80 10,-86Z',blue)
        +path('M-16,-81C-11,-68 -11,-63 -3,-53 Q-12,-33 -7,-24 L3,-19 -9,-16 8,-11 -6,-9 -16,-10 -14,-32 -18,-56 Q-22,-71 -16,-81Z','#1645ce')
        +path('M-5,-86Q-18,-68 -6,-60Q7,-56 10,-81 M12,-70L18,-71 M-11,-44L-10,-32','none',sky,1.5)
        +path('M14,-69L19,-69L18,-67L13,-66Z','white');
    return head(S,neck,nod,shift,front)+place(H,a,tee+(front ? box(-22,-7,44,8,3,ink) : belt),1,dist(H,S)/81);
  }
  function shoe(A,angle=0,far=false,front=false) {
    const c=far ? '#475874' : ink;
    const design=front
      ? path('M-7,-5L7,-5L10,6Q10,11 5,12H-6Q-11,11 -10,6Z',c)+line([-9,10],[9,10],steel,3)+line([-4,1],[4,1],trim,1.4)+line([-4,4],[4,4],trim,1.4)
      : path('M-8,-5 L-2,-2 L4,-6 Q11,2 22,3 Q28,4 27,10 L25,12 H-8 Q-12,9 -8,-5Z',c)
        +path('M-9,7L2,7 L10,9 Q22,9 27,7 L27,10 Q24,13 7,12 H-8Z',far?steel:'#a5bad7')
        +path('M5,-2L2,2 M9,0L6,4 M12,2L9,5','none',trim,1.2)
        +path('M-7,2L-3,5 1,2','none',far?sky:blue,2);
    return place(A,angle,design);
  }
  function leg(H,K,A,opt={}) {
    const {far=false,foot=0,front=false}=opt;
    const flesh=far?tan:skin, dark=far?shade:tan, cloth=far?'#40506b':ink;
    const thigh=path('M-15,-6Q-4,-19 15,-8Q19,10 14,36Q10,58 9,68Q6,77 -5,76Q-12,73 -10,63L-15,35Z',flesh)
      +path('M-13,28Q-8,55 -6,62L-8,71Q-11,69 -11,60L-15,38Z',dark)
      +path('M-18,-8Q-10,-18 15,-12Q22,0 17,22L15,43Q2,49 -16,44L-19,17Q-22,-3 -18,-8Z',cloth)
      +path('M-16,-4L-8,5L-12,38L-15,40Z',far?gym2:gym)
      +path('M-14,10L-13,32 M-10,39H-4','none',far?steel:sky,1.5);
    const shin=path('M-8,-2Q0,-6 9,-2L7,22L5,64Q0,70 -5,64L-8,40Q-13,28 -10,16Z',flesh)
      +path('M-8,4Q-6,28 -4,34L-4,54L-6,54Q-8,38 -10,33Q-13,18 -8,4Z',dark)
      +box(-7,48,14,18,2,far?'#aabdd9':'#deebfc')
      +line([-6,51],[6,51],far?gym2:blue,1.7)+line([-6,54],[6,54],far?gym2:sky,1.3);
    return place(H,ang(H,K)-90,thigh,1,dist(H,K)/68)
      +place(K,ang(K,A)-90,shin,1,dist(K,A)/65)+shoe(A,foot,far,front);
  }
  function arm(S,E,W,opt={}) {
    const {far=false,hand='fist',angle=0,band=false}=opt;
    const flesh=far?tan:skin, dark=far?shade:tan;
    const upper=path('M-10,-3Q-6,-13 4,-10Q13,-8 12,9L10,20Q12,30 8,40L7,48Q3,56 -5,54Q-10,52 -8,42L-11,23Q-14,4 -10,-3Z',flesh)
      +path('M-10,-2Q-12,14 -5,21L-4,33L-7,44Q-15,13 -10,-2Z',dark)
      +path('M-3,17Q3,15 7,11','none',dark,1.2);
    const fore=path('M-7,0Q0,-6 7,-2 Q10,7 7,19 L4.7,41Q0,44 -5,41L-9,16Q-10,5 -7,0Z',flesh)
      +path('M-8,1Q-7,15 -2,28L-3,36L-5,36L-9,14Z',dark)
      +(band ? box(-6,31,12,5,1,ink)+box(-6,32,3,3,1,'#7798d3') : '');
    let palm='';
    if (hand==='flat') palm=place(W,angle,path('M-5,-4Q1,-6 5,-2L9,1 L18,2Q22,5 18,6 H-3Q-7,3 -5,-4Z',flesh)+line([7,3],[14,3],dark,.9));
    if (hand==='open') palm=place(W,angle,path('M-1,-5L12,-5Q22,-5 22,-1Q21,5 6,5L0,5Z',flesh)+path('M4,1L14,1','none',dark,1));
    if (hand==='fist') palm=place(W,angle,box(-6.5,-7,13,15,4,flesh)+line([-3,-2],[4,-2],dark,1.2));
    return place(S,ang(S,E)-90,upper,1,dist(S,E)/48)
      +place(E,ang(E,W)-90,fore,1,dist(E,W)/40)+palm;
  }
  const db = (W,angle=0,far=false) => place(W,angle,
    box(-14,-3,28,6,2,steel)+box(-18,-10,8,20,2,far?gym2:ink)+box(10,-10,8,20,2,far?gym2:ink)
    +box(-20,-7,3,14,1,steel)+box(17,-7,3,14,1,steel)
    +line([-15,-7],[-15,7],gym2,1.5)+line([13,-7],[13,7],gym2,1.5));
  const dbEnd = (W,far=false) => dot(W,12.3,far?gym2:ink)+dot(W,9.6,far?steel:gym2)+dot(W,7.6,far?gym2:ink)+dot(W,3,steel);
  const pulley = p => dot(p,12,gym2)+dot(p,9,steel)+dot(p,6,gym)+dot(p,2.5,trim);
  function seat(x,y,w,ground) {
    return line([x,y+8],[x,ground-4],steel,10)
      +box(x-w*.35,ground-7,w*.7,7,3,gym2)+box(x-w/2,y,w,12,4,gym)+box(x-w/2+3,y+2,w-6,2,1,gym2);
  }
  const standView = '0 0 400 300';
  // Feet planted and shoulders supported throughout. Upper arm foreshortens as it
  // moves across the chest. The forearm stays upright under the load.
  function press(t,incline,bar=false) {
    const H=[189,179], S=ray(H,incline?-150:-180,81);
    const K=[256,183], A=[260,248], delta=incline?3:0;
    const elbow=(j)=>plus(S,(35-delta)*cos(j*90)+delta,3-50*sin(j*90));
    const E=elbow(t), W=plus(E,0,-47);
    const plate=p=>dot(p,16,ink)+dot(p,12,gym2)+dot(p,8,gym)+dot(p,4,steel);
    const far=p=>plus(p,-13,-4);
    const back=ray([183,197],incline?-150:-180,145);
    return screen(incline?'2 -14 384 288':'22 42 320 240',
      floor(184,260,282)+shadow(A)
      +line([86,255],[86,incline?143:202],steel,10)
      +line([86,232],[193,232],trim,6)+line([190,202],[206,255],steel,10)
      +box(63,253,46,7,3,gym2)+box(184,253,46,7,3,gym2)
      +line(back,[183,197],gym,14)+line(plus(back,1,3),[178,200],gym2,2)
      +box(185,190,47,14,4,gym)
      +leg(far(H),far(K),far(A),{far:true})
      +(bar?box(57,122,8,133,2,steel)+box(57,122,36,5,2,gym2)+plate(far(W)):dbEnd(far(W),true))+arm(far(S),far(E),far(W),{far:true})
      +torso(H,S)+leg(H,K,A)
      +arm(S,E,W,{band:true})+(bar?plate(W):dbEnd(W))
      +trace(j=>plus(elbow(j),32,-45),t));
  }

  function row(t) {
    const H=[104,173], B=[101,92], S=plus(B,6-9*t,0), K=[169,150], A=[227,179];
    const W=mid([199,121],[123,135],t), E=joint(S,W,48,48);
    const far=p=>plus(p,8,-5);
    const hook=[294,142], handle=plus(W,16,0);
    return screen('26 23 316 237',
      floor(185,244,300)+seat(108,191,100,244)
      +line([119,230],[300,230],trim,10)
      +line([220,222],[255,149],steel,10)
      +line([222,203],[253,143],gym2,8)
      +box(297,45,14,199,3,steel)+box(284,237,43,7,2,gym2)
      +box(312,83,3,148,1,trim)+box(319,83,3,148,1,trim)
      +Array.from({length:7},(_,i)=>box(307,222-i*9-42*t,18,7,2,gym2)).join('')
      +line(hook,handle,gym,2)+pulley(hook)
      +path('M'+pt(plus(W,0,-10))+'L'+pt(handle)+'L'+pt(plus(W,0,10))+'Z','none',gym2,4)
      +arm(far(S),far(E),far(W),{far:true})
      +leg(H,far(K),far(A),{far:true,foot:-65})
      +torso(H,B)+leg(H,K,A,{foot:-65})+arm(S,E,W,{band:true})
      +cue([200,78],[139,87],t));
  }

  function pulldown(t) {
    const H=[200,239], B=[200,158], h=60+92*t;
    const hand=d=>[200+d*60,h+5];
    const armSide=(d)=>{
      const S=[200+d*27,155+4*t], W=hand(d);
      const E=joint(S,W,49,49,d);
      return arm(S,E,W,{hand:'none',band:d>0});
    };
    const thigh=(d)=>leg([200+d*13,238],[200+d*35,263],[200+d*39,325],{front:true});
    const bar=path('M116,'+f(h+13)+' l20,-8 h128 l20,8','none',gym,5)
      +path('M115,'+f(h+13)+' l20,-8 h16 M285,'+f(h+13)+' l-20,-8 h-16','none',ink,7);
    const grip=d=>place(hand(d),0,box(-8,-6,16,13,4,skin)+line([-3,-4],[-3,1],tan,1)+line([2,-4],[2,1],tan,1));
    return screen('-28 0 456 342',
      floor(200,337,266)+line([106,332],[106,24],trim,12)
      +line([106,24],[203,24],steel,10)+box(82,329,54,8,3,gym2)
      +line([200,24],[200,h+2],gym,2.5)+pulley([200,24])+dot([200,h-3],5,gym2)
      +seat(200,250,92,337)+torso(H,B,true)
      +thigh(-1)+thigh(1)+box(152,240,96,15,7,gym)+box(160,242,80,3,1.5,gym2)
      +armSide(-1)+armSide(1)+bar+grip(-1)+grip(1)
      +cue([299,80],[299,170],t));
  }

  function lateral(t) {
    const H=[200,138], B=[200,57];
    const side=d=>{
      const S=plus(B,27*d,0);
      function joints(p){
        const E=ray(S,90-d*(10+74*p),48);
        const W=ray(E,90-d*(6+86*p),47);
        return [E,W];
      }
      const [E,W]=joints(t);
      return arm(S,E,W,{band:d>0})+dbEnd(W)
        +trace(j=>plus(joints(j)[1],d*23,4),t);
    };
    const stance=d=>leg([200+12*d,138],[200+21*d,205],[200+24*d,270],{front:true});
    return screen(standView,floor(200,282,200)+stance(-1)+stance(1)+torso(H,B,true)+side(-1)+side(1));
  }

  function curl(t) {
    const H=[186,138], S=[186,57], K=[189,206], A=[186,271], E=plus(S,6,48);
    const back=p=>plus(p,14,-3);
    const reach=j=>ray(E,77-134*j,47), W=reach(t);
    return screen(standView,
      floor(194,283,173)+shadow(A)
      +leg(back(H),back(K),back(A),{far:true})
      +arm(back(S),back(E),back(W),{far:true})+dbEnd(back(W),true)
      +torso(H,S)+leg(H,K,A)+arm(S,E,W,{band:true})+dbEnd(W)
      +trace(j=>ray(E,65-109*j,81),t));
  }

  function pushdown(t) {
    const H=[145,139], S=ray(H,-78,81), K=[158,206], A=[152,271], E=plus(S,-4,48);
    const reach=j=>ray(E,-8+98*j,47), W=reach(t);
    const back=p=>plus(p,14,-4);
    const hook=[256,26], rope=ray(W,ang(W,hook),35);
    const end=p=>ray(p,ang(rope,p),10);
    const flare=plus(back(W),5*t,0);
    return screen(standView,
      floor(205,283,248)+shadow(A)
      +line([265,26],[289,26],steel,10)+box(283,22,12,261,3,steel)+box(260,276,58,7,2,gym2)
      +line([271,29],[271,255],steel,2)+line([278,29],[278,255],steel,2)
      +Array.from({length:8},(_,i)=>box(263,259-i*9-40*t,22,7,2,gym2)).join('')
      +line(hook,rope,gym,2)+pulley(hook)+dot(rope,4,gym2)
      +line(rope,end(flare),gym2,5)+dot(end(flare),5,gym)
      +arm(back(S),back(E),flare,{far:true})
      +leg(back(H),back(K),back(A),{far:true})
      +leg(H,K,A)+torso(H,S)
      +line(rope,end(W),ink,5)+dot(end(W),5,ink)
      +arm(S,E,W,{band:true})
      +trace(j=>ray(E,3+69*j,71),t));
  }

  function pushup(t) {
    const A=[67,231], W=[240,154];
    const S=ray(A,-26-22*t,214), H=mid(A,S,133/214), K=mid(A,S,65/214);
    const E=joint(S,W,47,41), far=p=>plus(p,10,-4);
    return screen('17 20 340 255',
      floor(187,255,312)
      +box(232,160,88,94,5,trim)+box(247,181,59,55,3,'#e8eff7')
      +box(226,159,100,12,4,gym2)+line([232,163],[320,163],steel,2)
      +arm(far(S),far(E),far(W),{far:true,hand:'flat'})
      +leg(far(H),far(K),far(A),{far:true,foot:44})
      +leg(H,K,A,{foot:44})+torso(H,S)+arm(S,E,W,{hand:'flat',band:true})
      +trace(j=>plus(ray(A,-26-22*j,145),-34,-32),t));
  }

  // Squat and hinge use different hip / knee rhythms. The heels remain fixed.
  function squat(t) {
    const A=[197,271], K=ray(A,-54-34*t,65), H=ray(K,-179+87*t,68);
    const tilt=32-29*t, S=ray(H,tilt-90,81);
    const W=ray(S,tilt+4,35), E=joint(S,W,45,38);
    const back=p=>plus(p,14,-4);
    return screen(standView,
      floor(200,283,188)+shadow(A)+arm(back(S),back(E),plus(W,4,-1),{far:true})
      +leg(back(H),back(K),back(A),{far:true})
      +leg(H,K,A)+torso(H,S)
      +db(plus(W,0,10),90)+arm(S,E,W,{band:true})
      +cue([127,196],[127,130],t));
  }

  function rdl(t) {
    const A=[187,271], K=ray(A,-95+11*t,65), H=ray(K,-122+26*t,68);
    const tilt=69-67*t, S=ray(H,tilt-90,81);
    const E=ray(S,95-14*t,48), W=ray(E,95-14*t,47), back=p=>plus(p,13,-4);
    return screen(standView,
      floor(198,283,200)+shadow(A)+leg(back(H),back(K),back(A),{far:true})
      +arm(back(S),back(E),back(W),{far:true})+dbEnd(back(W),true)
      +leg(H,K,A)+torso(H,S)+arm(S,E,W,{band:true})+dbEnd(W)
      +cue([252,230],[243,148],t));
  }

  function split(t) {
    const A=[247,271], R=[114,258], H=mid([184,200],[187,155],t);
    const K=joint(H,A,68,65,-1), L=joint(H,R,68,65,-1), S=ray(H,-81,81);
    const W=plus(S,30,15), E=joint(S,W,43,43);
    return screen(standView,
      floor(194,283,266)+shadow(A)
      +leg(H,L,R,{far:true,foot:51})
      +arm(plus(S,6,-4),plus(E,5,-4),plus(W,6,-4),{far:true})+leg(H,K,A)
      +torso(H,S)+arm(S,E,W,{band:true})
      +cue([137,202],[137,155],t));
  }

  function calf(t) {
    const lift=j=>ray([202,283],-149.04+43*j,23.32);
    const A=lift(t), K=plus(A,2,-65), H=plus(A,0,-133), S=plus(H,0,-81);
    const back=p=>plus(p,14,-3), E=plus(S,2,48), W=plus(E,7,40);
    return screen('-6 -16 416 312',
      floor(204,283,195)
      +leg(back(H),back(K),back(A),{far:true,foot:43*t})
      +arm(back(S),back(E),back(W),{far:true,hand:'open',angle:80})
      +leg(H,K,A,{foot:43*t})+torso(H,S)+arm(S,E,W,{band:true,hand:'open',angle:80})
      +cue([142,274],[142,245],t));
  }
  function bridge(t) {
    const S=[104,211], H=ray(S,-25*t,81), A=[240,217];
    const K=joint(H,A,68,65,-1), back=p=>plus(p,9,-4);
    const E=[151,221], W=[192,223];
    // Keep the head on the floor while the spine tilts around the shoulders.
    const body=torso(H,S,false,{neck:-90});
    return screen('27 64 284 213',
      floor(169,229,279,true)+shadow(A)+box(57,223,31,5,2,trim)
      +arm(back(S),back(E),back(W),{far:true,hand:'flat'})
      +leg(back(H),back(K),back(A),{far:true})
      +body+leg(H,K,A)+arm(S,E,W,{hand:'flat',band:true})
      +cue([162,181],[155,145],t));
  }

  function deadbug(t) {
    const S=[152,196], H=[233,196];
    // Near arm and far leg reach together. The other arm stays over its shoulder.
    const L=ray(plus(H,8,-2),-90+66*t,68), A=ray(L,-2*t,65);
    const E=ray(S,-90-81*t,48), W=ray(E,-90-81*t,41);
    return screen('7 -9 406 304.5',
      floor(210,214,412,true)+box(105,208,31,5,2,trim)
      +leg(plus(H,8,-2),L,A,{foot:-65+40*t,far:true})
      +arm([161,193],[161,145],[161,104],{hand:'open',angle:-90,far:true})
      +leg(H,[233,128],[298,128],{foot:-71})
      +torso(H,S)
      +arm(S,E,W,{band:true,hand:'open',angle:-90-81*t})
      +trace(j=>ray(S,-96-72*j,126),t)
      +trace(j=>plus(ray(plus(H,8,-2),-90+66*j,68),64,-45),t));
  }

  function bird(t) {
    const H=[154,137], S=[234,117], L=ray(plus(H,8,-3),90+82*t,68);
    const A=ray(L,180-8*t,65), E=ray(S,90-104*t,48), W=ray(E,90-104*t,41);
    return screen('-13 0 408 306',
      floor(187,212,419,true)
      +leg(plus(H,8,-3),L,A,{far:true,foot:159-55*t})
      +arm(plus(S,10,-3),[244,162],[244,202],{far:true,hand:'flat'})
      +leg(H,[154,205],[89,202],{foot:159})
      +torso(H,S,false,{nod:9})
      +arm(S,E,W,{hand:'flat',angle:-14*t,band:true})
      +trace(j=>ray(S,47-61*j,128),t)
      +trace(j=>plus(ray(plus(H,8,-3),124+46*j,68),-91,-45),t));
  }

  function wall(t) {
    const A=[184,271], K=plus(A,4,-65), H=plus(A,2,-133);
    // A slight forward lean follows the arms, maintaining forearm contact.
    const S=ray(H,-89+9*t*t,81);
    const E=[234,S[1]-Math.sqrt(Math.max(0,48*48-(234-S[0])**2))+14*(1-t)];
    const W=plus(E,-4,-40), back=p=>plus(p,2,-4);
    return screen('0 -48 464 348',
      floor(219,283,226)
      +box(241,-46,26,329,1,'#dce6f2')+line([241,-46],[241,283],steel,2)
      +leg(back(H),back(K),back(A),{far:true})
      +arm(back(S),back(E),back(W),{far:true,hand:'open',angle:-95})
      +leg(H,K,A)+torso(H,S)
      +arm(S,E,W,{band:true,hand:'open',angle:-95})
      +cue([285,57],[285,-1],t));
  }

  // Oblique overhead study. The upper arm rotates out of the floor plane, so its
  // projected length and the spacing of the shoulders vary through the turn.
  function rotate(t) {
    const B=[193,183], H=[264,161], D=[146,157];
    const armPoint=(j,r)=>plus(B,-29*cos(80*j)-.67*r*sin(152*j),
      -20*cos(80*j)-50*sin(80*j)+r*(cos(152*j)-.11*sin(152*j)));
    const T=armPoint(t,0), E=armPoint(t,48), W=armPoint(t,89);
    const U=plus(T,1,-13+10*t);
    const tee=path('M'+pt(U)+' Q212,137 258,144 L260,177 Q230,174 200,188 Q174,193 '+pt(U)+'Z',blue)
      +path('M'+pt(U)+' Q213,141 254,148 L253,154 Q211,144 '+pt(plus(U,-2,9))+'Z','#1949c9')
      +path('M'+pt(plus(U,5,5))+' Q210,146 231,147','none',sky,1.7)
      +line([200,171],[201,177],'white',2.6);
    const yaw=-9+15*t;
    const turn=ellipse([0,0],14,16,skin)
      +path('M-13,2 Q-18,-12 -10,-16 Q5,-22 13,-13 Q16,-8 13,1 L10,-9 Q3,-6 -9,-9Z',hair)
      +line([yaw-3,-3],[yaw,-3],ink,1.5)+line([yaw+3,-3],[yaw+6,-3],ink,1.5)
      +line([yaw,0],[yaw+1,4],tan,1.5)+line([yaw-2,8],[yaw+2,8],shade,1.3);
    return screen('0 0 432 324',
      path('M83,46 H351 L408,296 H129Z','#e1eafa')+line([129,296],[408,296],'#aec0dd',3)
      +box(119,135,47,62,7,'#b8c9df')+box(116,132,47,62,7,'#fbfdff')
      +arm(B,plus(B,0,48),plus(B,0,89),{hand:'open',angle:90,far:true})
      +leg(plus(H,14,10),[281,237],[345,233],{foot:85,far:true})
      +leg(H,[264,227],[328,223],{foot:85})
      +line([182,164],D,tan,17)+place(D,-91+7*t,turn)+tee
      +arm(T,E,W,{hand:'open',band:true,angle:ang(E,W)})
      +trace(j=>armPoint(j,125),t));
  }

  function hip(t) {
    const L=[158,245], H=ray(L,-90+14*t,68);
    const A=[231,240], K=joint(H,A,68,65,-1), S=plus(H,0,-81);
    const W=plus(H,7,-5), E=joint(S,W,46,42);
    return screen('20 22 360 270',
      floor(200,252,310,true)+shadow(A)
      +leg(H,L,[93,242],{far:true,foot:157})
      +arm(plus(S,12,0),plus(E,16,-2),plus(W,6,-2),{far:true})
      +leg(H,K,A)+torso(H,S)+arm(S,E,W,{band:true})
      +cue([176,149],[212,149],t));
  }

  function chin(t) {
    const H=[171,184], S=[171,103], E=[184,149], W=[222,170];
    const far=p=>plus(p,9,-4);
    return screen('84 20 200 150',
      box(125,118,9,150,3,steel)+box(121,92,15,66,5,gym2)
      +seat(192,201,120,278)
      +leg(H,[238,188],[241,253])
      +arm(far(S),far(E),far(W),{hand:'flat',far:true})
      +torso(H,S,false,{shift:7-8*t,nod:3*t})
      +arm(S,E,W,{band:true,hand:'flat'})
      +line([205,71],[246,71],steel,1.2,'stroke-dasharray="3 3"')
      +cue([153,70],[128,70],t));
  }

  function cat(t) {
    const H=[152,155], S=[230,135], a=ang(H,S)+90;
    const W=[230,224], E=[230,183], K=[152,223], A=[87,220];
    const back=p=>plus(p,10,-4), curve=10-25*t;
    const spine=place(H,a,
      path('M-15,-8 Q'+f(-17+curve*1.85)+',-48 -17,-77 Q-14,-91 8,-88Q21,-83 19,-66 Q'+f(16+curve*1.7)+',-40 16,-7 Q-2,-3 -15,-8Z',blue)
      +path('M-14,-12 Q'+f(-10+curve*1.75)+',-48 -13,-75','none','#1443cc',5)
      +path('M-10,-14 Q'+f(-9+curve*1.68)+',-48 -10,-73','none',sky,1.3)+belt);
    const neckTilt=a-26+60*t;
    return screen('32 46 308 231',
      floor(186,230,297,true)
      +arm(back(S),back(E),back(W),{hand:'flat',far:true})
      +leg(back(H),back(K),back(A),{foot:158,far:true})
      +leg(H,K,A,{foot:158})+head(S,neckTilt,-3+11*t)+spine+arm(S,E,W,{hand:'flat',band:true})
      +cue([181,105],[176,77],t));
  }

  function walk(t,phase) {
    const p=sin(phase*360), H=[188,138], S=plus(H,0,-81);
    const step=(j,far)=>{
      const B=far?plus(H,13,-4):H, K=ray(B,87-51*Math.max(j,0),68);
      const A=ray(K,93+19*Math.max(j,0),65);
      return leg(B,K,A,{far,foot:7*Math.max(j,0)});
    };
    const swing=(j,far)=>{
      const B=far?plus(S,10,-3):S, E=ray(B,94-31*j,48);
      const W=ray(E,31-25*j,47);
      return arm(B,E,W,{far,band:!far});
    };
    return screen(standView,
      floor(204,283,209)+swing(p,true)+step(-p,true)
      +step(p,false)+torso(H,S)+swing(-p,false)
      +cue([272,203],[268,174],Math.abs(p)));
  }

  function chair(t) {
    const A=[218,271], H=mid([166,204],[216,138.1],t), K=joint(H,A,68,65,-1);
    const tilt=21*(1-t)+18*sin(t*180), S=ray(H,tilt-90,81);
    const E=ray(S,38+tilt,44), W=ray(S,10+tilt,14), back=p=>plus(p,14,-4);
    return screen(standView,
      floor(194,283,236)+shadow(A)
      +box(88,79,12,204,1,'#dce6f2')+line([100,79],[100,283],steel,2)
      +line([108,278],[108,137],steel,8)+line([176,225],[180,278],steel,8)
      +box(100,117,17,65,6,gym2)+box(100,222,90,12,4,gym)+line([106,225],[183,225],gym2,2)
      +arm(plus(S,6,0),plus(E,7,-6),plus(W,-8,-4),{far:true})
      +leg(back(H),back(K),back(A),{far:true})+leg(H,K,A)+torso(H,S)
      +arm(S,E,W,{band:true,hand:'open',angle:-160+tilt})
      +cue([140,186],[140,120],t));
  }

  // Prone W: an overhead view shows the elbow shape. A separate profile inset
  // distinguishes a small upward lift from sliding the arms along the mat.
  function prone(t) {
    const B=[151,82], H=[151,155];
    const side=d=>{
      const S=plus(B,d*(27-t),-2*t);
      const E=plus(B,d*(62-t),31-6*t), W=plus(B,d*(94-2*t),5-9*t);
      return line(plus(B,d*26,6),plus(B,d*62,38),'#c4d2e8',14)
        +line(plus(B,d*62,38),plus(B,d*107,3),'#c4d2e8',12)
        +arm(S,E,W,{hand:'open',angle:ang(E,W),band:d>0});
    };
    const legs=d=>{
      const A=[151+d*24,266];
      return leg([151+d*12,155],[151+d*18,213],A,{front:true})
        +place(A,0,box(-9,-6,18,26,7,ink)+box(-6,-4,12,19,5,gym2)
          +path('M-4,-1H4 M-4,3H4 M-4,7H4','none',steel,1.2));
    };
    const back=place(H,0,path('M-10,-86L-29,-82 Q-32,-72 -28,-60 L-20,-26 L-22,-5 Q0,1 22,-5 L20,-26 L28,-60 Q32,-72 29,-82 L10,-86Z',blue)
      +path('M-25,-80Q-23,-52 -16,-36 L-18,-14 L-8,-9 M25,-80Q23,-52 16,-36 L18,-14 L8,-9','none','#1242cd',4)
      +path('M-10,-85 Q0,-80 10,-85 M-5,-63H5','none',sky,2),1,.9);
    const inset=
      dot([330,131],61,'#d4dfef')+dot([330,131],59,'#fbfdff')
      +box(277,151,106,4,2,steel)+box(335,145,42,7,3,trim)
      +place([281,131],0,
        path('M0,-16 Q16,-18 33,-16 Q57,-13 53,8 Q47,19 4,15Z',blue)
        +line([43,1],[70,-2],tan,14)+place([73,-3],90,face())
        +arm([45,0],[7,9-8*t],[37,14-10*t],{hand:'open',angle:-2,band:true}))
      +cue([301,112],[301,92],t);
    return screen(standView,
      box(17,11,251,280,15,'#e0e9f8')
      +box(119,33,64,38,8,'#c5d4ec')+box(119,30,64,38,8,'#fbfdff')
      +legs(-1)+legs(1)+line(B,[151,62],tan,17)+back
      +ellipse([151,53],14,18,hair)+path('M141,45Q147,39 154,40','none',gym2,2)
      +side(-1)+side(1)+inset);
  }

  function side(t) {
    const B=[128,178], H=[209,178], T=plus(H,0,-12);
    const K=ray(T,-31*t,68), A=ray(K,-31*t,65);
    const W=[193,153];
    return screen('1 14 392 294',
      floor(197,213,417,true)
      +arm([126,201],[79,204],[39,205],{hand:'open',angle:180,far:true})
      +box(67,191,54,10,4,trim)
      +leg([209,190],[277,198],[342,201],{far:true,foot:-90,front:true})
      +torso(H,B,true)
      +leg(T,K,A,{foot:-90-31*t,front:true})
      +arm([128,151],[161,126],W,{hand:'open',angle:33,band:true})
      +trace(j=>ray(T,-5-28*j,164),t));
  }

  function balance(t) {
    const hold=Math.min(1,t*2.8), load=Math.min(1,t*5);
    const x=200-17*load, H=[x,139], B=[x,58];
    const R=[x-13,139], A=[182,271];
    const L=[x+13,139], K=[218-5*load,206-32*hold], F=plus(K,3,65);
    const arms=d=>{
      const S=plus(B,d*27,0), E=plus(S,d*9,47), W=plus(E,d*5,40);
      return arm(S,E,W,{hand:'open',angle:90-d*8,band:d>0});
    };
    return screen(standView,
      floor(200,283,220)
      +leg(R,[182-7*load,206],A,{front:true,far:true})
      +leg(L,K,F,{front:true})+torso(H,B,true)+arms(-1)+arms(1)
      +cue([253,273],[253,237],hold));
  }

  // Both machines rotate around the anatomical knee axis. The roller sits
  // anterior to the shin for extension and behind the distal calf for the curl.
  function legMachine(t,curl) {
    const H=[150,176], K=[218,172], S=ray(H,-98,81);
    const a=curl ? 5+93*t : 90-89*t, A=ray(K,a,65);
    const pad=ray(ray(K,a,52),a+(curl?90:-90),18);
    const back=p=>plus(p,10,-4), E=plus(S,0,48), W=plus(E,20,35);
    const restraint=curl ? line([172,150],[197,150],gym,18)+line([171,147],[197,147],gym2,3)
      +line([197,150],K,steel,6)+dot([196,150],5,steel)
      : line([169,153],[187,153],gym,15)+line([169,150],[187,150],gym2,3)
        +line([179,153],[179,197],steel,5)+dot([179,153],4,steel);
    return screen('17 9 348 261',
      floor(183,262,302)
      +box(68,60,10,202,4,steel)+line([88,65],[88,251],trim,4)
      +line([98,65],[98,251],trim,4)
      +Array.from({length:7},(_,i)=>box(79,242-i*9-30*t,26,7,2,gym2)).join('')
      +line([71,65],[101,65],steel,8)+line([74,215],[155,215],steel,9)
      +box(60,253,155,9,4,gym2)+line([126,255],[143,194],steel,13)
      +line([128,185],[114,85],gym,14)+line([125,181],[111,89],gym2,3)
      +line([131,195],[192,190],gym,14)+line([143,203],K,steel,8)
      +arm(back(S),back(E),back(W),{far:true,hand:'open',angle:70})
      +leg(back(H),back(K),back(A),{foot:a-82,far:true})
      +leg(H,K,A,{foot:a-82})+torso(H,S)+restraint
      +arm(S,E,W,{hand:'open',angle:72,band:true})
      +line(K,pad,steel,6)+dot(K,8,gym2)+dot(K,3,trim)
      +dot(pad,11,gym)+dot(pad,7,gym2)+dot(pad,2,steel)
      +trace(j=>plus(ray(K,curl?6+68*j:74-80*j,86),20,0),t));
  }

  // Front elevation of the padded machines. Slightly elevated viewpoint so
  // that forward travel is visible. The forearms are foreshortened in depth.
  function paddedMachine(t,fly) {
    const B=[200,84], H=[200,165];
    const frame=floor(200,273,300)
      +box(66,34,12,237,4,steel)+box(78,35,22,9,3,steel)
      +line([84,46],[84,261],trim,4)+line([94,46],[94,261],trim,4)
      +Array.from({length:9},(_,i)=>box(78,249-9*i-42*t,24,7,3,gym2)).join('')
      +line([73,251],[198,251],steel,10)
      +box(56,265,58,8,3,gym2)+box(153,265,94,8,3,gym2)
      +box(188,28,24,153,5,steel)+box(170,54,60,115,9,gym2)
      +box(174,58,52,107,7,gym)+seat(200,181,96,273);
    function seatedLeg(d) {
      return leg([200+d*13,166],[200+d*34,197],[200+d*39,261],{front:true});
    }
    let hardware='', athlete='', pads='', cues='';
    for(const d of [-1,1]) {
      const S=plus(B,d*27,0);
      if (fly) {
        // Forearms stay upright. Elbows begin in front of the shoulder line.
        // The vertical pads move on tangents to the two horizontal arcs.
        const a=18+82*t;
        const E=plus(S,d*47*cos(a),8+24*sin(a));
        const W=plus(E,0,-36), P=plus(E,-d*12*sin(a),7*cos(a)-10);
        const axis=[200+d*27,179], lever=plus(P,0,75);
        hardware+=line(axis,lever,steel,8)+dot(axis,7,gym2)+dot(axis,3,trim);
        athlete+=arm(S,E,W,{hand:'open',angle:-90,band:d>0});
        pads+=line(lever,P,steel,6)+dot(lever,5,gym2)
          +place(P,0,box(-6,-15,12,30,4,ink)+box(-4,-12,8,24,3,gym2)
            +line([-1,-8],[-1,8],steel,1.5));
        cues+=trace(j=>[200+d*(88-57*j),24+11*sin(90*j)],t);
      } else {
        // Pads contact the outer upper arm just proximal to the elbow.
        // The elbow stays bent and the relaxed hands travel in front.
        const a=90-d*(15+68*t);
        const E=ray(S,a,48), W=plus(E,-d*(15-3*t),18+4*t);
        const P=ray(ray(S,a,36),a-d*90,15);
        const U=ray(S,a-d*90,23);
        hardware+=line(S,U,steel,8)+line(U,P,steel,8)+dot(S,10,gym2)
          +dot(P,10,gym2);
        athlete+=arm(S,E,W,{hand:'open',angle:ang(E,W),band:d>0});
        pads+=place(P,a,box(-14,-7,28,14,5,ink)+box(-12,-5,24,10,4,gym2)
          +line([-7,-1],[7,-1],steel,1.6));
        cues+=trace(j=>ray(S,90-d*(24+63*j),72),t);
      }
    }
    return screen('6 -1 388 291',
      frame+hardware+seatedLeg(-1)+seatedLeg(1)+torso(H,B,true)+athlete+pads+cues);
  }

  function roman(t) {
    // The pelvis turns over the top edge of the thigh support. Stop at the
    // continuation of the leg line, leaving the lumbar spine and neck neutral.
    const H=[177,136], K=ray(H,135,68), A=ray(K,135,65);
    const tilt=104-59*t, S=ray(H,tilt-90,81);
    const E=ray(S,tilt+38,44), W=ray(S,tilt+10,14);
    const pad=ray(ray(H,135,32),45,23), roller=ray(ray(A,-45,15),225,16);
    const far=p=>plus(p,9,-4);
    const frame=floor(192,276,304)
      +box(49,266,216,10,4,steel)+box(44,266,35,10,3,gym2)+box(239,266,33,10,3,gym2)
      +line([106,267],[190,183],steel,12)+line([182,191],[242,268],steel,10)
      +line([127,246],[175,198],gym2,5)
      +line([123,253],roller,steel,8)+line([190,183],pad,steel,10)
      +place(A,45,box(-16,12,57,8,3,gym2)+line([-12,13],[36,13],gym,2))
      +place(pad,-45,box(-23,-7,46,15,5,gym)+line([-19,3],[19,3],gym2,2));
    return screen('9 6 356 267',
      frame+leg(far(H),far(K),far(A),{far:true,foot:45})
      +arm(plus(S,5,-4),plus(E,6,-4),plus(W,-8,-4),{far:true})
      +leg(H,K,A,{foot:45})+torso(H,S)
      +arm(S,E,W,{hand:'open',angle:-160+tilt,band:true})
      +dot(roller,11,gym)+dot(roller,7,gym2)+dot(roller,2.5,steel)
      +trace(j=>ray(H,14-59*j,149),t));
  }

  // The weight stack moves on fixed guide rods. Screen-plane dimensions are
  // schematic. On every hands-free machine the fingers remain off the handles.
  const stack = (x,bottom,top,t) =>
    box(x-15,top,9,bottom-top,3,steel)+box(x-15,top,34,8,3,steel)
    +line([x+3,top+6],[x+3,bottom-8],trim,3)+line([x+13,top+6],[x+13,bottom-8],trim,3)
    +Array.from({length:8},(_,i)=>box(x-4,bottom-18-i*9-30*t,24,7,2,gym2)).join('')
    +box(x-21,bottom-8,46,8,3,gym2);
  function sideSeat(H,tilt,ground) {
    return seat(H[0]+10,H[1]+18,72,ground)
      +place(H,tilt,box(-31,-98,13,107,5,gym)+box(-29,-94,3,97,1.5,gym2));
  }
  function restingArm(S,far=false,compact=false) {
    const E=plus(S,compact?1:7,47), W=plus(E,compact?26:32,compact?30:24);
    return arm(S,E,W,{far,hand:'open',angle:compact?47:37,band:!far});
  }

  function legpress(t) {
    const H=[136,164], S=ray(H,-105,81), A=[232+34*t,180], K=joint(H,A,68,65,-1);
    const far=p=>ray(p,-60,10);
    // Both soles stay on the translating footplate, including at the soft-knee stop.
    const plate=place(A,-60,box(-31,12,84,11,3,gym2)+box(-27,12,76,3,1,ink)
      +Array.from({length:9},(_,i)=>line([i*8-21,17],[i*8-18,20],steel,1)).join(''));
    return screen('15 11 332 249',
      floor(181,248,308)+stack(50,248,52,t)
      +line([53,236],[312,236],steel,9)+box(294,239,35,9,3,gym2)
      +line([167,222],[318,222],trim,6)
      +box(A[0]+3,216,46,16,3,gym2)
      +line(plus(A,27,40),plus(A,15,7),steel,10)+plate
      +sideSeat(H,-15,248)+restingArm(far(S),true)
      +leg(far(H),far(K),far(A),{far:true,foot:-60})
      +leg(H,K,A,{foot:-60})+torso(H,S,false,{nod:8})+restingArm(S)
      +cue([244,108],[291,108],t));
  }

  function hipMachine(t,inward) {
    const H=[200,147], B=[200,66], open=inward?1-t:t;
    // Perspective from slightly above. The distal thigh pads, pivoting rails and
    // the corresponding footrests turn together as a unit on each side.
    const a=(inward?14:7)+(inward?31:38)*open;
    let pivots='', legs='', pads='', cues='';
    for(const d of [-1,1]) {
      const h=plus(H,d*13,0), K=plus(h,d*68*sin(a),43*cos(a));
      const A=plus(K,d*7*sin(a),59), base=plus(A,0,15);
      const inside=inward?-1:1;
      const P=plus(mid(h,K,.76),d*inside*17,-inside*6*open);
      const end=[P[0],base[1]-6], hub=[200+13*d,210];
      pivots+=line(hub,end,steel,7)+line(P,end,steel,7)+line(end,base,gym2,7)
        +box(base[0]-16,base[1]-3,32,7,2,gym2)+dot(hub,7,gym)+dot(hub,3,steel);
      legs+=leg(h,K,A,{front:true,foot:d*6*open});
      pads+=place(P,-d*open*9,
        box(-7,-15,14,30,5,ink)+box(-5,-12,10,24,4,gym2)+line([0,-7],[0,7],steel,1.5))
        +dot(end,5,gym2)+dot(end,2,trim);
      const p=[200+44*d,134], q=[200+88*d,130];
      cues+=inward?cue(q,p,t):cue(p,q,t);
    }
    return screen('7 -2 384 288',
      floor(200,273,326)+stack(72,273,52,t)+line([73,253],[200,253],steel,9)
      +box(166,38,68,120,9,gym2)+box(170,41,60,110,7,gym)+seat(200,169,93,273)
      +pivots+legs+torso(H,B,true)
      +arm([173,66],[171,108],[204,86],{hand:'open',angle:-32,far:true})
      +arm([227,66],[229,108],[196,86],{hand:'open',angle:-148,band:true})
      +pads+cues);
  }

  function seatedcalf(t) {
    const H=[136,163], S=[136,82], ball=[222,241];
    // Rotate the shoe about the ball of the foot. Hip and forefoot stay fixed.
    const a=-6+45*t, A=ray(ball,-149.036+a,Math.hypot(20,12)), K=joint(H,A,68,65,-1);
    const Q=plus(mid(H,K,.8),0,-19), far=p=>plus(p,6,-3);
    return screen('11 7 356 267',
      floor(189,264,312)+stack(284,264,53,t)
      +line([96,257],[283,257],steel,8)+seat(135,181,63,264)
      +line([278,211],[239,211],trim,7)
      +box(214,241,28,21,2,gym2)+box(213,240,31,5,2,gym)
      +line([249,90],[249,210],steel,8)+box(243,Q[1]-10,12,28,3,gym2)
      +line(Q,[249,Q[1]],steel,9)
      +restingArm(far(S),true,true)+leg(far(H),far(K),far(A),{foot:a,far:true})
      +leg(H,K,A,{foot:a})+torso(H,S)+restingArm(S,false,true)
      +place(Q,ang(H,K),box(-17,-7,34,14,5,ink)+box(-14,-5,28,10,4,gym2)
        +line([-9,-2],[9,-2],steel,1.5))
      +cue([174,242],[174,214],t));
  }

  function bike(_,phase) {
    // Constant-speed crank. Each pedal is the contact point on its shoe.
    // The nearer knee extends through the first half and flexes on the second.
    const H=[118,157], S=ray(H,-109,81), O=ray(H,20,104), angle=-44;
    const ball=A=>ray(A,angle+Math.atan2(12,16)/rad,20), C=ball(O);
    const crank=200+360*phase;
    function pedal(far) {
      const A=ray(O,crank+(far?180:0),24), K=joint(H,A,68,65,-1), P=ball(A);
      return line(C,P,far?steel:gym2,5)
        +leg(H,K,A,{foot:angle,far})
        +place(P,angle,box(-11,0,22,5,1,gym)+line([-3,-1],[-3,-12],gym2,3)
          +line([-3,-12],[3,-12],gym2,2))+dot(P,2,steel);
    }
    const frame=floor(186,258,306)
      +line([68,246],[295,246],steel,10)+box(49,250,48,8,3,gym2)+box(270,250,43,8,3,gym2)
      +line([268,235],[307,130],steel,10)+line([307,131],[291,117],steel,7)
      +place([291,117],32,box(-17,-6,34,12,3,gym)+box(-13,-6,24,4,2,sky))
      +line([168,235],[245,235],gym2,16)+dot(C,39,steel)+dot(C,33,trim)
      +dot(C,24,'#E4EBF5')+dot(C,17,gym2)+line(C,ray(C,crank,15),sky,2);
    return screen('8 5 352 264',
      frame+sideSeat(H,-19,258)
      +restingArm(plus(S,10,-4),true)+pedal(true)
      +torso(H,S,false,{nod:12})+pedal(false)+dot(C,5,gym)+dot(C,2,trim)+restingArm(S)
      +path('M'+pt(ray(C,-63,47))+' A47 47 0 0 1 '+pt(ray(C,6,47)),'none',blue,2,'stroke-dasharray="3 4"')
      +place(ray(C,6,47),96,path('M-7,-5L0,0 -7,5','none',blue,2.4)));
  }

  function crunch(t) {
    const H=[186,202], A=[250,208], K=joint(H,A,68,65,-1), far=p=>plus(p,9,-3);
    const L=[146,202], tilt=-90+26*t, S=ray(L,tilt-90,41);
    const E=ray(S,tilt+38,44), W=ray(S,tilt+10,14);
    // Flex the upper trunk around the rib cage. The pelvis, lumbar area and
    // both feet stay on the mat, distinguishing a short curl from a sit-up.
    const u=plus(S,-8,5), v=plus(S,0,-18);
    const shirt=path('M'+pt(u)+' Q'+pt(plus(S,-10,-15))+' '+pt(v)
      +' Q141,'+f(179-8*t)+' 178,185 L181,218 Q148,220 135,'+f(219-4*t)
      +' Q'+pt(plus(S,2,25))+' '+pt(u)+'Z',blue)
      +path('M173,215 Q139,216 '+pt(plus(S,1,13)),'none','#1844c8',5)
      +line(plus(S,9,-14),plus(S,15,-14),sky,2);
    return screen('27 61 292 219',
      floor(173,220,303,true)+box(57,214,34,5,2,trim)+shadow(A)
      +leg(far(H),far(K),far(A),{far:true})
      +arm(plus(S,5,-3),plus(E,5,-5),plus(W,-6,-4),{far:true})
      +head(S,tilt,4*t)+shirt+leg(H,K,A)
      +arm(S,E,W,{hand:'open',angle:-160+tilt,band:true})
      +trace(j=>ray(L,-172+25*j,101),t));
  }

  function reversefly(t) {
    // Rear, elevated view of the chest-supported machine. The arms open to
    // the trunk line, with a small bend maintained at both elbows.
    let arms='', links='', arrows='', shins='';
    for(const d of [-1,1]) {
      const S=[200+27*d,113], u=19+70*t, v=1+70*t;
      const E=plus(S,d*48*sin(u),5-24*cos(u));
      const W=plus(E,d*46*sin(v),4-23*cos(v));
      const pivot=[200+27*d,39], tip=plus(W,0,-19);
      links+=line(pivot,tip,steel,7)+dot(pivot,7,gym2)+dot(pivot,3,steel)
        +line(tip,plus(W,0,15),gym2,5)+line(plus(W,0,-10),plus(W,0,11),ink,6);
      arms+=arm(S,E,W,{band:d>0});
      arrows+=trace(j=>[200+d*(53+57*j),145+10*j*j],t);
      shins+=leg([200+d*13,192],[200+d*34,181],[200+d*37,247],{front:true})
        +box(191+d*37,245,18,10,2,ink)+line([195+d*37,249],[205+d*37,249],steel,1.6);
    }
    const back=
      line([200,110],[200,90],tan,17)+ellipse([200,82],14,18,hair)
      +path('M190,75Q196,68 205,71','none',gym2,2)
      +place([200,193],0,path('M-10,-86L-29,-82 Q-32,-72 -28,-60 L-20,-26 L-22,-5 Q0,1 22,-5 L20,-26 L28,-60 Q32,-72 29,-82 L10,-86Z',blue)
        +path('M-25,-80Q-23,-52 -16,-36 L-18,-14 L-8,-9 M25,-80Q23,-52 16,-36 L18,-14 L8,-9','none','#1444ca',4)
        +path('M-10,-85 Q0,-80 10,-85 M-5,-63H5','none',sky,2));
    return screen('7 1 388 291',
      floor(200,259,298)+stack(57,259,33,t)
      +line([60,39],[236,39],steel,10)+line([200,39],[200,228],steel,13)
      +box(177,74,46,91,6,gym2)+box(181,80,38,84,5,gym)
      +links+shins+box(164,187,72,20,7,ink)+seat(200,202,82,259)+back+arms+arrows);
  }

  function chestpress(t) {
    const H=[140,171], S=ray(H,-96,81), K=[208,176], A=[212,241];
    const pivot=[196,31], W=ray(pivot,106-36*t,79);
    // Upper-arm projection lengthens as the elbows converge during the press.
    const E=joint(S,W,26+21*t,43+3*t), far=p=>plus(p,9,-4);
    const handle=(p,q)=>line(p,q,steel,7)+line(plus(q,0,-15),plus(q,0,15),gym,6)
      +line(plus(q,0,-9),plus(q,0,9),ink,7)+dot(p,9,gym)+dot(p,4,steel);
    return screen('12 4 348 261',
      floor(185,253,307)+stack(63,253,25,t)
      +line([58,31],[212,31],steel,10)+line([58,236],[156,236],steel,9)
      +sideSeat(H,-6,253)+handle(far(pivot),far(W))
      +arm(far(S),far(E),far(W),{far:true})
      +leg(H,far(K),far(A),{far:true})+leg(H,K,A)
      +torso(H,S,false,{nod:4})
      +handle(pivot,W)+arm(S,E,W,{band:true})
      +cue([218,137],[269,137],t));
  }

  function inclinet(t,loaded=false) {
    // Rear oblique view: raised arms and torso form a T. The profile inset
    // shows where the chest rests on the incline and how the feet are planted.
    const a=6+83*t;
    let stance='',arms='';
    for(const d of [-1,1]) {
      const H=[164+d*13,164], K=[164+d*34,219], A=[164+d*48,274];
      const S=[164+d*27,90], reach=(j,r)=>plus(S,d*r*sin(j),.87*r*cos(j));
      const E=reach(a,48), W=loaded?plus(E,d*40*sin(a-12),.87*40*cos(a-12)):reach(a,89);
      stance+=leg(H,K,A,{front:true})+box(A[0]-9,274,18,8,2,ink)
        +line(plus(A,-6,3),plus(A,6,3),steel,1.5);
      if(loaded){
        arms+=arm(S,E,W,{band:d>0})+place(W,-d*a,db([0,0]),.7,.7)+trace(j=>reach(13+73*j,122),t);
        continue
      }
      arms+=arm(S,E,W,{hand:'open',angle:ang(E,W),band:d>0})
        +place(W,ang(E,W),path('M5,-2Q5,-12 9,-10L11,-3Z',skin),1,d)
        +trace(j=>reach(13+73*j,121),t);
    }
    const back=
      line([164,89],[164,68],tan,17)+ellipse([164,62],15,18,hair)
      +path('M154,55 Q160,49 169,51','none',gym2,2)
      +place([164,164],0,path('M-10,-86L-29,-82 Q-32,-72 -28,-60 L-20,-26 L-22,-5 Q0,1 22,-5 L20,-26 L28,-60 Q32,-72 29,-82 L10,-86Z',blue)
        +path('M-25,-80Q-23,-52 -16,-36 L-18,-14 L-8,-9 M25,-80Q23,-52 16,-36 L18,-14 L8,-9','none','#1444ca',4)
        +path('M-10,-85 Q0,-80 10,-85 M-5,-63H5','none',sky,2),1,.91);
    const projected=r=>[51-.17*r*sin(a),-49.5+r*cos(a)];
    const profile=place([357,201],0,
      line([-97,114],[82,114],trim,3)+line([-11,12],[-19,110],steel,10)
      +line([-12,47],[57,110],steel,9)+line([-21,16],[71,-37],gym,12)
      +box(-34,12,28,13,3,gym)+leg([-19,-9],[-66,38],[-99,93],{foot:22})
      +torso([-19,-9],[51,-49.5])
      +arm(projected(0),projected(48),projected(89),{hand:'none',band:true})
      +(loaded?dbEnd(projected(89)):line(projected(89),projected(106),skin,8)),.42,.42);
    return screen('0 0 424 318',
      floor(164,286,234)+line([164,181],[164,282],steel,12)
      +box(131,278,66,8,3,gym2)+box(139,77,50,114,8,gym)
      +stance+box(137,164,54,28,5,ink)+box(131,186,66,12,4,gym2)
      +back+arms+dot([357,210],64,'#d4dfef')+dot([357,210],62,'#fbfdff')+profile);
  }

  function pullover(t) {
    // SU60-style contact: the shoulder aligns with the axis. Keep the elbow
    // angle as the elbow pad turns. The open palm follows the bar without grip.
    const H=[170,184], S=ray(H,-102,81), K=[238,188], A=[241,253];
    const a=-55+107*t, E=ray(S,a,48), W=ray(E,a-90,40);
    const P=ray(ray(S,a,43),a+90,15), bar=ray(ray(W,a-90,10),a,9);
    const far=p=>plus(p,9,-4);
    const moving=(s,e,w,p,b,behind)=>{
      const corner=ray(s,a,69), lever=ray(s,a+90,19);
      return line(s,lever,steel,7)+line(lever,p,steel,7)+line(p,corner,steel,6)+line(corner,b,steel,6)
        +dot(s,10,gym2)+dot(s,4,trim)
        +place(p,a,box(-12,-7,24,14,4,ink)+box(-10,-5,20,10,3,gym2)
          +line([-6,-1],[6,-1],steel,1.5))
        +dot(b,6,gym)+dot(b,3,steel)
        +arm(s,e,w,{hand:'open',angle:a-90,far:behind,band:!behind});
    };
    return screen('13 0 376 282',
      floor(201,265,304)+stack(80,265,48,t)
      +line([74,238],[178,238],steel,9)+line([74,105],S,steel,8)
      +sideSeat(H,-12,265)
      +moving(far(S),far(E),far(W),far(P),far(bar),true)
      +leg(H,far(K),far(A),{far:true})+leg(H,K,A)
      +torso(H,S,false,{nod:7})+moving(S,E,W,P,bar,false)
      +trace(j=>ray(S,-51+88*j,100),t));
  }

  const barPlate=(W,r=20)=>dot(W,r,ink)+dot(W,r*.84,gym2)+dot(W,r*.69,gym)+dot(W,r*.37,ink)+dot(W,r*.23,steel)+dot(W,2,trim);
  function backsquat(t){
    const A=[193,271],K=ray(A,-54-33*t,65),H=ray(K,-179+87*t,68);
    const S=ray(H,-64-24*t,81),W=plus(S,-6,0),E=ray(W,118,41),far=p=>plus(p,11,-4);
    return screen(standView,floor(200,283,206)+shadow(A)+leg(far(H),far(K),far(A),{far:true})
      +leg(H,K,A)+torso(H,S)+arm(S,E,W)+barPlate(W,18)
      +cue([110,145],[110,69],t));
  }
  function deadlift(t){
    const A=[187,271],H=mid([146,188],[184,138],t);
    const K=joint(H,A,68,65,-1),S=ray(H,-29-56*t,81),W=[202,S[1]+Math.sqrt(96**2-(S[0]-202)**2)];
    const far=p=>plus(p,10,-4);
    return screen(standView,floor(195,283,230)+shadow(A)
      +barPlate(far(W),35)+leg(far(H),far(K),far(A),{far:true})+arm(far(S),far(mid(S,W)),far(W),{far:true})
      +leg(H,K,A)+torso(H,S)+arm(S,mid(S,W),W,{band:true})+barPlate(W,39)
      +cue([267,244],[267,151],t));
  }
  function dbrow(t){
    const H=[131,131],S=[212,121],E=ray(S,86+119*t,48),W=ray(E,88,46);
    const farW=[255,199],farS=plus(S,9,-5);
    return screen('0 0 400 300',floor(193,283,325)+seat(198,205,192,283)
      +leg([139,129],[145,194],[80,194],{far:true,foot:77})
      +arm(farS,joint(farS,farW,47,43),farW,{far:true,hand:'flat'})
      +leg(H,[115,200],[97,271])+torso(H,S)+arm(S,E,W,{band:true})+db(W)
      +trace(j=>plus(ray(S,86+119*j,75),39,38),t));
  }
  function facepull(t){
    const H=[133,139],S=[126,58],K=[154,205],A=[155,271],B=[105,270];
    const W=mid([217,45],[145,26],t),E=mid([174,51],[112,61],t);
    const hook=[307,33],rope=plus(W,31-8*t,3),far=p=>plus(p,12,-3);
    return screen(standView,floor(195,283,332)+box(321,21,12,262,3,steel)+box(296,276,55,7,2,gym2)
      +line([324,32],hook,steel,8)+line(hook,rope,gym,2)+pulley(hook)+dot(rope,5,steel)
      +line([311,65],[311,268],steel,2)+Array.from({length:7},(_,i)=>box(301,257-i*9-55*t,20,7,2,gym2)).join('')
      +leg(H,[115,204],B,{far:true})+arm(far(S),far(E),far(W),{far:true})+line(far(W),rope,gym2,5)
      +leg(H,K,A)+torso(H,S)+line(rope,W,gym,6)+arm(S,E,W,{band:true})
      +cue([222,81],[154,73],t));
  }
  function lyingcurl(t){
    const H=[189,172],S=[269,184],K=[122,183],A=ray(K,175+98*t,65);
    const roller=plus(ray(K,175+98*t,52),10*sin(175+98*t),-10*cos(175+98*t));
    const far=p=>plus(p,3,-5),W=[308,227];
    return screen('0 0 400 300',floor(196,275,363)
      +line([137,210],[137,270],steel,10)+line([267,213],[267,270],steel,10)
      +box(94,265,217,10,4,gym2)+line([120,203],[190,192],gym,15)+line([190,192],[278,205],gym,15)
      +line([267,251],W,gym2,8)+line([300,237],[317,215],ink,10)
      +leg(far(H),far(K),far(A),{far:true,foot:85+98*t})
      +leg(H,K,A,{foot:85+98*t})+torso(H,S)+arm(S,[257,228],W)
      +line(K,roller,steel,6)+pulley(K)+dot(roller,12,ink)+dot(roller,7,gym2)+dot(roller,3,trim)
      +trace(j=>ray(K,182+77*j,99),t));
  }
  const scenes = {
    barbench:t=>press(t,false,true),backsquat,deadlift,dbrow,facepull,rearraise:t=>inclinet(t,true),lyingcurl,
    bench:t=>press(t,false),incline:t=>press(t,true),row,pulldown,lateral,curl,pushdown,pushup,
    squat,rdl,split,bridge,calf,deadbug,bird,wall,rotate,hip,chin,cat,walk,
    chair,prone,side,balance,extension:t=>legMachine(t,false),legcurl:t=>legMachine(t,true),
    fly:t=>paddedMachine(t,true),deltmachine:t=>paddedMachine(t,false),roman,
    legpress,abduction:t=>hipMachine(t,false),adduction:t=>hipMachine(t,true),
    seatedcalf,bike,crunch,reversefly,chestpress,inclinet,pullover
  };
  window.motionSVG = (id,phase=0) => {
    const p=Math.max(0,Math.min(1,Number(phase)||0));
    return Object.prototype.hasOwnProperty.call(scenes,id) ? scenes[id]((1-cos(p*360))/2,p) : '';
  };
})();

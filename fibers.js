'use strict';
// Forma, CC BY-SA 4.0. Anatomical axes for the 2023 Z-Anatomy model (Kousaku
// Okubo, Gauthier Kervyn, based on BodyParts3D, The Database Center for Life
// Science). See the full credits in the anatomy reader.
//
// These are teaching directions, not measured fibre tracks. For narrow bellies
// the starting axis is the principal component of triangle centres weighted
// by surface area, omitting tendon faces. Broad, circular, pennate and oblique
// muscles were adjusted to follow the anatomical plates and attachments.
// References: body-links.js, shoulder-links.js, OpenStax Anatomy & Physiology
// 2e §11.1, and https://rad.uw.edu/muscle-atlas/pectoralis-major
const Fibers=(()=>{
 // Unoriented local axes, +X subject's left, +Y posterior, +Z superior.
 const directions={
  // 斜方肌上部、斜方肌下部、背阔肌、肩胛提肌
  21:[78,-30,-58], 45:[64,-12,80], 127:[61,-22,81], 133:[29,57,-77], 221:[79,-3,-55],
  222:[82,-8,-44], 236:[77,-13,60], 237:[74,-26,-57], 299:[96,-24,4],
  // 三角肌中束、三角肌前束、冈下肌、三角肌后束
  9:[16,-10,-99], 29:[50,11,-89], 110:[85,-31,37], 250:[50,-29,-85], 269:[91,-29,28],
  286:[90,-41,9], 289:[58,-64,51], 290:[69,-46,56],
  // 胸大肌、膈肌、肋间外肌、肋间最内肌
  0:[45,53,70], 28:[86,20,-46], 46:[90,22,35], 67:[-38,-57,-78], 111:[-38,-57,78],
  113:[-38,-57,78], 134:[50,-4,-75], 136:[34,-5,-96], 195:[33,52,80], 235:[6,89,41],
  261:[92,35,21], 267:[72,66,24], 302:[71,19,64],
  // 腹外斜肌、髂肌、腹内斜肌、腰大肌
  66:[-53,-54,-65], 95:[-27,-17,-93], 112:[-53,-54,65], 209:[19,-21,-95], 212:[17,36,-92],
  214:[2,4,-100], 217:[0,0,-100], 301:[-71,-70,0],
  // 腰外侧横突间肌、髂肋肌、颈棘间肌、腰棘间肌
  51:[9,-14,-99], 97:[22,45,-86], 98:[-21,-4,-98], 100:[-6,8,-99], 114:[-1,24,-97],
  115:[-1,-12,-99], 117:[-4,34,-94], 140:[-13,26,-96], 141:[1,46,-89], 143:[-9,-5,-99],
  157:[34,-10,-92], 158:[30,-3,-94], 160:[25,-5,-97], 225:[65,-20,-74], 231:[20,5,-99],
  233:[18,-5,-99], 252:[5,-30,-95], 253:[1,40,-91], 255:[0,-12,-99], 311:[12,-6,-99],
  // 头长肌、颈长肌、头下斜肌、头上斜肌
  144:[17,10,-98], 145:[-2,14,-99], 181:[65,-60,47], 182:[16,-93,-34], 219:[59,-8,78],
  220:[12,-15,98], 227:[34,-18,-92], 228:[23,-4,-97], 229:[57,36,-74], 246:[27,10,-97],
  248:[77,10,-62], 249:[-9,-53,-84], 257:[39,-23,88], 258:[18,-35,94], 260:[22,44,91],
  // 肘肌、肱肌、喙肱肌、肱三头肌外侧头
  14:[34,10,-91], 23:[6,-2,-100], 31:[33,22,-92], 125:[16,5,-99], 137:[17,6,-98],
  139:[20,4,-98], 152:[12,7,-99], 238:[18,-1,-98],
  // 肱桡肌、旋前圆肌、桡侧腕屈肌、指深屈肌
  24:[16,-17,-97], 36:[55,-15,-82], 74:[27,-23,-93], 79:[19,-27,-94], 82:[13,-22,-97],
  91:[22,-21,-95], 92:[23,-27,-93], 192:[25,-28,-93], 208:[96,-1,18], 216:[10,-23,-97],
  272:[52,-6,-85], 307:[11,-25,-96],
  // 拇长展肌、桡侧腕短伸肌、桡侧腕长伸肌、小指伸肌
  8:[26,-15,-95], 55:[14,-20,-97], 56:[15,-17,-97], 57:[4,-20,-98], 60:[8,-24,-97],
  63:[39,-15,-91], 64:[40,-7,-91], 65:[26,-20,-94], 90:[0,-24,-97], 284:[76,-40,-39],
  306:[6,-26,-96],
  // 小指展肌、拇短展肌、拇短屈肌、手背侧骨间肌
  5:[-19,-19,-96], 7:[64,-45,-63], 35:[86,-23,-45], 49:[19,-6,-98], 76:[-23,-23,-94],
  147:[2,-5,-98], 180:[83,-34,-44], 187:[-28,-21,-94], 188:[76,-46,-45], 191:[-6,-15,-96],
  271:[82,-28,-51], 298:[95,-30,-11],
  // 臀大肌、臀中肌、臀小肌、下孖肌
  86:[74,-20,-67], 87:[20,-9,-98], 88:[28,-1,-90], 103:[80,-59,14], 183:[89,45,6],
  184:[73,49,-19], 198:[85,-31,-43], 213:[94,-14,8], 278:[85,-46,-24],
  // 尾骨肌、髂尾肌、耻骨肛门肌、耻骨尾骨肌
  30:[76,-40,51], 96:[-36,92,-14], 210:[-12,99,-11], 211:[9,-98,-18],
  // 小收肌、短收肌、长收肌、大收肌
  1:[76,32,-68], 10:[54,20,-82], 12:[31,19,-93], 13:[25,15,-97], 89:[4,19,-98],
  193:[49,38,-78], 218:[-7,-6,-99], 226:[-21,19,-96], 308:[-7,1,-100], 309:[-19,-12,-96],
  310:[31,-9,-95],
  // 股二头肌长头、半膜肌、半腱肌、股二头肌短头
  138:[9,5,-99], 230:[5,6,-100], 234:[-1,7,-100], 239:[6,11,-99],
  // 跟腱、趾长屈肌、踇长屈肌、腓肠肌外侧头
  26:[2,2,-100], 78:[-5,10,-99], 81:[-12,3,-99], 124:[-14,-2,-98], 151:[12,-1,-99],
  200:[-2,36,-93], 201:[62,6,79], 240:[-5,-3,-98], 295:[-9,5,-100],
  // 趾长伸肌、踇长伸肌、腓骨短肌、腓骨长肌
  59:[-3,4,-100], 62:[-8,3,-100], 71:[-12,9,-99], 72:[-3,7,-100], 73:[-16,-28,-95],
  294:[-6,7,-100],
  // 小趾对跖肌、小趾展肌、踇展肌、足背侧骨间肌
  2:[47,-87,-16], 4:[46,-89,-4], 6:[4,99,-16], 48:[14,-99,-5], 58:[5,-95,-30],
  61:[22,96,-16], 75:[41,-89,-22], 77:[26,-96,-10], 123:[14,-91,-40], 146:[12,-97,-21],
  150:[5,-89,-45], 179:[-23,-92,-30], 199:[0,-98,-20], 215:[-31,95,-6], 297:[92,39,2],
  // 颊肌、皱眉肌、降口角肌、降下唇肌
  25:[39,82,2], 32:[83,-3,56], 42:[23,-2,-92], 43:[33,-14,-89], 44:[8,7,-98],
  83:[5,21,99], 128:[18,-7,-97], 130:[3,-7,-99], 131:[7,-19,-98], 155:[6,17,-94],
  178:[51,-25,65], 185:[6,25,91], 189:[96,0,0], 207:[15,5,90], 223:[90,25,3],
  243:[94,4,3], 244:[94,4,2], 288:[15,40,92], 312:[47,39,80], 313:[46,42,80],
  // 下斜肌、下直肌、外直肌、上睑提肌
  105:[72,60,36], 107:[32,-85,-42], 126:[55,-81,-22], 132:[37,-93,-5], 154:[14,-96,-23],
  280:[66,-75,-1], 282:[-39,92,0],
  // 咬肌、颏舌肌、舌骨舌肌、翼外肌
  38:[9,-12,-95], 84:[5,92,-38], 93:[5,72,-69], 104:[50,65,57], 153:[40,22,-89],
  275:[-12,8,-98], 279:[66,66,-36], 287:[-13,-34,-90],
  // 二腹肌、杓会厌肌、颏舌骨肌、咽下缩肌
  15:[19,98,7], 20:[-13,47,-87], 85:[11,99,-3], 106:[2,89,23], 122:[3,-71,-70],
  156:[3,98,15], 177:[48,78,40], 186:[63,53,-56], 190:[2,12,-99], 206:[-17,24,-96],
  241:[-22,-95,-23], 242:[-38,-84,-38], 247:[47,55,69], 262:[5,1,-100], 263:[-3,-19,-98],
  264:[60,36,71], 265:[-38,-54,-75], 266:[-36,-14,-92], 281:[3,93,22], 292:[-27,-36,-89],
  293:[-10,40,-91], 296:[100,0,0],
  // 前臂筋膜、臂筋膜、胸腰筋膜前层、胸腰筋膜中层
  314:[19,-21,-99], 315:[12,1,-98], 316:[91,2,-36], 317:[92,11,42], 318:[72,-12,71],
  319:[9,-35,-88], 320:[91,34,19], 321:[-4,1,-94], 322:[10,1,-93], 323:[-7,0,-94],
  324:[-5,-4,-99], 325:[-14,-14,-94], 326:[7,-13,-96], 327:[2,-10,-99], 328:[6,23,-98],
  329:[-48,-47,-75], 330:[91,-19,-41], 331:[2,95,18],
 };
 function axis(k,side,box){
  const d=directions[k]||[0,0,1];
  const right=side==='r'||(!side&&box&&box[0]+box[3]<-.01);
  const s=1/Math.hypot(...d);
  return [d[0]*s*(right?-1:1),d[1]*s,d[2]*s]
 }
 // Pass undeformed anatomical coordinates in metres. Calling fiberAxisAt
 // immediately before fiberDetail also prepares a continuous material frame
 // local to this fragment. A constant axis works without that call.
 const glsl=`
vec3 formaFiberUV = vec3(0.);
vec3 formaFiberU = vec3(0.);
vec3 formaPerp(vec3 a) {
 return normalize(cross(a,abs(a.y)<.88 ? vec3(0,1,0) : vec3(1,0,0)));
}
vec3 formaProject(vec3 p,vec3 a,vec3 u) {
 return vec3(dot(p,u),dot(p,cross(a,u)),dot(p,a));
}
vec3 fiberAxisAt(vec3 p,vec3 axis,float k) {
 vec3 a=axis;
 float side=p.x<0. ? -1. : 1.;
 // Unwrap the curved trunk with the same coordinate system on either side.
 // External, internal and transverse layers keep separate inclinations.
 if(k==66. || k==112. || k==301. || k==235. || k==67. || k==111. || k==113.) {
  vec2 xy=vec2(abs(p.x)+.003,p.y-.002);
  float r=length(xy), arc=.123*atan(xy.y,xy.x);
  vec3 t=vec3(-xy.y*side,xy.x,0.)/r;
  vec2 d=vec2(.746,.666);
  if(k==112. || k==113. || k==111.) d.y=-d.y;
  if(k==301.) d=vec2(1.,0.);
  if(k==235.) d=normalize(vec2(1.,clamp((1.378-p.z)*3.8,-.08,.62)));
  a=t*d.x+vec3(0.,0.,d.y);
  formaFiberU=t*d.y-vec3(0.,0.,d.x);
  float z=p.z-(k==235. ? 1.378:1.18);
  formaFiberUV=vec3(arc*d.y-z*d.x,r,arc*d.x+z*d.y);
  return a;
 }
 // Elliptic rather than parallel bands around the eye and mouth.
 if(k==189. || k==243. || k==244.) {
  vec2 center=k==189.? vec2(0.,1.532):vec2(.031*side,1.592);
  vec2 scale=vec2(1.,k==189.?1.65:1.41);
  vec2 offset=(p.xz-center)*scale;
  vec2 radial=normalize(offset*scale+vec2(.000001,0.));
  formaFiberU=vec3(radial.x,0.,radial.y);
  formaFiberUV=vec3(length(offset),p.y,p.x)*1.55;
  return vec3(-radial.y,0.,radial.x);
 }
 vec3 u=formaPerp(a);
 if(k==9. || k==87. || k==88. || k==287. || k==309. || k==72.)u=cross(a,u);
 // Local fan centres and gradual changes in spacing. The same mapping
 // yields both the texture coordinates and the tangent to the bundles.
 vec4 fan=vec4(0.);
 if(k==261.) fan=vec4(.079,-.081,1.309,5.45);
 else if(k==28.) fan=vec4(.114,-.025,1.376,3.05);
 else if(k==0.) fan=vec4(.112,-.084,1.239,3.4);
 else if(k==195.) fan=vec4(.112,-.037,1.333,5.4);
 else if(k==21.) fan=vec4(.047,.053,1.463,4.45);
 else if(k==45.) fan=vec4(.049,.112,1.313,3.35);
 else if(k==127.) fan=vec4(.092,.075,1.165,2.56);
 else if(k==110.) fan=vec4(.115,.089,1.349,6.2);
 else if(k==269.) fan=vec4(.108,.064,1.351,5.3);
 else if(k==29.) fan=vec4(.161,.002,1.379,4.55);
 else if(k==250.) fan=vec4(.188,.070,1.344,5.85);
 else if(k==87. || k==88.) fan=vec4(.111,.029,.922,5.4);
 else if(k==95.) fan=vec4(.089,-.013,.921,4.9);
 else if(k==287.) fan=vec4(.064,.005,1.628,6.1);
 fan.x*=side;
 vec3 q=p-fan.xyz;
 if(fan.w>0.) {
  float lengthwise=dot(q,a);
  vec3 across=q-a*lengthwise;
  float dilate=max(.42,1.+fan.w*lengthwise);
  formaFiberUV=vec3(dot(across,u)*dilate,dot(across,cross(a,u))*dilate,lengthwise);
  a=normalize(a*dilate-fan.w*across);
  formaFiberU=normalize(u-dot(u,a)*a);
  return a;
 }
 formaFiberU=u;
 formaFiberUV=formaProject(p,a,u);
 // Rectus femoris: two rows approach the central tendon. A soft absolute
 // value keeps the seam stable when zoomed in.
 if(k==218.) {
  vec3 rel=p-vec3(.112*side,-.035,.699);
  float x=dot(rel,u);
  float m=sqrt(x*x+.00000225);
  formaFiberUV.x=m+.18*dot(rel,a);
  a=normalize(a-u*(.18*x/m));
  formaFiberU=normalize(u-dot(u,a)*a);
 }
 return a;
}
// Randomly sized tracks from a smooth value field. Independent cells
// avoid the moire produced by regular sine ridges on a curved mesh.
vec2 formaBands(float x) {
 vec2 h=fract((floor(x)+vec2(0,1))*.103103);
 h*=h+33.33;
 h=fract(h*(h+h))*2.-1.;
 float f=fract(x);
 return vec2(mix(h.x,h.y,f*f*(3.-2.*f)),(h.y-h.x)*f*(1.-f)*3.);
}
// Irregular tapered strands. Each longitudinal slice has a different
// transverse profile but follows the very same local fascicle coordinates.
vec2 formaStrands(float x,float z) {
 float i=floor(z), f=fract(z);
 return mix(formaBands(x+i*47.61),formaBands(x+(i+1.)*47.61),f*f*(3.-2.*f));
}
// Rounded fascicle ridges with a slimmer dark interval. Filter each octave in
// the projected pixel footprint. The phase is anchored to the muscle, not the view.
vec2 formaRidge(float phase) {
 float t=6.2831853*phase;
 float w=cos(t),g=sin(t);
 return vec2(.54*w-.32*w*w+.106,g*(.63-.56*w));
}
vec3 fiberDetail(vec3 p,vec3 n,vec3 axis,float pixel) {
 vec3 u=formaFiberU;
 vec3 coords=formaFiberUV;
 if(dot(u,u)<.25) {
  u=formaPerp(axis);
  coords=formaProject(p,axis,u);
 }
 vec3 crossTrack=cross(n,axis);
 float aspect=dot(crossTrack,u);
 float gain=smoothstep(.03,.64,abs(aspect));
 float x=coords.x*1000., y=coords.y*1000., z=coords.z*1000.;
 // Slight waviness, space between bundles and individual fibres vary
 // independently. Avoid phase jumps where two adjacent vertices meet.
 float bend=.64*sin(.025*x+.021*z)+.18*sin(.092*x-.036*z)+.11*sin(.119*x+.059*z);
 x+=bend;
 float sz=max(length(vec2(dFdx(x),dFdy(x))),abs(pixel)*480.);
 float sideSz=max(length(vec2(dFdx(y),dFdy(y))),abs(pixel)*480.);
 vec2 broad=formaStrands(.174*x+.0032*z,.014*z);
 float path=x+.55*broad.x+.15*sin(.46*x+.026*z);
 vec2 cords=formaStrands(.336*path+.0018*z,.018*z+23.);
 vec2 flutes=formaRidge(.354*path+.09*cords.x);
 float s=path+.19*cords.x+.046*sin(1.74*x+.055*z);
 vec2 group=formaStrands(.736*s-.009*z,.027*z+.08*cords.y);
 vec2 fibril=formaRidge(.907*s+.14*group.x+.01*z);
 vec4 keep=1.-smoothstep(vec4(1.75,.88,.41,.29),vec4(3.5,1.65,.93,.589),vec4(sz));
 vec2 tracks=mat4x2(broad,cords,group,fibril)*(vec4(.046,.045,.068,.085)*keep);
 tracks+=flutes*keep.y*(.061+.027*group.x);
 float closeUp=1.-smoothstep(.155,.46,sz);
 if(closeUp>0.){
  float h=s+.076*group.x+.036*sin(.18*z+1.82*s);
  vec2 twine=formaStrands(1.62*h+.008*z,.053*z+.04*cords.x);
  vec2 filament=formaRidge(1.67*h+.15*twine.x-.0085*z);
  vec2 fine=formaStrands(3.55*h+.23*twine.y,.088*z+.09*group.y);
  vec2 silk=formaRidge(4.55*h+.34*twine.x+.13*fine.x);
  vec4 vis=1.-smoothstep(vec4(.205,.127,.086,.054),vec4(.49,.315,.213,.113),vec4(sz));
  tracks+=closeUp*mat4x2(twine,filament,fine,silk)*(vis*vec4(.055,.076,.064,.062));
  if(sz<.115) {
   vec2 grain=formaStrands(8.7*h+.11*fine.x,.30*z+.06*cords.y);
   tracks+=grain*(1.-smoothstep(.034,.115,sz))*.064;
  }
 }
 // Carry the striations around the edges of rounded bellies. A secondary
 // projection takes over as the primary one becomes tangent to the surface.
 float around=dot(crossTrack,cross(axis,u));
 vec2 flank=vec2(0.);
 if(gain<.999){
  float b=y+.5*sin(.056*y+.029*z)+.13*sin(.096*y-.071*z);
  vec2 l=formaStrands(.336*b+.002*z,.02*z);
  vec2 m=formaStrands(.86*b+.15*l.x,.026*z);
  flank=(l*.074+formaRidge(.342*b+.09*l.x)*.063)*(1.-smoothstep(.95,1.68,sideSz));
  flank+=m*.091*(1.-smoothstep(.39,.81,sideSz));
  flank+=formaRidge(1.26*b+.12*m.x)*.078*(1.-smoothstep(.18,.409,sideSz));
 }
 float sideGain=(1.-gain)*smoothstep(.1,.76,abs(around));
 float tone=tracks.x*gain+flank.x*sideGain;
 float slope=tracks.y*sign(aspect)*gain+flank.y*sign(around)*sideGain;
 return vec3(clamp(1.+tone,.77,1.14),clamp(1.28*slope,-.218,.218),.017*cords.x);
}
`;
 return {axis,glsl}
})();

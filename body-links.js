'use strict';

// Keys refer to the original PLATES and points indices, independent of the display order.
window.BODY_REFS = {
  uamsAbd: ['阿肯色医科大学 · 腹部肌肉表', 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-abdominal-region/'],
  uamsArm: ['阿肯色医科大学 · 上肢肌肉表', 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-upper-limb/'],
  uamsLeg: ['阿肯色医科大学 · 下肢肌肉表', 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/muscle-tables/muscles-of-the-lower-limb/'],
  uamsArmF: ['阿肯色医科大学 · 上肢筋膜表', 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/fascia-tables/fasciae-of-the-upper-limb/'],
  uamsLegF: ['阿肯色医科大学 · 下肢筋膜表', 'https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/fascia-tables/fasciae-of-the-lower-limb/'],
  rectusSheath: ['StatPearls · 腹直肌鞘', 'https://www.ncbi.nlm.nih.gov/books/NBK537153/'],
  pecMajor: ['StatPearls · 胸大肌', 'https://www.ncbi.nlm.nih.gov/books/NBK525991/'],
  backTable: ['StatPearls · 背部浅层肌肉表', 'https://www.ncbi.nlm.nih.gov/books/NBK537216/table/article-32133.table1/'],
  glMax: ['StatPearls · 臀大肌', 'https://www.ncbi.nlm.nih.gov/books/NBK538193/'],
  glMed: ['StatPearls · 臀中肌', 'https://www.ncbi.nlm.nih.gov/books/NBK557509/'],
  glMin: ['解剖研究 · 臀小肌与髋关节囊', 'https://pubmed.ncbi.nlm.nih.gov/10813169/'],
  piriformis: ['StatPearls · 梨状肌', 'https://www.ncbi.nlm.nih.gov/books/NBK519497/'],
  thighRear: ['StatPearls · 大腿后群', 'https://www.ncbi.nlm.nih.gov/books/NBK542215/'],
  quadriceps: ['StatPearls · 股四头肌与髌骨支持带', 'https://www.ncbi.nlm.nih.gov/books/NBK513334/'],
  hipFlexors: ['StatPearls · 髂腰肌', 'https://www.ncbi.nlm.nih.gov/books/NBK531508/'],
  iliacFascia: ['BJA Education · 髂筋膜区解剖', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7808109/'],
  lumbarWall: ['StatPearls · 腰方肌', 'https://www.ncbi.nlm.nih.gov/books/NBK535407/'],
  backFascia: ['解剖学综述 · 四肢及背部筋膜', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2667913/'],
  thighCompartments: ['StatPearls · 大腿肌群分层', 'https://www.ncbi.nlm.nih.gov/books/NBK500008/'],
  pubicTendon: ['解剖研究 · 长收肌与腹直肌鞘', 'https://pubmed.ncbi.nlm.nih.gov/23553712/'],
  adductorMagnus: ['StatPearls · 大收肌', 'https://www.ncbi.nlm.nih.gov/books/NBK534842/'],
  labrum: ['解剖研究 · 肱二头肌长头与盂唇', 'https://pubmed.ncbi.nlm.nih.gov/7983126/'],
  shoulderUS: ['肩部超声解剖图解 · 肱二头肌长头腱', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3553044/'],
  armFlexors: ['StatPearls · 肱肌', 'https://www.ncbi.nlm.nih.gov/books/NBK551630/'],
  posteriorLeg: ['StatPearls · 小腿后群', 'https://www.ncbi.nlm.nih.gov/books/NBK537340/'],
  anteriorLeg: ['StatPearls · 小腿前群', 'https://www.ncbi.nlm.nih.gov/books/NBK539725/'],
  lateralFoot: ['运动物理治疗综述 · 中足与前足解剖', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5095951/'],
  posteriorTibial: ['StatPearls · 胫骨后肌', 'https://www.ncbi.nlm.nih.gov/books/NBK539913/'],
  poplitealHiatus: ['解剖研究 · 腘肌腱与外侧半月板', 'https://pubmed.ncbi.nlm.nih.gov/474859/']
};

window.BODY_LINKS = {
  // 腹壁与躯干
  '2-0': {
    from: '耻骨嵴和耻骨联合前面',
    to: '胸骨剑突和第 5 至 7 肋软骨',
    shape: '右侧放大框里，靠近中线的红色肌束上下走行。横过肌腹的白色腱划把长肌分成几段。',
    fascia: '侧腹三层扁肌的腱膜围成腹直肌鞘。左右两侧的腱膜在腹部正中交织成腹白线。',
    links: [
      ['2-1', '卷腹时，双侧腹外斜肌也能帮助胸廓靠近骨盆。'],
      ['2-3', '腹横肌的腱膜参与形成腹直肌鞘，肌纤维走向却接近横向。'],
      ['3-11', '长收肌的起点也靠近耻骨联合，两者分别向大腿和腹壁延伸。']
    ],
    refs: ['trunk', 'uamsAbd', 'rectusSheath', 'pubicTendon']
  },
  '2-1': {
    from: '第 5 至 12 肋外面',
    to: '腹白线、耻骨结节附近和髂嵴前半部',
    shape: '放大框最外层的肌束多斜向前下方，方向像双手插进前裤袋。',
    fascia: '向前展开的腱膜经过腹直肌前方。腱膜下缘从髂前上棘伸向耻骨结节，构成腹股沟韧带。',
    links: [
      ['2-2', '骨盆固定时，右腹外斜肌和左腹内斜肌可一起让胸廓向左转。'],
      ['0-5', '沿左图侧胸壁看，腹外斜肌上方的肌齿与前锯肌下方的肌齿交错排列。']
    ],
    refs: ['trunk', 'uamsAbd', 'rectusSheath']
  },
  '2-2': {
    from: '胸腰筋膜、髂嵴前部和腹股沟韧带外侧部',
    to: '下位肋骨、腹白线和耻骨上缘附近',
    shape: '放大框的中间层呈扇形。多数肌束斜向前上方，下方肌束逐渐转向前下方。',
    fascia: '在肋弓与弓状线之间，腱膜通常分成前后两层绕过腹直肌。弓状线以下，整片腱膜从腹直肌前方经过。',
    links: [
      ['2-1', '两层肌束方向交叉，转体时同侧腹内斜肌可配合对侧腹外斜肌。'],
      ['2-3', '腹横肌紧贴它的深面，两者都能压缩腹腔内容物。']
    ],
    refs: ['trunk', 'uamsAbd', 'rectusSheath']
  },
  '2-3': {
    from: '第 7 至 12 肋软骨内面、胸腰筋膜、髂嵴和腹股沟韧带外侧部',
    to: '腹白线、耻骨嵴和耻骨梳',
    shape: '放大框里露出的最深一层，肌束大致横向绕向腹部正中，越靠前越扁薄。',
    fascia: '肌束向前续为宽阔的腱膜，参与形成腹直肌鞘。再向腹腔深处看，还有一层独立的腹横筋膜。',
    links: [
      ['2-2', '腹内斜肌覆盖在外面，两层肌肉都能在用力呼气时收紧腹壁。'],
      ['2-0', '腹直肌纤维纵向排列，两者可在四肢移动时共同稳定躯干。']
    ],
    refs: ['trunk', 'uamsAbd', 'rectusSheath']
  },
  '2-4': {
    from: '锁骨内侧半、胸骨和上部多根肋软骨，部分纤维起自腹外斜肌腱膜',
    to: '肱骨结节间沟外侧唇，即大结节嵴',
    shape: '左图胸前的扇形肌。上部纤维斜向外下方，下部纤维斜向外上方，都向上臂汇拢。',
    fascia: '胸筋膜覆盖肌腹，肌肉外侧收成扁腱。靠近腋窝的下缘形成腋前襞，也就是腋窝前侧的皱折。',
    links: [
      ['0-1', '夹胸时，三角肌前束可以协助上臂向胸前合拢。'],
      ['0-4', '胸小肌位于它的深面，止于肩胛骨喙突，主要带动肩胛骨。'],
      ['2-5', '两者都参与上臂内收和内旋，肌腱分别止于结节间沟外侧唇和沟底。']
    ],
    refs: ['upper', 'uamsArm', 'pecMajor']
  },
  '2-5': {
    from: '第 7 至 12 胸椎棘突、胸腰筋膜、髂嵴后部及下方 3 至 4 根肋骨',
    to: '肱骨结节间沟底',
    shape: '左图腋窝后方只露出一条窄边。完整肌腹在背部呈宽大的三角形，向外上方收窄。',
    fascia: '腰部的宽腱膜与胸腰筋膜相连。上端肌腱绕过大圆肌下缘，转向肱骨前面。',
    links: [
      ['1-3', '背阔肌和大圆肌共同形成腋后襞，都能让上臂后伸、内收和内旋。'],
      ['2-4', '胸大肌构成腋前襞。把手臂从侧方收回体侧时，两块肌肉都可参与。'],
      ['5-2', '划船时，背阔肌帮助上臂向后移，肱肌同时帮助弯肘。']
    ],
    refs: ['upper', 'uamsArm', 'backTable']
  },

  // 骨盆、髋与大腿
  '3-0': {
    from: '髂骨后部、骶骨和尾骨后面、骶结节韧带及邻近筋膜',
    to: '多束汇入髂胫束，较深的下部纤维止于股骨臀肌粗隆',
    shape: '宽厚肌束从内上方向外下方斜行。右下图保留了靠近骶骨和股骨的部分切缘。',
    fascia: '髂胫束是大腿外侧阔筋膜增厚的部分。臀大肌的一部分纤维借这条筋膜带传力。',
    links: [
      ['3-1', '臀大肌覆盖臀中肌后部，后者在单腿站立时帮助控制骨盆。'],
      ['3-4', '从屈髋位起身时，股二头肌长头也能参与伸髋。'],
      ['3-13', '大收肌靠后的肌束从坐骨结节向下走，也能协助伸髋。']
    ],
    refs: ['lower', 'uamsLeg', 'glMax', 'uamsLegF']
  },
  '3-1': {
    from: '髂骨外面，臀前线与臀后线之间',
    to: '股骨大转子的外侧面和后上部',
    shape: '上宽下窄的扇形肌。右下图髂嵴下方保留一段切缘，深面的臀小肌由此露出。',
    fascia: '臀筋膜覆盖肌腹，前后方肌束分别向大转子的不同区域汇成扁腱。',
    links: [
      ['3-2', '单腿支撑时，同侧臀中肌和臀小肌共同限制另一侧骨盆下沉。'],
      ['3-0', '臀大肌覆盖其后部，向下延伸到髂胫束和股骨臀肌粗隆。']
    ],
    refs: ['lower', 'uamsLeg', 'glMed', 'uamsLegF']
  },
  '3-2': {
    from: '髂骨外面，臀前线与臀下线之间',
    to: '股骨大转子前面',
    shape: '右下图臀中肌切缘下方的扇形肌。肌束从髂骨外面斜向下，在大转子前方汇合。',
    fascia: '肌腱主要附着在大转子，部分纤维还连到髋关节囊的前上方。',
    links: [
      ['3-1', '臀中肌位于外层，两者在髋外展时都能发力。'],
      ['3-3', '梨状肌在图中紧靠它的下方，从骶骨方向横向走向大转子。']
    ],
    refs: ['lower', 'uamsLeg', 'glMin']
  },
  '3-3': {
    from: '主要起自骶骨前面，靠近第 2 至 4 骶前孔',
    to: '股骨大转子上缘',
    shape: '右下图臀小肌下方的扁梨形肌。内侧较宽，穿过坐骨大孔后向外逐渐收窄。',
    fascia: '外侧收成短腱，邻近闭孔内肌和上孖肌的肌腱。骨盆内的一段在后面观中被骶骨挡住。',
    links: [
      ['3-0', '髋接近伸直时，梨状肌和覆盖在外面的臀大肌都能协助大腿外旋。'],
      ['3-2', '两块肌肉都止于大转子附近，臀小肌更靠前，梨状肌更靠上。']
    ],
    refs: ['lower', 'uamsLeg', 'piriformis']
  },
  '3-4': {
    from: '长头起自坐骨结节，短头起自股骨粗线外侧唇和外侧髁上线',
    to: '主要止于腓骨头外侧',
    shape: '右下图大腿后外侧的长条肌腹主要是长头。短头较深，从股骨中下段加入。',
    fascia: '长头近端通常与半腱肌共用起始腱。远端两头的肌腱汇向膝外侧，构成腘窝的外上边界。',
    links: [
      ['3-0', '长头和臀大肌都可伸髋，短头只跨膝关节。'],
      ['6-0', '股二头肌和腓肠肌都跨过膝后侧，可以共同协助屈膝。'],
      ['6-5', '屈膝时，股二头肌能使小腿外旋，腘肌能使小腿内旋。']
    ],
    refs: ['lower', 'uamsLeg', 'thighRear']
  },
  '3-5': {
    from: '直头起自髂前下棘，反折头起自髋臼上缘附近',
    to: '经股四头肌腱止于髌骨，再经髌韧带连至胫骨粗隆',
    shape: '左上图大腿正前方的长肌腹。肌束从两侧斜向中央的腱性结构，形似羽毛。',
    fascia: '下端肌腱参与构成股四头肌腱的浅层。图中髌骨上方是股四头肌腱，下方是髌韧带。',
    links: [
      ['3-6', '股外侧肌与股直肌共同伸膝，股外侧肌的起点在股骨上。'],
      ['3-7', '股内侧肌从另一侧加入伸膝，末端纤维分布到髌骨内侧。'],
      ['3-8', '抬起大腿时，股直肌和髂肌都能屈髋。']
    ],
    refs: ['lower', 'uamsLeg', 'quadriceps']
  },
  '3-6': {
    from: '股骨大转子、臀肌粗隆附近和股骨粗线外侧唇',
    to: '经股四头肌腱连至髌骨，再经髌韧带连至胫骨粗隆',
    shape: '看左上图大腿外侧的宽厚肌腹。下部纤维从外上方斜向髌骨外侧。',
    fascia: '部分腱性纤维延伸到髌骨外缘，参与组成髌骨外侧支持带。',
    links: [
      ['3-5', '膝盖伸直时，两者通过股四头肌腱一起传力。'],
      ['3-7', '内外两侧肌束从不同方向汇向髌骨，共同参与伸膝和髌骨运动控制。']
    ],
    refs: ['lower', 'quadriceps', 'uamsLeg']
  },
  '3-7': {
    from: '股骨转子间线下部、粗线内侧唇和内侧髁上线',
    to: '经股四头肌腱连至髌骨，再经髌韧带连至胫骨粗隆',
    shape: '左上图髌骨内上方可见水滴状轮廓。越靠近膝盖，肌束走向越接近横向。',
    fascia: '下端的腱性纤维连到髌骨内缘，参与形成髌骨内侧支持带。',
    links: [
      ['3-6', '股外侧肌从髌骨另一侧加入，坐下和起身时两者都能控制膝关节。'],
      ['3-5', '与股直肌共同伸膝，股内侧肌的上端停在股骨，不跨过髋关节。']
    ],
    refs: ['lower', 'quadriceps', 'thighCompartments']
  },
  '3-8': {
    from: '主要起自髂窝上部和髂嵴内缘',
    to: '股骨小转子及其下方邻近骨面',
    shape: '左上图髂骨内侧的扇形肌，肌束从宽阔的髂窝向内下方汇拢，经过髋关节前方。',
    fascia: '髂筋膜覆盖肌腹。向下经过腹股沟韧带深面时，多数纤维汇入腰大肌腱。',
    links: [
      ['3-9', '与腰大肌合称髂腰肌，两块肌肉从不同起点汇向小转子。'],
      ['3-5', '股直肌也帮助抬起大腿，它还向下跨过膝关节。']
    ],
    refs: ['lower', 'uamsLeg', 'hipFlexors', 'iliacFascia']
  },
  '3-9': {
    from: '第 12 胸椎和腰椎的椎体侧面、相邻椎间盘及腰椎横突',
    to: '经髂腰肌腱止于股骨小转子',
    shape: '左上图紧靠腰椎的长梭形肌。上端分束附在多个椎节，向下跨过骨盆缘转向大腿。',
    fascia: '包在肌腹周围的腰大肌筋膜向下与髂筋膜相续。远端的肌腱从髋关节前方经过。',
    links: [
      ['3-8', '髂肌从骨盆内侧加入，两者都能屈髋。'],
      ['3-10', '腰方肌位于腰大肌的后外侧，向上连到第 12 肋。']
    ],
    refs: ['lower', 'uamsAbd', 'hipFlexors', 'iliacFascia']
  },
  '3-10': {
    from: '髂嵴后部内唇和髂腰韧带',
    to: '第 12 肋下缘及第 1 至 4 腰椎横突',
    shape: '左上图腰椎外侧、髂嵴上方的扁四边形肌。纵向和斜向肌束分层排列。',
    fascia: '胸腰筋膜包围腰方肌。按常用的三层分法，它位于前层与中层之间。',
    links: [
      ['3-9', '腰大肌贴近它的前内侧，两者都位于后腹壁。'],
      ['2-2', '骨盆固定时，同侧腰方肌与腹内斜肌都能帮助躯干向这一侧弯曲。']
    ],
    refs: ['trunk', 'uamsAbd', 'lumbarWall', 'backFascia']
  },
  '3-11': {
    from: '耻骨体前面，靠近耻骨联合、耻骨嵴下方',
    to: '股骨粗线中段内侧唇',
    shape: '左下图从耻骨向外下方展开的三角形肌。上端较窄，沿股骨附着的一端较宽。',
    fascia: '靠近耻骨的短腱与腹直肌鞘下端相邻。向大腿延伸的肌腹覆盖短收肌的一部分。',
    links: [
      ['3-12', '短收肌位于后方，附着在更靠近髋部的股骨上，两者都能内收大腿。'],
      ['2-0', '腹直肌从附近的耻骨向上走，长收肌则向下连到股骨。']
    ],
    refs: ['lower', 'uamsLeg', 'thighCompartments', 'pubicTendon']
  },
  '3-12': {
    from: '耻骨体和耻骨下支',
    to: '股骨耻骨肌线及粗线上段',
    shape: '左下图靠近髋部的短扇形肌。从耻骨斜向外下方，止点比长收肌更靠上。',
    fascia: '肌腹夹在长收肌、耻骨肌的深面与大收肌的前方。闭孔神经的前后支通常分行于肌腹两面。',
    links: [
      ['3-11', '前方的长收肌和它一起帮助两条大腿靠拢。'],
      ['3-13', '后方的大收肌覆盖的范围更广，部分肌束延伸至膝内侧上方。']
    ],
    refs: ['lower', 'uamsLeg', 'thighCompartments']
  },
  '3-13': {
    from: '收肌部起自耻骨下支和坐骨支，后部起自坐骨结节',
    to: '收肌部止于股骨臀肌粗隆、粗线和内侧髁上线，后部止于股骨收肌结节',
    shape: '左下图收肌群后方的宽大肌肉。靠上肌束接近横向，后部肌束较直，几乎延伸到膝内侧。',
    fascia: '后部肌束向下收成粗腱，与收肌部远端之间留有收肌腱裂孔，股动脉和股静脉由此通过。',
    links: [
      ['3-12', '短收肌位于它的前方，两块肌肉都能帮助大腿内收。'],
      ['3-0', '从下蹲位起身时，起自坐骨结节的后部纤维和臀大肌都可参与伸髋。']
    ],
    refs: ['lower', 'uamsLeg', 'adductorMagnus']
  },

  // 上臂前侧
  '5-0': {
    from: '肩胛骨喙突尖端',
    to: '经肱二头肌远端腱连至桡骨粗隆，腱膜延伸到前臂筋膜',
    shape: '在图中找靠胸廓的一束。它从喙突向下走，和外侧的长头并排组成梭形肌腹。',
    fascia: '肘前的肱二头肌腱膜从远端肌腱向内侧展开，与前臂深筋膜融合。',
    links: [
      ['5-1', '长头与短头在肩部起点不同，向下都参与屈肘和前臂旋后。'],
      ['0-4', '胸小肌也连到喙突，它从肋骨向上走，短头则从喙突向手肘延伸。'],
      ['5-2', '肱肌在两头的深面，手掌朝下时也能有效屈肘。']
    ],
    refs: ['upper', 'uamsArm', 'uamsArmF']
  },
  '5-1': {
    from: '肩胛骨盂上结节和关节盂上方的盂唇',
    to: '经肱二头肌远端腱连至桡骨粗隆，腱膜延伸到前臂筋膜',
    shape: '由肩头前方向下追踪靠外的长束。它贴着短头下行，两束在肘上方逐渐收窄。',
    fascia: '长头腱经过肩关节囊内，再沿肱骨结节间沟下行。滑膜在沟内包绕肌腱形成腱鞘。',
    links: [
      ['5-0', '两头都连到桡骨，能让前臂旋后，例如屈肘时把掌心翻向上方。'],
      ['5-2', '肱肌与长头都参与屈肘，肱肌止于尺骨，不直接带动前臂旋后。'],
      ['2-4', '长头腱沿结节间沟下行，胸大肌腱则固定在这条沟的外侧唇。']
    ],
    refs: ['upper', 'uamsArm', 'labrum', 'shoulderUS']
  },
  '5-2': {
    from: '肱骨前面下半部及相邻的内外侧肌间隔',
    to: '尺骨冠突和尺骨粗隆',
    shape: '肌腹宽厚，贴着肱骨前面向下。图中肱二头肌下端旁边露出的红色肌束就是肱肌。',
    fascia: '上臂深筋膜向肱骨伸出肌间隔，肱肌部分纤维从这里起始。下端形成短而宽的肌腱。',
    links: [
      ['5-0', '肱肌与肱二头肌短头共同屈肘，两者的止点分别在尺骨和桡骨。'],
      ['1-5', '肱三头肌外侧头位于上臂后方，伸肘时与肱肌的作用方向相反。']
    ],
    refs: ['upper', 'uamsArm', 'uamsArmF', 'armFlexors']
  },

  // 小腿与足踝
  '6-0': {
    from: '内外侧头分别起自股骨内侧髁和外侧髁附近的后面',
    to: '经跟腱止于跟骨后面的跟骨结节',
    shape: '中图膝后下方可见两个切开的肌头。完整的肌腹从两侧向下汇拢，构成小腿肚的浅层轮廓。',
    fascia: '两头的腱膜向下延续，与比目鱼肌的腱性纤维共同构成跟腱。',
    links: [
      ['6-1', '提踵时两者都能跖屈踝关节，弯膝会使跨膝的腓肠肌缩短。'],
      ['3-4', '两块肌肉在膝后相邻，股二头肌从上方、腓肠肌从下方参与屈膝。']
    ],
    refs: ['lower', 'uamsLeg', 'posteriorLeg']
  },
  '6-1': {
    from: '腓骨头和腓骨上段后面、胫骨比目鱼肌线及两骨间的腱弓',
    to: '经跟腱止于跟骨后面的跟骨结节',
    shape: '中图可见宽扁肌腹向下收窄。右图切开它后，才露出更深的胫骨后肌等肌肉。',
    fascia: '肌腹内外有宽阔的腱膜，下端汇入跟腱。它与深层屈肌之间还有一层横向的筋膜隔。',
    links: [
      ['6-0', '与腓肠肌共用跟腱。比目鱼肌起点在膝下，屈膝时仍能带动脚跟抬起。'],
      ['6-4', '胫骨后肌在它的深面，也能协助踝跖屈，肌腱则走向足内侧。']
    ],
    refs: ['lower', 'uamsLeg', 'posteriorLeg']
  },
  '6-2': {
    from: '胫骨外侧髁、胫骨外侧面上部和邻近的小腿骨间膜',
    to: '内侧楔骨和第 1 跖骨底的内侧与足底面',
    shape: '左图沿胫骨前缘外侧向下找，粗长肌腹逐渐变成细腱，跨过踝前方斜向足内侧。',
    fascia: '肌腱从踝前的伸肌上、下支持带深面穿过。支持带由小腿深筋膜局部增厚形成。',
    links: [
      ['6-4', '两者都能使足内翻。胫骨前肌将脚背抬起，胫骨后肌则协助脚尖向下。'],
      ['6-3', '两条肌腱都到达第 1 跖骨底附近，分别从踝前和足底绕行。']
    ],
    refs: ['lower', 'uamsLeg', 'uamsLegF', 'anteriorLeg']
  },
  '6-3': {
    from: '腓骨头及腓骨外侧面上部',
    to: '第 1 跖骨底和内侧楔骨的足底面',
    shape: '看右图小腿最外侧的长条肌腹。肌腱绕过外踝后方，再斜穿足底，最后到达大脚趾一侧。',
    fascia: '外踝后方的腓骨肌支持带将肌腱限制在沟内。肌腱经过足外侧的骰骨沟后转向内侧。',
    links: [
      ['6-2', '胫骨前肌也连到第 1 跖骨底附近，两条肌腱的走向和牵引方向不同。'],
      ['6-4', '两者都能协助踝跖屈，腓骨长肌使足外翻，胫骨后肌使足内翻。']
    ],
    refs: ['lower', 'uamsLeg', 'lateralFoot']
  },
  '6-4': {
    from: '胫骨和腓骨相对的后面，以及两骨之间的小腿骨间膜',
    to: '主要止于足舟骨粗隆，另有腱束延伸至楔骨和第 2 至 4 跖骨底等处',
    shape: '右图中央，沿两侧长屈肌之间的深层肌腹向下看，肌腱偏向内踝后方。',
    fascia: '肌腱从内踝后方的屈肌支持带深面经过，到足内侧后分成多束，帮助支撑足弓。',
    links: [
      ['6-2', '两者一起参与足内翻，肌腱分别从踝关节前后经过。'],
      ['6-3', '腓骨长肌腱从外踝后方绕行，与胫骨后肌共同参与足部受力时的控制。']
    ],
    refs: ['lower', 'uamsLeg', 'posteriorTibial', 'uamsLegF']
  },
  '6-5': {
    from: '股骨外侧髁的腘肌沟',
    to: '胫骨后面，比目鱼肌线以上',
    shape: '右图膝后最上方的三角形小肌肉，肌束从外上方向内下方斜行，贴近胫骨后面。',
    fascia: '靠近股骨的一端是细腱，经过外侧半月板旁的腘肌腱裂孔，再展开成较宽的肌腹。',
    links: [
      ['3-4', '在大腿固定、小腿可动时，腘肌能使小腿内旋，股二头肌可使屈曲的小腿外旋。'],
      ['6-1', '比目鱼肌从它下方的骨嵴起始。两者上下相邻，分别作用于膝和踝。']
    ],
    refs: ['lower', 'uamsLeg', 'posteriorLeg', 'poplitealHiatus']
  }
};

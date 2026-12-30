'use strict';

// 通用训练读物。具体组数、间隔与轮换方式是练习示例，不依赖个人资料或训练记录。
Object.assign(window.SOURCES, {
  maxReps: {
    title: '单次最大重量的百分比与可完成次数 · 荟萃回归（2024）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37792272/',
    note: '相同百分比下的可完成次数存在个体差异，也受动作影响。网页给出的试重比例是保守示例。'
  },
  rearDeltEMG: {
    title: '不同肩部练习中的三角肌活动 · 肌电研究（2015）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24947920/',
    note: '坐姿划船中也能观察到三角肌后束参与。短时肌电信号不能直接换算为增肌组数。'
  },
  reserveLoad: {
    title: 'Helms 等 · 用剩余次数调节抗阻训练（2016）',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4961270/',
    note: '区分可完成的最大次数和剩余次数。网页用两者之和给出选重示例，实际余力存在估算误差。'
  },
  recoveryFeel: {
    title: 'Tolusso 等 · 主观恢复评分与深蹲表现（2022）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35255478/',
    note: '11 名有训练经验的男性参加。评分与表现有关，个人差异大，不能据此确定通用的恢复百分比。'
  },
  acuteFailure: {
    title: '力竭与即时疲劳的系统综述（2022）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34881412/',
    note: '力竭后即时疲劳更大。不同训练方案之间有差异，不能由此推算具体休息天数。'
  },
  warmMechanism: {
    title: 'McGowan 等 · 热身的生理机制与应用（2015）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26400696/',
    note: '综述主动热身对肌温、耗氧反应和运动准备的影响。'
  },
  warmForce: {
    title: '肌肉升温与发力速度 · 系统综述（2025）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39864808/',
    note: '升温对快速发力和功率的作用比对最大力量更明确。'
  },
  upperWarm: {
    title: 'McCrary 等 · 上肢热身、表现与损伤（2015）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25694615/',
    note: '这篇综述没有找到直接检验上肢热身能否防伤的合格研究。'
  },
  tensionSignal: {
    title: 'Wackerhage 等 · 肌肉如何感知抗阻训练的刺激（2019）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30335577/',
    note: '机械信号是重要候选刺激。细胞如何感受张力仍有待研究。'
  },
  muscleTurnover: {
    title: '从蛋白质合成看长期肌肉增长 · 生理学综述',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34697259/',
    note: '介绍肌原纤维蛋白的合成、分解与净积累，以及短期指标的局限。'
  },
  repair: {
    title: 'Damas 等 · 训练早期的肌肉损伤与蛋白质合成（2016）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27219125/',
    note: '10 名年轻男性参加 10 周训练。首次训练后的合成变化未能预测最终增肌幅度。'
  },
  neuralAdaptation: {
    title: 'Del Vecchio 等 · 四周训练与运动单位适应（2019）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30727028/',
    note: '胫骨前肌等长训练实验记录到运动单位招募阈值与放电频率发生变化。'
  },
  loadStudy: {
    title: '不同训练负荷对增肌与力量的影响 · 网络荟萃分析（2021）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33433148/',
    note: '28 项研究均要求练至自主力竭。多种重量可增肌，最大力量更受益于较重负荷。'
  },
  flexibility: {
    title: '美国运动医学会 · 成人柔韧性训练建议（2011）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21694556/',
    note: '为维持活动范围，每个拉伸练习可累计约 60 秒，每周至少 2 天。'
  },
  stretchHow: {
    title: '梅奥诊所 · 基础拉伸方法',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20546848',
    note: '先热身，轻拉到有牵拉感，维持正常呼吸，避免弹震和疼痛。'
  },
  hipPractice: {
    title: '英国南蒂斯医院 · 半跪式髋部拉伸',
    url: 'https://www.southtees.nhs.uk/resources/hip-stretch-in-half-kneeling/',
    note: '示范半跪位缓慢前移和回程。膝下可以加软垫。'
  },
  stretchMechanism: {
    title: '静态拉伸如何改变活动范围 · 系统综述（2025）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40180774/',
    note: '65 项研究提示，长期变化与组织被动刚度下降及对牵拉的耐受提高有关。'
  },
  stretchDose: {
    title: '静态拉伸的时间和强度 · 系统综述（2025）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39614059/',
    note: '189 项成人研究中，强拉并未显示出更大的柔韧性收益，拉伸时长的收益也会趋缓。'
  },
  stretchTiming: {
    title: 'Behm 等 · 拉伸后短时间内的运动表现（2016）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26642915/',
    note: '较长静态拉伸后马上测试易见表现下降，接续动态热身时影响较不明确。'
  },
  reserveEstimate: {
    title: '还有几次余力 · 重复次数预测综述（2022）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34542869/',
    note: '练习者预测剩余次数存在误差，不能把一次自评分当成精确测量。'
  },
  effortDose: {
    title: 'Robinson 等 · 接近力竭程度与训练效果（2024）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38970765/',
    note: '接近力竭与较多增肌相关。研究中的余力来自估算，无法确定唯一最佳值。'
  },
  nearFailure: {
    title: 'Refalo 等 · 留出余力与练到力竭的对照试验（2024）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38393985/',
    note: '18 名有训练经验的成人进行 8 周腿举和腿屈伸。两种练法股四头肌增厚接近，力竭组即时疲劳更大。'
  },
  muscleEnergy: {
    title: 'OpenStax · 肌纤维收缩及其供能',
    url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/10-3-muscle-fiber-contraction-and-relaxation',
    note: '介绍肌肉收缩时 ATP 的作用和磷酸肌酸的供能机制。'
  },
  fuelRecovery: {
    title: '人体股四头肌运动后磷酸肌酸的恢复过程',
    url: 'https://pubmed.ncbi.nlm.nih.gov/1034909/',
    note: '耗竭运动后，磷酸肌酸有快慢不同的恢复阶段，具体速度受运动形式等因素影响。'
  },
  volumeTrend: {
    title: 'Pelland 等 · 每周组数、频率与训练效果（2026）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41343037/',
    note: '周训练量增加时，额外一组的平均收益逐渐变小。直接和间接训练应分别考虑。'
  },
  repProgress: {
    title: 'Plotkin 等 · 加重量和加次数的比较（2022）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36199287/',
    note: '有下肢训练经验的成人参加 8 周实验。增加重量和增加次数均可促进适应。'
  },
  fasciaAnatomy: {
    title: '克利夫兰医学中心 · 筋膜的结构和作用',
    url: 'https://my.clevelandclinic.org/health/body/23251-fascia',
    note: '介绍筋膜的结缔组织构成、位置及支持作用。'
  },
  scarTissue: {
    title: '英国北蒂斯与哈特尔浦医院 · 手部瘢痕',
    url: 'https://www.nth.nhs.uk/resources/hand-therapy-scars/',
    note: '受伤或手术后的局部瘢痕有时与深层组织粘连。该资料针对有伤口史的手部。'
  },
  feltStiff: {
    title: 'Stanton 等 · 主观僵硬感与实测刚度（2017）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28851924/',
    note: '慢性背痛研究显示两者可以不同。不能据此推断所有部位的紧感都来自同一原因。'
  },
  ballFatigue: {
    title: 'Pernigoni 等 · 篮球赛后的疲劳与恢复（2024）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39374409/',
    note: '44 项研究中，部分球员赛后跳跃或冲刺表现下降可持续 24–48 小时。'
  },
  sleepBasics: {
    title: '美国睡眠医学会 · 成年人的睡眠时长',
    url: 'https://support.aasm.org/how-much-sleep-you-need-and-the-health-risks-of-too-little-sleep',
    note: '多数成人可参考每晚 7–9 小时，保持规律作息。'
  },
  sleepPerformance: {
    title: 'Craven 等 · 短期睡眠不足与运动表现（2022）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35708888/',
    note: '睡眠不足平均会影响运动表现，个体、测试时间与睡眠受限方式会影响结果。'
  },
  dailyFeedback: {
    title: 'Saw 等 · 用自我感受监测训练反应（2016）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26423706/',
    note: '运动员主观疲劳和恢复感能反映近期负荷变化，单项评分不足以判断能否安全参赛。'
  }
});

// These two references are also used by the training library. Allow either script order.
window.SOURCES.interval ??= {
  title: 'Singer 等 · 组间休息与增肌（2024）',
  url: 'https://pubmed.ncbi.nlm.nih.gov/39205815/',
  note: '组间休息超过 60 秒可能略有优势。个人需要的休息时间还取决于动作和疲劳程度。'
};
window.SOURCES.splitReview ??= {
  title: 'Ramos-Campo 等 · 分化与全身训练（2024）',
  url: 'https://pubmed.ncbi.nlm.nih.gov/38595233/',
  note: '14 项研究中，总量相近时两类训练的平均效果相似。这些研究没有直接比较四天和五天轮换。'
};

window.GUIDES.push(
  {
    id: 'heatTheory',
    title: '热身到什么程度就够了？',
    summary: '身体微热，能轻松说话，试做时动作稳定、关节舒适，第一组还留有充足体力，就可以进入正式训练。',
    sections: [
      {
        heading: '快走的几分钟里发生了什么',
        text: '从静坐到快走，心率、呼吸和流向工作肌肉的血流逐步增加。反复收缩也会产热。正式运动开始时，肌肉利用氧气的速度能更快跟上需求，身体有时间适应强度变化。',
        refs: ['warm', 'warmMechanism']
      },
      {
        heading: '热起来和能举多重是两回事',
        text: '肌温升高后，肌肉往往能更快地产生力量。这对快速起身、跳跃或启动有帮助。研究没有观察到同样稳定的最大力量提升。用能否平稳完成今天的动作判断准备程度，没必要追求大汗。',
        refs: ['warmForce']
      },
      {
        heading: '先做通用热身，再练当天的动作',
        text: '先走路或原地踏步约 5 分钟，逐渐加快到身体微热。下肢日可接几次小幅度坐站，核心轻练可接几次低幅度臀桥。专项热身让你提前检查重心、动作范围和发力顺序。',
        refs: ['lifting', 'specificWarm', 'core']
      },
      {
        heading: '腿屈伸的两组试练示例',
        text: '选靠背和压垫稳固、按说明能让手腕保持放松的机型。假设同一台机器平时用 20 公斤做正式组，可先用 10 公斤做 6 次，再用 15 公斤做 3–5 次。全程轻松，恢复后再练。首次使用从很轻的档位开始。',
        refs: ['specificWarm', 'lifting']
      },
      {
        heading: '最后一次试做给出三个答案',
        text: '能否平稳进入计划幅度？关节有无新痛或卡顿？完成后是否还很轻松？动作顺畅、无痛、有余力就开始。若腿已发沉，先休息并调低难度。若有刺痛或不稳就跳过该动作。热身无法保证免于受伤。',
        refs: ['warmMechanism', 'lifting', 'upperWarm']
      }
    ]
  },
  {
    id: 'hypertrophy',
    title: '肌肉怎样变大，力量怎样变强？',
    summary: '肌纤维在反复负荷和恢复中逐渐增粗，神经系统也会更有效地调动力量。前几周力量进步快，围度可以暂时变化很小。',
    sections: [
      {
        heading: '从一次腿屈伸看机械张力',
        text: '抬起滚垫时，大腿前侧的股四头肌收缩，产生伸膝力量。缓慢回落时，它一边变长一边制动。肌纤维在这两个阶段都承受拉力。这里的“张力”是力学上的力，与休息时觉得肌肉紧是两种概念。',
        refs: ['tensionSignal', 'acsm']
      },
      {
        heading: '一次用力怎样影响肌肉生长',
        text: '肌纤维能把受力和形变转化为细胞内信号。其中一条重要通路涉及名为 mTORC1 的蛋白质复合体，它能调节细胞合成蛋白质的过程。哪些结构最先感知这些力，科学家仍在研究。',
        refs: ['tensionSignal']
      },
      {
        heading: '训练后，肌肉仍在更新',
        text: '肌肉中的蛋白质一直在合成和分解。食物蛋白提供氨基酸，抗阻训练让肌肉对营养刺激更敏感。多次训练和恢复后，若合成的肌原纤维蛋白长期多于分解的部分，肌纤维就能逐渐增粗。',
        refs: ['muscleTurnover', 'sportsNutrition', 'protein']
      },
      {
        heading: '为什么重量先涨，围度还没变',
        text: '一个运动神经元和它支配的一组肌纤维叫运动单位。训练能改变这些单位何时加入发力、神经信号发得多快。动作练熟后，同样重量可能感觉更轻。每组能多做两次，不能直接换算成增加了多少肌肉。',
        refs: ['neuralAdaptation', 'acsm']
      },
      {
        heading: '酸痛和增长没有固定比例',
        text: '刚换动作时，一部分新合成的蛋白质可能用于修复和重塑。人体实验中，首次训练后的合成反应很强，却未预测后来肌肉增厚多少。练熟后酸痛减少很常见，不用为重新练酸而频繁换动作。',
        refs: ['repair', 'doms']
      },
      {
        heading: '把目标落实到下次训练',
        text: '在同一台器械、相同座椅设置和可控幅度下，记录正式组的重量、次数与余力。几周后若同样费力程度下能多做几次，说明这个动作的能力在进步。再结合围度趋势判断，避免只看练完当下的饱胀感。',
        refs: ['repProgress', 'muscleTurnover']
      }
    ]
  },
  {
    id: 'stretching',
    title: '拉伸怎样才算到位？',
    summary: '目标区域有温和牵拉感，能自然呼吸，关节没有夹痛。练前可动态活动，想长期增加活动范围再安排规律的静态拉伸。',
    sections: [
      {
        heading: '先分清动态和静态',
        text: '动态拉伸是在能控制的范围内反复进入和退出牵拉位置。静态拉伸是在感到轻轻牵拉时停留。两者都能暂时增加活动范围。前者便于过渡到接下来的动作，后者方便单独练柔韧性。',
        refs: ['stretchTiming', 'stretchHow']
      },
      {
        heading: '同一个半跪动作，两种用法',
        text: '后膝下垫软垫，髋朝正前方，躯干直立。轻收后腿一侧臀部，骨盆略向前移，感受后腿髋前侧的牵拉。练前可缓慢往返 5 次。练后想做静态版，停在舒服的位置即可。不要靠挺腰增加幅度。',
        refs: ['hipPractice', 'stretchHow']
      },
      {
        heading: '力度靠感觉，时间用钟表',
        text: '若能放松呼吸、不必咬牙、没有刺痛或麻木，通常就够了。先试每侧 2 次，每次 30 秒，每周 2–3 天。也可以每次 20 秒做 3 次。腹股沟夹痛或膝盖压痛时退出，改用更舒适的动作。',
        refs: ['flexibility', 'stretchHow', 'stretchDose']
      },
      {
        heading: '训练前能不能静态拉伸',
        text: '如果某处活动受限，短暂轻拉后再做动态练习和专项试练即可。同一肌群累计静态拉伸约 60 秒或更久，紧接着测试力量或爆发力，短时表现更可能下降。需要跳跃或冲刺时，把长时间静态拉伸留到练后。',
        refs: ['stretchTiming']
      },
      {
        heading: '为什么能伸得更远',
        text: '长期改善可能同时来自两个变化。组织受到牵拉时产生的被动阻力减小，身体也更能耐受牵拉感。研究没有发现肌束长度必然增加。能伸得更远，不能证明刚刚拉开了粘连。',
        refs: ['stretchMechanism', 'fascia']
      },
      {
        heading: '用实际动作验收',
        text: '每周挑相同时间，在相似热身后比较一个动作，例如相同步距下后腿髋前是否更舒适。若只有拉完当下改善，几周后仍明显受限或反复疼痛，先评估动作和关节状况，不要继续加大拉力。',
        refs: ['stretchDose', 'stretchHow', 'lifting']
      }
    ]
  },
  {
    id: 'dose',
    title: '重量、次数和组数怎么选？',
    summary: '先找到能稳定做完、还能再做两三次的重量。记录每组次数和余力，先逐次增加次数，稳定达到上限再加重量。',
    sections: [
      {
        heading: '12RM 的重量要做几次？',
        text: '12RM 指你用标准动作最多做 12 次的重量。若计划做 10 次、留 2 次余力，可以试估计的 12RM。每组目标次数加上余力就是当组的选重参考。写着 3 组 × 10 次、约 12–13RM，就每组做 10 次，留 2–3 次。无需测极限。',
        refs: ['reserveLoad','reserveEstimate','acsm']
      },
      {
        heading: '后几组要换重量吗？',
        text: '先用轻重量试做。每组重新估计余力，上一组还能做 3 次，这组可能只剩 1 次。先休息充分，必要时降一档或提前结束。免握与减量安排至少留 3 次，初次试用可更轻。徒手控制练习保持顺畅呼吸，动作失稳就停，不估 RM。',
        refs: ['reserveLoad','acuteFailure','lifting']
      },
      {
        heading: '从一个能重复的动作开始',
        text: '以腿屈伸或腿弯举为例，先选能稳定坐好、手腕无需承重的机型。热身后可试 2 组，每组 10–15 次。第 10 次前就要甩动或抬臀，下一组先减重。做到 15 次仍很轻松，下次可小幅加重。',
        refs: ['acsm', 'lifting']
      },
      {
        heading: '余力 RIR 怎么估',
        text: '做完第 12 次，想象保持相同幅度和节奏，还能完整做几次。估计能再做 2 次，就是 RIR 2。靠缩短幅度、借力才能做出来的次数不算。自估有误差，先用 2–3 次余力这个范围，没必要练到失败去验证。',
        refs: ['reserveEstimate', 'acsm']
      },
      {
        heading: '有效刺激是否一定要力竭',
        text: '有挑战的组更有利于增肌。一次 8 周下肢试验中，保留 1–2 次余力与练到力竭的股四头肌增厚接近，力竭却让后续速度和次数下降更多。较轻重量也能增肌，但相关研究多要求很努力，轻松做完几次并不等价。',
        refs: ['effortDose', 'nearFailure', 'loadStudy']
      },
      {
        heading: '为什么组间要等一会儿',
        text: '肌肉收缩直接消耗 ATP。磷酸肌酸帮助快速补充 ATP，它自身的储备也要在休息中恢复。腿部器械可先休息 90 秒。若同样重量从 12 次骤降到 7 次，下一组前可多等 30–60 秒，也检查前面是否练得太累。',
        refs: ['muscleEnergy', 'fuelRecovery', 'interval']
      },
      {
        heading: '按肌群看周量，按实际完成统计',
        text: '例如最近 7 天做了腿屈伸 3 组和分腿蹲每侧 3 组，可记每侧股四头肌约 6 个主要训练组。腿弯举另计大腿后侧，轻松热身不计入。健康成人研究中每肌群每周约 10 组或以上平均更有利于增肌，较少组数也能有效，额外收益会递减。',
        refs: ['acsm', 'volumeTrend']
      },
      {
        heading: '怎样在下一次进步',
        text: '例如同档位两组完成 12 次和 11 次，下次可争取 12 次和 12 次。连续两次训练都能做满 15 次、仍有余力且次日状态好，再加最小一档并回到次数下限。若增加后做不到 10 次，就退回原档。一次只调整一项。',
        refs: ['repProgress', 'acsm']
      }
    ]
  },
  {
    id: 'fasciaCare',
    title: '肌肉紧就是筋膜粘连吗？',
    summary: '仅凭按起来硬，无法判断组织粘连。先看有没有局部受伤或手术史，再分开记录紧感、活动范围和功能变化。',
    sections: [
      {
        heading: '筋膜在哪儿',
        text: '筋膜是包裹和支持肌肉等结构的结缔组织，含有胶原纤维。按压身体时，手下同时有皮肤、皮下组织、筋膜和肌肉。摸到一块偏硬的区域，很难单凭这一点认定具体是哪层组织出了问题。',
        refs: ['fasciaAnatomy', 'palpation']
      },
      {
        heading: '临床上确实有粘连',
        text: '例如手部受伤或手术后，伤口修复形成瘢痕，有时会和深层肌腱等组织粘在一起，影响滑动。这种局部情况需要结合病史和功能检查。若近期有创伤或手术，按治疗团队的时间表活动，避免自行强拉或深压。',
        refs: ['scarTissue']
      },
      {
        heading: '感觉很紧，组织一定更硬吗',
        text: '在慢性背痛研究中，有人感觉背很僵，仪器测得的刚度却没有相应增加。感觉是真实的，但它也受感觉信息处理影响。这项研究不能解释每个人的肩颈紧张，提醒我们要把紧感与实测功能分开看。',
        refs: ['feltStiff']
      },
      {
        heading: '滚完马上变松说明了什么',
        text: '一项小型试验里，大腿滚压后屈膝范围增加，感到牵拉的角度也变了，测得的被动刚度没有同步变化。短期舒服可以是有价值的结果，现有证据不足以把效果归因于压开粘连。',
        refs: ['rolling', 'fascia']
      },
      {
        heading: '平时能预防什么',
        text: '可以针对久坐不适和训练后酸紧做调整。例如在任务切换时起身走动，刚换动作时少做几组，适应后再逐步加量。没有可靠依据要求普通训练者天天滚压来预防粘连，固定休息间隔的效果也因人而异。',
        refs: ['stiffness', 'breaks', 'doms', 'fascia']
      },
      {
        heading: '用一个动作做对照',
        text: '例如坐久后先记抬臂的舒适高度和紧感，再轻走两分钟，复测同一动作。连续几次都改善就保留这个习惯。若持续僵硬、活动越来越差、出现明显无力或发热，及时就医，不用等观察结束。',
        refs: ['stiffness', 'shoulderCare']
      }
    ]
  },
  {
    id: 'dayChoice',
    title: '今天照练、减量还是休息？',
    summary: '先排除疼痛和异常症状，再看上次练了什么、近期有没有打球、昨晚睡得怎样。最后用轻量试做决定今天练多少。',
    sections: [
      {
        heading: '先看有没有需要停下的信号',
        text: '腕部用力、抬臂或屈髋有锐痛、卡住或不稳，先停掉诱发动作。有握持或支撑限制时，避开重握、悬垂和手撑，别用加重测试恢复。突发剧痛、明显变形、持续麻木或新发无力需要紧急评估。',
        refs: ['lifting', 'wristCare', 'shoulderCare', 'neckCare']
      },
      {
        heading: '要等到完全恢复吗？',
        text: '自感恢复七成不等于力量只剩七成。只在负荷已获允许且无痛时，用相同器械、顺序和动作幅度比较第一组，尽量保留相同余力。若只是略紧、试做稳定，可勾选减量。若热身后仍明显乏力或反复借力，改轻活动或休息。连续多次退步，先减量并检查睡眠与饮食。',
        refs: ['recoveryFeel','acuteFailure','reserveEstimate']
      },
      {
        heading: '按上次真正完成的课往后排',
        text: '五天可用胸腹、背肩、恢复、腿、恢复。四天版合并为胸腹、背肩、腿、恢复。相同每轮组数下，缩短到四天会让平均周量增加 25%，因此四天版适当减少了组数。切换前先看恢复情况，漏了一天就顺延，不用挤在一天补齐。',
        refs: ['splitReview', 'volumeTrend']
      },
      {
        heading: '篮球也会用掉腿部的恢复时间',
        text: '高强度比赛后，有些球员的跳跃或冲刺表现会下降 24–48 小时。若昨天刚打全场，今天下楼仍腿沉，就把腿日顺延，改成轻松活动或休息。投篮和全场对抗的负荷相差很大，要结合实际强度和时长。',
        refs: ['ballFatigue', 'dailyFeedback']
      },
      {
        heading: '把睡眠和热身放在一起判断',
        text: '多数成人可参考每晚 7–9 小时。偶尔少睡一晚，先观察精神、平衡和轻量动作。若只是稍累，试做仍稳定，可少做一组、至少留 3 次余力。若困倦明显、动作反复失控或身体不适，优先休息。',
        refs: ['sleepBasics', 'sleepPerformance', 'dailyFeedback']
      },
      {
        heading: '一次轻量核心日的例子',
        text: '如果今天只有十几分钟空闲，可以先走 5 分钟，再试死虫式每侧 5 次、自重臀桥 8 次。动作轻松且无痛，可各做 1–2 组。腰髋有夹痛就停，起卧需要用受限的手撑地时改为散步。',
        refs: ['deadBug', 'core', 'lifting']
      },
      {
        heading: '次晨反馈决定下次怎么改',
        text: '记下肩腕活动、上下楼和起身是否比训练前更难。轻微肌肉酸感、动作正常时可先观察。若原有关节痛加重，暂停诱发动作，反复出现就面诊。若动作稳定、余力合适、次日恢复正常，下一课再考虑增加次数。',
        refs: ['doms', 'shoulderExercise', 'wristCare', 'repProgress']
      }
    ]
  }
);

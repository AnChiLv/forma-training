'use strict';

// 接在 catalog.js 或 evidence.js 后加载。算例仅用于演示，份量和时间可按训练与饮食习惯调整。
Object.assign(window.SOURCES, {
  foodCNS: {
    title: '中国营养学会 · 《中国居民膳食指南（2022）》平衡膳食八准则',
    url: 'https://dg.cnsoc.org/article/04/J4-AsD_DR3OLQMnHG0-jZA.html',
    note: '一般人群的食物搭配、蔬果奶类、规律进餐和控油减盐建议。'
  },
  foodEnergy: {
    title: '澳大利亚体育学院 · 运动与能量供应',
    url: 'https://www.ausport.gov.au/ais/nutrition/energy-availability',
    note: '介绍训练量增加时的进食需要、长期能量不足的早期信号和专业评估。'
  },
  foodACSM: {
    title: '美国运动医学会等 · 营养与运动表现联合立场声明（2016）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26891166/',
    note: '应按项目、训练量和恢复需求安排食物、液体的种类、摄入量和时间。'
  },
  foodISSN: {
    title: '国际运动营养学会 · 营养摄入时机（2017）',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28919842/',
    note: '优先满足全天蛋白质需求，单次摄入量和间隔的建议部分依据短期肌蛋白合成研究。'
  },
  foodSingle: {
    title: 'Trommelen 等 · 一次训练后的蛋白质利用（2023）',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10772463/',
    note: '单次较大剂量仍可延长合成反应。实验只观察一次训练后的恢复，无法确定长期最优分餐方案。'
  },
  foodStrength: {
    title: 'Henselmans 等 · 碳水化合物与力量训练表现（2022）',
    url: 'https://www.mdpi.com/2072-6643/14/4/856',
    note: '这篇系统综述区分了空腹、已进食和大训练量的情况。研究关注的是运动表现。'
  },
  foodMeals: {
    title: '梅奥诊所 · 训练前后的正餐和加餐',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045506',
    note: '提供餐量、进餐时机和恢复餐的示例，建议结合自己的胃肠反应调整。'
  },
  foodCourt: {
    title: '澳大利亚体育学院 · 运动中怎样补充碳水化合物',
    url: 'https://www.ausport.gov.au/ais/nutrition/supplements/group_a/sports-foods2/sports-drink/how-and-when-do-i-use-it',
    note: '表 1 分列不同运动时长的建议，包括反复启动、停顿的球类活动。'
  },
  foodFluid: {
    title: '美国运动防护师协会 · 运动人群的补液建议（2017）',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5634236/',
    note: '按运动时长、环境和个人出汗量安排补液。过量饮用水或运动饮料都有风险。'
  },
  foodCalcium: {
    title: '美国国立卫生研究院 · 钙的食物来源',
    url: 'https://ods.od.nih.gov/factsheets/Calcium-Consumer/',
    note: '包括乳制品、部分蔬菜、添加钙的豆饮及其他不依赖牛奶的选择。'
  },
  foodVitD: {
    title: '美国国立卫生研究院 · 维生素 D',
    url: 'https://ods.od.nih.gov/factsheets/VitaminD-Consumer/',
    note: '说明维生素 D 对钙吸收的作用、食物来源及过量补充的风险。'
  },
  foodB12: {
    title: '美国国立卫生研究院 · 维生素 B12',
    url: 'https://ods.od.nih.gov/factsheets/VitaminB12-Consumer/',
    note: '很少或完全不吃动物性食物时，要留意维生素 B12 的可靠来源。'
  },
  foodIron: {
    title: '美国国立卫生研究院 · 铁的摄入、吸收与补充风险',
    url: 'https://ods.od.nih.gov/factsheets/Iron-Consumer/',
    note: '介绍铁的食物来源、缺铁风险较高的人群、过量摄入的危害和药物相互作用。'
  },
  foodAnemia: {
    title: '英国 NHS · 缺铁性贫血的检查与治疗',
    url: 'https://www.nhs.uk/conditions/iron-deficiency-anaemia/',
    note: '乏力可能有多种原因。应结合病史、血液检查和潜在失血等原因评估。'
  },
  foodLabel: {
    title: '国家卫生健康委 · 《餐饮食品营养标识指南》问答',
    url: 'https://www.nhc.gov.cn/sps/c100088/202012/9f71d532e5684a54a63090a75eb737fb/files/1732844456897_92407.pdf',
    note: '介绍餐饮食品每份或每百克的标示方法，以及烹调油、调味品、钠和食盐的计算。'
  },
  foodWeigh: {
    title: '英国 NHS 考文垂与沃里克郡大学医院 · 饮食记录方法',
    url: 'https://www.uhcw.nhs.uk/download/clientfiles/files/Patient%20Information%20Leaflets/Clinical%20Support%20Services/Dietetics/Food%20record.pdf#page=2',
    note: '记录实际食量、烹饪方式及调料，区分米、面、肉等食物的生重与熟重。'
  },
  foodSalt: {
    title: '世界卫生组织 · 减少钠摄入',
    url: 'https://www.who.int/zh/news-room/fact-sheets/detail/sodium-reduction',
    note: '约 400 毫克钠相当于 1 克食盐。总钠摄入还包括加工食品和调味品中的钠。'
  },
  foodError: {
    title: '美国国家癌症研究所 · 膳食调查的测量误差',
    url: 'https://epi.grants.cancer.gov/dietary-assessment-primer/concepts/error/',
    note: '自报饮食与真实摄入量可能有差距。随机误差和长期固定方向的偏差需要分开考虑。'
  }
});

window.GUIDES.push(
  {
    id: 'dietBalance',
    title: '想增肌又想控体脂，怎么调饭量？',
    summary: '先保持规律进餐和力量训练。把每周平均体重、腰围和训练表现放在一起看，再决定要不要调饭量。',
    sections: [
      {
        heading: '从能维持体重的饭量开始',
        text: '持续少吃可能削弱力量训练带来的瘦体重增长，即使力量仍有进步。若最近体重稳定、训练恢复良好，先保留平时的饭量。正餐搭配主食、蔬菜和鱼、蛋、瘦肉或豆制品。',
        refs: ['energy', 'foodCNS']
      },
      {
        heading: '用可比的记录看变化',
        text: '可选每周几个固定的早晨，用同一台秤、穿相近的衣服称重，算出本周读数的平均值。每周量一次腰围，软尺水平绕过最下方肋骨与髋骨上缘的中点，自然呼气后读数。另记一个常练动作的重量和规范次数。',
        refs: ['weight', 'waist', 'acsm']
      },
      {
        heading: '例如每 3–4 周做一次决定',
        text: '若周均体重平稳、腰围缩小，同样重量能多做几次，可以继续。若体重和腰围连续几周都增大，且控脂是首要目标，先把常喝的含糖饮料换成水，再看趋势。这些指标只能提示方向，算不出长了多少肌肉。',
        refs: ['energy', 'foodCNS', 'waist']
      },
      {
        heading: '哪些情况该暂停减脂',
        text: '加练或多打球后，若体重持续下降、训练表现变差，先恢复规律正餐，在运动前后补一份主食。若频繁生病、反复受伤或月经异常，应暂停限制饮食，找运动医学医生和营养师评估原因。',
        refs: ['foodEnergy', 'foodACSM']
      }
    ]
  },
  {
    id: 'dietProtein',
    title: '蛋白质吃多少，怎么分到每餐？',
    summary: '规律力量训练的健康成人，可按每天每公斤体重约 1.6 克蛋白质做起点。先看全天总量，再分到正餐和加餐里。',
    sections: [
      {
        heading: '1.6 克是怎么来的',
        text: '一项汇总 49 项研究的分析发现，参与者每天每公斤体重的总蛋白质摄入达到约 1.6 克后，继续补充对瘦体重增长的额外帮助不明显。这是群体估计，个人需求会随训练、饮食和健康状况变化。',
        refs: ['protein', 'sportsNutrition']
      },
      {
        heading: '以体重 70 公斤为例',
        text: '每天约 112 克，可以分成早餐 25 克、午餐 30 克、加餐 22 克、晚餐 35 克。运动营养研究常用每次 20–40 克、相隔约 3–4 小时的分法。按作息灵活调整即可，单餐超过 40 克也不等于浪费。',
        refs: ['foodISSN', 'foodSingle']
      },
      {
        heading: '算蛋白质时，先看包装单位',
        text: '假设一款牛奶每 100 毫升含 3.2 克蛋白质，一盒 250 毫升就提供 8 克。再加上鸡蛋、主食和其他食物中的蛋白质，才是整餐总量。日常食物能满足需求时，无需额外喝蛋白粉。',
        refs: ['foodLabel', 'foodCNS', 'sportsNutrition']
      },
      {
        heading: '有肾病时请单独确认',
        text: '肾病不同阶段、是否接受透析，都会改变蛋白质需求。已经有肾病或医嘱要求限制蛋白质时，请和医生或肾病营养师确认目标，再安排份量。',
        refs: ['kidney']
      }
    ]
  },
  {
    id: 'dietTiming',
    title: '练力量和打篮球，前后怎么吃喝？',
    summary: '普通力量课前吃过正餐，带水通常就够。长时间反复冲刺时，提前准备碳水化合物和水，结束后再补一餐。',
    sections: [
      {
        heading: '开练前，按剩余时间选餐量',
        text: '比如晚上 7 点上场，可以在下午 3–4 点吃米饭、鸡肉或豆腐和蔬菜，随餐喝水。若午饭吃得早，可改在上场前 1–2 小时吃香蕉和面包等熟悉的小份食物。先在训练时试吃，按饥饿感和胃部舒适度调整。',
        refs: ['foodMeals', 'foodACSM']
      },
      {
        heading: '普通力量课不必额外补糖',
        text: '已吃过饭、训练量适中时，额外补碳水对当次力量表现的帮助有限。不到 1 小时的一般训练，水通常就够。若空腹很久或要连续做很多组，可以先试一份容易消化的加餐。',
        refs: ['foodStrength', 'foodFluid', 'foodMeals']
      },
      {
        heading: '长时间打全场，利用暂停补给',
        text: '持续约 1–2.5 小时、反复高强度跑跳的训练或比赛，可参考每小时 30–60 克碳水，从低端试起。比如每 100 毫升含 6 克碳水的饮料，500 毫升有 30 克。也可用食物配水，轻松投篮无需照搬。',
        refs: ['foodCourt', 'foodISSN']
      },
      {
        heading: '喝多少水，看环境和出汗量',
        text: '把水放在手边，组间或暂停时分次喝。天热、时间长、出汗多时，可考虑含钠饮料。上面的 500 毫升只用于换算碳水。避免为凑数强灌，喝到运动后体重反而增加，可能增加低钠血症风险。',
        refs: ['foodFluid', 'foodCourt']
      },
      {
        heading: '练完后，先看下一餐有多远',
        text: '碳水帮助补回肌糖原，蛋白质提供修复肌肉所需的氨基酸。若两小时内能吃饭，可选米饭、鱼或豆腐、蔬菜和水。若正餐很晚或当天还有下一场，先吃酸奶配香蕉和面包，再安排正餐。',
        refs: ['foodMeals', 'foodISSN', 'foodACSM']
      }
    ]
  },
  {
    id: 'dietMicro',
    title: '维生素和矿物质，哪些值得留意？',
    summary: '从每天吃的食物里找缺口。少吃奶类时留意钙，纯素饮食要有可靠的维生素 B12 来源。持续疲劳先查原因。',
    sections: [
      {
        heading: '先看看常缺哪一类食物',
        text: '按中国居民膳食指南，一般成人每天可安排至少 300 克新鲜蔬菜，其中约一半选深色蔬菜，另吃 200–350 克新鲜水果。搭配全谷物、大豆制品、奶类和适量坚果，比只盯着蛋白质更容易吃得多样。',
        refs: ['foodCNS']
      },
      {
        heading: '钙和维生素 D 一起考虑',
        text: '奶及奶制品每天可按相当于 300 毫升以上液态奶安排。不喝奶时，可选标签明确标有钙含量的强化豆奶，搭配小白菜等蔬菜。维生素 D 帮助吸收钙，三文鱼等富脂鱼类能提供一些。避免自行大剂量补充。',
        refs: ['foodCNS', 'foodCalcium', 'foodVitD']
      },
      {
        heading: '纯素饮食要安排维生素 B12',
        text: '鱼、肉、蛋、奶是常见来源。普通未强化的植物性食物无法可靠提供维生素 B12。长期纯素时，查看强化食品的营养标签，并请营养师帮助确定是否需要补充剂和合适的用量。',
        refs: ['foodB12']
      },
      {
        heading: '累了，先别自己加铁片',
        text: '瘦肉和豆类都能提供铁。豆类配甜椒或橙子，有助于吸收植物中的铁。月经量大或经常献血的人更需留意。持续乏力要就医查原因，医生可能安排验血。自行大剂量补铁可能引起腹痛、便秘甚至中毒。',
        refs: ['foodIron', 'foodAnemia']
      }
    ]
  },
  {
    id: 'dietEstimate',
    title: '生重、熟重和外卖，怎么记得更准？',
    summary: '称实际吃下的份量，选对应的生熟条目。外卖的油和酱料难以精确估计，保留估算说明，方便日后比较。',
    sections: [
      {
        heading: '放上空碗后再归零',
        text: '把空碗放上食物秤，按归零，再盛食物。若盛了 200 克米饭，最后剩 50 克，就记 150 克熟米饭。带骨、带皮的食物也按实际吃掉的可食部分记录。',
        refs: ['foodWeigh', 'foodLabel']
      },
      {
        heading: '生米和熟饭只能选一条',
        text: '米煮熟会吸水。假设一锅 100 克生米只加水煮出 250 克米饭，吃掉一半就记 125 克熟米饭，或按这锅的比例记 50 克生米。不同锅的吸水量会变，别把算例当成固定换算比。',
        refs: ['foodWeigh']
      },
      {
        heading: '外卖把油和酱料也算进去',
        text: '有商家营养表时，先看标的是整份还是每 100 克。没有时，选做法相近的菜品，记下实际吃了几成、酱汁用了多少。若按食材分开记，要估算烹调油。若整道菜的条目已含油，避免重复添加。',
        refs: ['foodLabel', 'foodWeigh', 'foodError']
      },
      {
        heading: '把钠换成看得懂的食盐量',
        text: '约 400 毫克钠相当于 1 克盐。若标签写每 100 克含钠 600 毫克，吃 150 克就摄入 900 毫克钠，折合约 2.25 克盐。中国膳食指南建议一般成人每天食盐不超过 5 克，酱油、加工食品等也要算在内。',
        refs: ['foodLabel', 'foodSalt', 'foodCNS']
      },
      {
        heading: '查找总是漏掉的部分',
        text: '偶尔估错一餐和每天都漏记一杯饮料，影响不同。若记录与几周的体重趋势不一致，先核对生熟、份量、饮料和油。未知用量标为估算，别因一次外卖的数字就跳过下一餐。',
        refs: ['foodError', 'foodCNS']
      }
    ]
  }
);

export const examQuestions = [
  {
    id: 1,
    question: '操作发网定型蒸汽机前，第一步应做什么？',
    options: ['直接加压开机', '检查压力表与安全阀', '先放置假发', '关闭排气口'],
    answer: '检查压力表与安全阀',
    explain: '设备点检是上岗前必做步骤，防止压力异常。'
  },
  {
    id: 2,
    question: '发网漂洗后含水率高，最合适的处理方式是？',
    options: ['直接高温烘干', '自然堆放过夜', '低温分层风干', '暴晒 2 小时'],
    answer: '低温分层风干',
    explain: '低温分层风干可减少纤维受损与发网变形。'
  },
  {
    id: 3,
    question: '胶水贴合工序中，皮肤接触风险最高的环节是？',
    options: ['包装贴标', '试戴定位', '仓储盘点', '成品封箱'],
    answer: '试戴定位',
    explain: '试戴定位需接近佩戴区域，必须使用合规防护。'
  },
  {
    id: 4,
    question: '假发分区梳理时，正确顺序是？',
    options: ['后区→中区→前区', '随机处理', '前区→中区→后区', '先顶部后两侧'],
    answer: '后区→中区→前区',
    explain: '按后中前顺序更利于固定角度，减少回弹。'
  },
  {
    id: 5,
    question: '遇到客户头皮敏感反馈，质检应优先核查什么？',
    options: ['物流时效', '发丝长度误差', '材料合规与残留测试', '包装颜色'],
    answer: '材料合规与残留测试',
    explain: '敏感反馈优先排查材料与化学残留指标。'
  },
  {
    id: 6,
    question: '单根钩织时，针号选择的主要依据是？',
    options: ['员工工龄', '当天产量目标', '网底孔径与发丝粗细', '班组人数'],
    answer: '网底孔径与发丝粗细',
    explain: '针号匹配影响牢固度与自然度。'
  },
  {
    id: 7,
    question: '关于消毒记录，哪项符合规范？',
    options: ['只记录日期即可', '每周统一补填', '批次、人员、时间完整留档', '口头确认即可'],
    answer: '批次、人员、时间完整留档',
    explain: '质量追溯需要完整信息链条。'
  },
  {
    id: 8,
    question: '发网裁边不齐时，最可能造成的问题是？',
    options: ['颜色偏差', '佩戴边缘翘起', '物流延误', '标签脱落'],
    answer: '佩戴边缘翘起',
    explain: '裁边平整度直接影响贴合效果。'
  },
  {
    id: 9,
    question: '班前 5S 检查不包括以下哪项？',
    options: ['工位整洁', '工具定位', '网络带宽', '废弃物分类'],
    answer: '网络带宽',
    explain: '5S关注现场管理，不含网络性能。'
  },
  {
    id: 10,
    question: '关于高温定型，正确说法是？',
    options: ['温度越高越稳', '可忽略纤维耐热等级', '需遵守工艺卡温度区间', '只看外观效果'],
    answer: '需遵守工艺卡温度区间',
    explain: '超温会导致纤维脆化、光泽异常。'
  },
  {
    id: 11,
    question: '客户定制卷度时，必须先确认的是？',
    options: ['员工偏好', '当日库存', '卷度标准样与沟通记录', '运输方式'],
    answer: '卷度标准样与沟通记录',
    explain: '先统一标准，才能保证交付一致。'
  },
  {
    id: 12,
    question: '发现批量掉发异常时，第一处理动作是？',
    options: ['继续出货', '返工后不记录', '立即隔离批次并上报', '等客户投诉再处理'],
    answer: '立即隔离批次并上报',
    explain: '先隔离可阻断风险扩散，便于追溯。'
  }
]

export const posts = [
  {
    id: 'net-process',
    name: '发网处理',
    desc: '负责发网修边、定型、清洗与基础质检，强调稳定交付与工艺一致性。',
    skills: ['发网裁边', '蒸汽定型', '批次记录']
  },
  {
    id: 'hooking',
    name: '钩织制作',
    desc: '负责手工钩织、分区密度控制与毛流方向设计，强调自然度与牢固度。',
    skills: ['单结/双结工艺', '密度分区', '毛流控制']
  },
  {
    id: 'quality',
    name: '质检与包装',
    desc: '负责成品外观、牢固度、气味残留检测和最终出货包装。',
    skills: ['抽检标准', '问题追溯', '包装规范']
  }
]

export const learningPaths = {
  'net-process': {
    postName: '发网处理',
    target: '4 周内具备独立处理标准发网、异常复盘与工艺优化能力。',
    chapters: [
      {
        id: 'np-1',
        title: '发网结构与材质识别',
        duration: '18 分钟',
        summary: '认识常见网底材质、孔径规格和适用场景。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '本章聚焦发网基础结构。你需要掌握瑞士网、法网等材质差异，理解孔径对透气性和牢固度的影响。学习后应能根据工单快速判断合适网底。',
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
          'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80'
        ]
      },
      {
        id: 'np-2',
        title: '原料验收与批次标识',
        duration: '21 分钟',
        summary: '掌握原料外观抽检、批次编码和入库标记方法。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '本章聚焦原料入场标准。你需要识别批次差异，执行基础抽检并完成标识归档，确保后续工序可追溯。',
        images: ['https://images.unsplash.com/photo-1453413453658-5efa8e6e8e72?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-3',
        title: '发网清洗前预处理',
        duration: '20 分钟',
        summary: '学习预浸、消毒和纤维保护的标准动作。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '预处理决定清洗质量。你需要按工艺标准执行预浸、消毒和纤维护理步骤，减少后续纤维损耗。',
        images: ['https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-4',
        title: '发网清洗与干燥标准',
        duration: '22 分钟',
        summary: '掌握清洗剂比例、漂洗流程、低温风干规范。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '清洗环节影响成品气味与舒适度。你需要按照工艺卡控制清洗剂比例，执行二次漂洗，最后进行低温分层风干并记录批次时间。',
        images: [
          'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=80'
        ]
      },
      {
        id: 'np-5',
        title: '发网裁边与贴合检查',
        duration: '26 分钟',
        summary: '学习裁边工具使用、曲线边缘处理和翘边判定。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '本章是上岗关键能力。重点在于控制边缘误差、处理弧形区域，使用标准头模进行贴合检查，避免翘边与局部鼓包。',
        images: [
          'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=1200&q=80'
        ]
      },
      {
        id: 'np-6',
        title: '蒸汽定型与温控管理',
        duration: '24 分钟',
        summary: '掌握蒸汽设备安全操作、温区控制和定型复核。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '本章重点在于温控。你需要按不同材质执行分区定型，规避过热导致的纤维脆化与光泽失衡。',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-7',
        title: '密度修正与边缘过渡',
        duration: '23 分钟',
        summary: '学习前额过渡区密度控制与自然发际线修整。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '通过密度分布修正实现自然过渡。你需要针对前额、两鬓和后区执行差异化处理，提升佩戴自然度。',
        images: ['https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-8',
        title: '胶区准备与贴合工艺',
        duration: '20 分钟',
        summary: '掌握胶区清洁、定位和贴合压实流程。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '本章围绕贴合稳定性。你需要控制胶区边界、定位角度与压实时间，避免出现翘边和局部鼓包。',
        images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-9',
        title: '成品复核与缺陷判定',
        duration: '19 分钟',
        summary: '学习外观复核、缺陷分级和返工建议输出。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '本章建立复核体系。你需要基于缺陷图谱进行分级判定，并给出标准化返工建议。',
        images: ['https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-10',
        title: '包装交付与档案追溯',
        duration: '17 分钟',
        summary: '掌握封装规范、交付清单与档案留存标准。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '本章目标是稳定交付。你需要完成成品封装检查、附件核对和档案归档，确保全流程可追溯。',
        images: ['https://images.unsplash.com/photo-1453413453658-5efa8e6e8e72?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-11',
        title: '异常案例复盘',
        duration: '25 分钟',
        summary: '复盘常见批量异常并建立快速处置模板。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '通过案例复盘提升问题处理效率。你需要完成异常归因、处置路径设计和复发预防方案制定。',
        images: ['https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'np-12',
        title: '工艺优化与效率提升',
        duration: '28 分钟',
        summary: '学习标准节拍优化与质量稳定性提升方法。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '结业章聚焦持续优化。你将基于前序数据，优化工位节拍、降低返工率，并形成个人工艺改进计划。',
        images: ['https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80']
      }
    ]
  },
  hooking: {
    postName: '钩织制作',
    target: '4 周内完成高自然度钩织并通过牢固度与外观抽检。',
    chapters: [
      {
        id: 'hk-1',
        title: '钩织基础与针号选择',
        duration: '20 分钟',
        summary: '理解网底孔径与针号、发丝粗细匹配关系。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '你将学习单结和双结的差异，掌握不同区域的钩织速度与针距控制。',
        images: ['https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'hk-2',
        title: '结型与牢固度匹配',
        duration: '22 分钟',
        summary: '掌握单结、双结在不同区域的应用标准。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '本章聚焦结型策略。你需要根据区域受力和自然度目标选择结型，平衡牢固度与外观。',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'hk-3',
        title: '发际线密度设计',
        duration: '24 分钟',
        summary: '学习前额、两鬓密度分布与过渡曲线设计。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '本章建立发际线设计思路。你需要控制稀疏过渡层，避免边界生硬造成不自然观感。',
        images: ['https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'hk-4',
        title: '毛流方向与旋向控制',
        duration: '23 分钟',
        summary: '掌握不同头区毛流方向与旋向处理规则。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '毛流方向决定佩戴自然度。本章要求你在不同头区执行差异化旋向，减少异常回弹。',
        images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'hk-5',
        title: '高密度区钩织节拍',
        duration: '21 分钟',
        summary: '建立高密度区域的稳定节拍与一致性控制。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '本章重点提升效率。你将学习节拍分段与复检节点设置，保持批量输出稳定。',
        images: ['https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'hk-6',
        title: '返工与补密标准',
        duration: '19 分钟',
        summary: '掌握返工判定、补密边界与二次复检流程。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '本章用于降低返工成本。你需要明确补密边界，避免过补导致局部突兀。',
        images: ['https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'hk-7',
        title: '耐久性抽检与拉力测试',
        duration: '18 分钟',
        summary: '学习拉力测试、抽检记录和问题闭环。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '通过耐久性测试验证工艺质量。本章要求你输出标准化测试记录并完成问题闭环。',
        images: ['https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'hk-8',
        title: '高级自然发际线实战',
        duration: '30 分钟',
        summary: '综合应用密度、毛流、结型完成高级发际线制作。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '结业章通过实战案例完成综合训练，目标是输出可交付的高级自然发际线成品。',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80']
      }
    ]
  },
  quality: {
    postName: '质检与包装',
    target: '3 周内可独立完成出货质检、风险判定与交付复核。',
    chapters: [
      {
        id: 'qa-1',
        title: '成品质检判定标准',
        duration: '19 分钟',
        summary: '掌握掉发率、边缘完整度、残留气味判定。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '本章讲解抽检标准和不合格处理流程，帮助你形成闭环追溯习惯。',
        images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'qa-2',
        title: '气味与残留检测',
        duration: '18 分钟',
        summary: '掌握气味分级、残留判断与复洗建议。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '本章聚焦化学残留与气味控制。你需要使用标准量表进行分级并给出处理建议。',
        images: ['https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'qa-3',
        title: '掉发率与拉力抽检',
        duration: '22 分钟',
        summary: '学习掉发率测试、拉力测试和判废标准。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '本章强调耐久性指标。你需要完成标准抽样并形成可追溯测试记录。',
        images: ['https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'qa-4',
        title: '边缘平整度与贴合检查',
        duration: '20 分钟',
        summary: '掌握边缘平整度判定和贴合异常识别。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '本章通过缺陷图谱建立边缘判定标准，帮助你快速识别翘边、鼓包等问题。',
        images: ['https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'qa-5',
        title: '颜色与光泽一致性复核',
        duration: '19 分钟',
        summary: '学习色差判定、光泽复核和分级建议。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '颜色一致性直接影响客户感知。本章要求你完成批次比对并输出分级结果。',
        images: ['https://images.unsplash.com/photo-1453413453658-5efa8e6e8e72?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'qa-6',
        title: '包装规范与出货清单',
        duration: '17 分钟',
        summary: '掌握封装规范、附件核对与清单复核流程。',
        video: 'https://www.w3schools.com/html/movie.mp4',
        text: '本章确保交付完整。你需要执行包装清单核对和封装复检，避免漏发错发。',
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'qa-7',
        title: '客户投诉案例追溯',
        duration: '21 分钟',
        summary: '学习投诉归因、批次追溯和纠正预防动作。',
        video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        text: '本章通过真实案例强化追溯能力。你将输出纠正预防方案并完成闭环归档。',
        images: ['https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80']
      },
      {
        id: 'qa-8',
        title: '质检报表与周审',
        duration: '16 分钟',
        summary: '掌握周度报表、风险项汇总与改进提案输出。',
        video: 'https://www.w3schools.com/html/mov_bbb.mp4',
        text: '结业章聚焦质量管理。你需要形成标准周报并提出可执行的工艺改进建议。',
        images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=80']
      }
    ]
  }
}

const autoChapterImages = [
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=80'
]

const autoChapterVideos = [
  'https://www.w3schools.com/html/mov_bbb.mp4',
  'https://www.w3schools.com/html/movie.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
]

function ensurePathChapterCount(pathId, idPrefix, targetCount, seriesTitle, seriesSummary) {
  const path = learningPaths[pathId]
  if (!path) return

  for (let index = path.chapters.length + 1; index <= targetCount; index += 1) {
    path.chapters.push({
      id: `${idPrefix}-${index}`,
      title: `${seriesTitle} ${String(index).padStart(2, '0')}`,
      duration: `${16 + (index % 12)} 分钟`,
      summary: `${seriesSummary}（第 ${index} 章）。`,
      video: autoChapterVideos[(index - 1) % autoChapterVideos.length],
      text: `本章继续围绕${seriesSummary}展开，重点训练标准动作、复核方法与异常修正，确保在真实工位中稳定交付。`,
      images: [autoChapterImages[(index - 1) % autoChapterImages.length]]
    })
  }
}

ensurePathChapterCount('net-process', 'np', 18, '发网处理进阶工艺', '发网处理关键工序与稳定交付能力')
ensurePathChapterCount('hooking', 'hk', 16, '钩织制作专项训练', '钩织效率、自然度与牢固度协同控制')
ensurePathChapterCount('quality', 'qa', 15, '质检包装闭环训练', '质检判定、追溯与交付复核体系')

export const knowledgeDocs = [
  {
    id: 'doc-cleaning',
    title: '《发网清洗与残留控制 SOP v2.1》',
    excerpt: '规定清洗剂配比、二次漂洗与低温风干流程，降低刺激性残留风险。',
    tags: ['清洗', '残留', '风干', '气味'],
    relatedVideo: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    relatedImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'doc-edge',
    title: '《发网裁边与贴合缺陷图谱》',
    excerpt: '总结翘边、鼓包、边缘锯齿等 12 类常见缺陷及处理建议。',
    tags: ['裁边', '贴合', '翘边', '缺陷'],
    relatedVideo: 'https://www.w3schools.com/html/movie.mp4',
    relatedImage: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'doc-safety',
    title: '《上岗安全与班前点检标准》',
    excerpt: '覆盖蒸汽设备安全阀检查、个人防护和异常上报流程。',
    tags: ['安全', '点检', '设备', '上报'],
    relatedVideo: 'https://www.w3schools.com/html/mov_bbb.mp4',
    relatedImage: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80'
  }
]

export const qaTemplates = {
  'doc-cleaning': '根据清洗 SOP，重点不是“洗得更快”，而是“残留可控”。建议按工艺卡配比清洗剂，做二次漂洗，并完成低温分层风干记录。',
  'doc-edge': '翘边问题通常由裁边误差和贴合角度不稳定导致。建议先复查曲线边缘，再按头模重做贴合检查。',
  'doc-safety': '开机前必须先点检压力表与安全阀，异常时立即停机隔离并上报，不要带故障生产。'
}

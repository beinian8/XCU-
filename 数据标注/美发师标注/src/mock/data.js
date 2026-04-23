export const statusLabelMap = {
  pendingClaim: '待领取',
  inProgress: '进行中',
  completed: '已完成',
  pendingReview: '待审核',
  approved: '已通过'
}

const regions = ['北方区域', '华东区域', '华南区域', '西南区域', '华中区域', '西北区域']
const genders = ['男', '女']
const hairLengths = ['短款', '中长款', '长款']
const orderTypes = ['标注', '一审', '二审']
const statusCycle = ['pendingClaim', 'inProgress', 'inProgress', 'completed', 'pendingReview', 'approved']

const pad = (num, len = 4) => String(num).padStart(len, '0')

const formatDeadlineCN = (index) => {
  const day = 22 + (index % 8)
  const hour = 10 + (index % 11)
  return `2026年4月${day}日 ${String(hour).padStart(2, '0')}:00前`
}

const formatDeadlineISO = (index) => {
  const day = 22 + (index % 8)
  const hour = 9 + (index % 10)
  const minute = index % 2 === 0 ? '00' : '30'
  return `2026-04-${String(day).padStart(2, '0')} ${String(hour).padStart(2, '0')}:${minute}`
}

const calcPrice = (orderType, hairLength, index) => {
  const baseMap = {
    标注: 15,
    一审: 10,
    二审: 12
  }
  const lengthMap = {
    短款: 0,
    中长款: 2,
    长款: 3
  }
  return baseMap[orderType] + lengthMap[hairLength] + (index % 5)
}

const createHallOrders = (count = 1200) => {
  return Array.from({ length: count }, (_, idx) => {
    const index = idx + 1
    const region = regions[idx % regions.length]
    const gender = genders[idx % genders.length]
    const hairLength = hairLengths[idx % hairLengths.length]
    const orderType = orderTypes[idx % orderTypes.length]
    const amount = 80 + (idx % 241)
    const price = calcPrice(orderType, hairLength, idx)

    return {
      id: `O-260421-${pad(index)}`,
      title: `${region}-${gender}-${amount}组${hairLength}`,
      orderType,
      deadline: formatDeadlineCN(idx),
      amount,
      price,
      gender,
      hairLength
    }
  })
}

const dashboardStatusCounts = {
  pendingClaim: 14,
  inProgress: 29,
  completed: 325,
  pendingReview: 34,
  approved: 321
}

const createDashboardTasks = () => {
  const tasks = []
  let idx = 0

  for (const status of Object.keys(dashboardStatusCounts)) {
    const count = dashboardStatusCounts[status]
    for (let i = 0; i < count; i += 1) {
      const index = idx + 1
      const sourceOrder = hallOrders[(idx * 5) % hallOrders.length]
      const total = 1 + (idx % 5)

      let done = 0
      if (status === 'inProgress') {
        done = Math.max(1, Math.floor(total * (0.3 + (idx % 3) * 0.2)))
        if (done >= total) done = total - 1
      }
      if (status === 'completed' || status === 'pendingReview' || status === 'approved') {
        done = total
      }

      tasks.push({
        id: `T-20260421-${pad(index)}`,
        summary: sourceOrder.title,
        status,
        done,
        total,
        unitPrice: sourceOrder.price,
        deadline: formatDeadlineISO(idx)
      })
      idx += 1
    }
  }

  return tasks
}

export const hallOrders = createHallOrders(1200)
export const dashboardTasks = createDashboardTasks()

const inProgressTask = dashboardTasks.find((task) => task.status === 'inProgress') || dashboardTasks[0]

export const workbenchTask = {
  id: inProgressTask.id,
  title: inProgressTask.summary,
  sampleHint:
    '参考示例：下颌线偏宽时，可通过顶部蓬松度增加纵向比例；额头较窄可借助刘海平衡中庭观感。'
}

export const workbenchPhotos = [
  { angle: '正面', src: '/demo/front.svg' },
  { angle: '左侧面', src: '/demo/left.svg' },
  { angle: '右侧面', src: '/demo/right.svg' }
]

export const hairstyleLibrary = [
  '法式纹理短发',
  '韩系八字刘海中长发',
  '高层次狼尾短发',
  '轻盈锁骨发',
  '日系空气感短碎发',
  '偏分后梳油头',
  '自然卷中分中长发',
  '低层次齐肩发',
  '短寸圆润修饰款',
  '利落超短贴头皮',
  '韩系括号刘海',
  '层次感湿发纹理',
  '复古港风卷短发',
  '高颅顶碎盖款',
  '清爽露耳短发'
]

const bestReasonTemplates = [
  '顶部层次能拉长脸型比例，提升整体精气神。',
  '轮廓线条干净，能柔化颧弓外扩的视觉感受。',
  '刘海结构可平衡额头和下颌的比例关系。',
  '发尾走向自然，能修饰侧脸转折不够顺滑的问题。'
]

const worstReasonTemplates = [
  '会压低头顶视觉高度，脸部看起来更短更宽。',
  '过度露额会放大上庭比例，不利于整体协调。',
  '发型重量集中在两侧，容易突出下颌宽度。',
  '结构过于平直，无法修饰面部转折和骨相线条。'
]

const createReviewRecord = (idx) => {
  const index = idx + 1
  const sourceTask = dashboardTasks[(idx * 7) % dashboardTasks.length]
  const barberNames = ['张青', '李墨', '周然', '王澄', '陈逸', '苏禾']

  const best = Array.from({ length: 3 }, (_, j) => {
    const style = hairstyleLibrary[(idx + j * 2) % hairstyleLibrary.length]
    const reason = bestReasonTemplates[(idx + j) % bestReasonTemplates.length]
    return { style, reason }
  })

  const worst = Array.from({ length: 3 }, (_, j) => {
    const style = hairstyleLibrary[(idx + j * 3 + 6) % hairstyleLibrary.length]
    const reason = worstReasonTemplates[(idx + j) % worstReasonTemplates.length]
    return { style, reason }
  })

  return {
    recordId: `R-20260421-${pad(index)}`,
    taskId: sourceTask.id,
    barber: `美发师-${barberNames[idx % barberNames.length]}`,
    photos: workbenchPhotos,
    best,
    worst
  }
}

export const reviewQueue = Array.from({ length: 180 }, (_, idx) => createReviewRecord(idx))

export const profileDemo = {
  userId: 'BARBER-2026-009',
  name: '李青禾',
  role: '资深标注师',
  phone: '138****9821',
  city: '上海',
  availableBalance: 3620.5,
  frozenBalance: 2780,
  bankCards: [
    {
      id: 'CARD-01',
      bankName: '中国工商银行',
      cardHolder: '李青禾',
      cardNo: '622202****9012'
    },
    {
      id: 'CARD-02',
      bankName: '招商银行',
      cardHolder: '李青禾',
      cardNo: '622588****4438'
    }
  ],
  withdrawHistory: [
    {
      id: 'WD-20260418-01',
      amount: 1200,
      bankName: '中国工商银行',
      cardNo: '622202****9012',
      status: '已到账',
      time: '2026-04-18 15:21'
    },
    {
      id: 'WD-20260416-01',
      amount: 800,
      bankName: '招商银行',
      cardNo: '622588****4438',
      status: '处理中',
      time: '2026-04-16 10:09'
    }
  ]
}

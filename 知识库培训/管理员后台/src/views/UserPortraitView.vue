<template>
  <section class="page-head portrait-head">
    <div>
      <p class="eyebrow">用户画像</p>
      <h3>学习过程画像与干预中心</h3>
      <p>面向 3000 人规模学习用户，统一洞察学习阶段、行为偏好、风险分层与督学动作，支撑管理员进行精细化运营。</p>
    </div>
    <div class="action-row">
      <button class="btn ghost">导出画像报告</button>
      <button class="btn primary">发起干预任务</button>
    </div>
  </section>

  <section class="stats-grid">
    <StatCard
      v-for="item in portrait.overview"
      :key="item.label"
      :label="item.label"
      :value="item.value"
      :delta="item.delta"
    />
  </section>

  <section class="portrait-grid">
    <article class="panel portrait-panel">
      <div class="panel-head">
        <h4>学习阶段漏斗</h4>
        <small class="table-count">按学习进展划分</small>
      </div>
      <div class="funnel-grid">
        <div v-for="stage in portrait.stageFunnel" :key="stage.stage" class="funnel-card">
          <div class="funnel-head">
            <strong>{{ stage.stage }}</strong>
            <span>{{ stage.users }} 人</span>
          </div>
          <div class="funnel-bar">
            <span class="funnel-fill" :style="{ width: `${funnelWidth(stage.users)}%` }"></span>
          </div>
          <div class="funnel-meta">
            <small>阶段转化 {{ stage.conversion }}</small>
            <small>{{ stage.note }}</small>
          </div>
        </div>
      </div>
    </article>

    <article class="panel portrait-panel">
      <div class="panel-head">
        <h4>用户分层画像</h4>
        <small class="table-count">按学习风格聚类</small>
      </div>
      <div class="segment-grid">
        <article v-for="segment in portrait.segmentDistribution" :key="segment.name" class="segment-card">
          <p>{{ segment.name }}</p>
          <h5>{{ segment.users }} 人</h5>
          <small>{{ segment.ratio }} · {{ segment.trait }}</small>
          <span>{{ segment.focus }}</span>
        </article>
      </div>
    </article>

    <article class="panel portrait-panel">
      <div class="panel-head">
        <h4>学习行为指标</h4>
        <small class="table-count">近 7 天趋势</small>
      </div>
      <div class="behavior-list">
        <div v-for="metric in portrait.behaviorMetrics" :key="metric.label" class="behavior-item">
          <div class="behavior-top">
            <strong>{{ metric.label }}</strong>
            <span>{{ metric.value }}%</span>
          </div>
          <div class="behavior-bar"><span :style="{ width: `${metric.value}%` }"></span></div>
          <small>对标 {{ metric.benchmark }}% · 趋势 {{ metric.trend }}</small>
        </div>
      </div>
    </article>

    <article class="panel portrait-panel">
      <div class="panel-head">
        <h4>风险分层与动作</h4>
        <small class="table-count">督学闭环清单</small>
      </div>
      <ul class="risk-list">
        <li v-for="risk in portrait.riskBuckets" :key="risk.level" class="risk-item">
          <div>
            <span class="level-pill" :data-level="risk.level">{{ risk.level }}风险</span>
            <strong>{{ risk.users }} 人</strong>
            <small>{{ risk.reason }}</small>
          </div>
          <p>{{ risk.action }}</p>
        </li>
      </ul>
    </article>

    <article class="panel portrait-panel wide">
      <div class="panel-head">
        <h4>学习旅程关键节点</h4>
        <button class="btn ghost">更新旅程模板</button>
      </div>
      <div class="journey-grid">
        <div v-for="moment in portrait.journeyMoments" :key="moment.time" class="journey-card">
          <p>{{ moment.time }}</p>
          <h5>{{ moment.event }}</h5>
          <small>完成占比 {{ moment.completion }}</small>
        </div>
      </div>
    </article>

    <article class="panel portrait-panel wide">
      <div class="panel-head">
        <h4>学习用户画像明细</h4>
        <small class="table-count">共 {{ filteredRecords.length }} 条</small>
      </div>

      <div class="portrait-toolbar">
        <input v-model.trim="keyword" type="search" placeholder="搜索用户ID、姓名、部门、企业名称、帮扶标签" />
        <select v-model="stageFilter">
          <option value="all">全部学习阶段</option>
          <option v-for="stage in stageOptions" :key="stage" :value="stage">{{ stage }}</option>
        </select>
        <select v-model="personaFilter">
          <option value="all">全部画像类型</option>
          <option v-for="persona in personaOptions" :key="persona" :value="persona">{{ persona }}</option>
        </select>
        <select v-model="affiliationTypeFilter">
          <option value="all">全部归属类型</option>
          <option value="企业">企业</option>
          <option value="帮扶">帮扶</option>
        </select>
        <select v-model="riskFilter">
          <option value="all">全部风险等级</option>
          <option value="高">高风险</option>
          <option value="中">中风险</option>
          <option value="低">低风险</option>
          <option value="稳定">稳定</option>
        </select>
        <select v-model.number="pageSize">
          <option :value="20">20 条/页</option>
          <option :value="50">50 条/页</option>
          <option :value="100">100 条/页</option>
        </select>
      </div>

      <div class="table-scroll portrait-table">
        <table>
          <thead>
            <tr>
              <th>用户ID</th>
              <th>姓名</th>
              <th>画像类型</th>
              <th>学习阶段</th>
              <th>部门</th>
              <th>归属类型</th>
              <th>归属单位/帮扶标签</th>
              <th>学习时长</th>
              <th>完课率</th>
              <th>平均得分</th>
              <th>本周问答</th>
              <th>风险等级</th>
              <th>最近活跃</th>
              <th>推荐动作</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in pagedRecords" :key="item.id">
              <td class="doc-name">{{ item.id }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.persona }}</td>
              <td>{{ item.stage }}</td>
              <td>{{ item.department }}</td>
              <td>{{ item.affiliationType }}</td>
              <td>{{ item.affiliation }}</td>
              <td>{{ item.learningHours }}h</td>
              <td>{{ item.completionRate }}%</td>
              <td>{{ item.avgScore }}</td>
              <td>{{ item.weeklyQaCount }}</td>
              <td><span class="level-pill" :data-level="item.riskLevel">{{ item.riskLevel }}</span></td>
              <td>{{ item.lastActive }}</td>
              <td>{{ item.recommendAction }}</td>
              <td class="portrait-actions">
                <button class="btn ghost mini" @click="openUserPortrait(item)">查看画像</button>
                <button class="btn ghost mini" @click="openUserPortrait(item, true)">用户视角</button>
              </td>
            </tr>
            <tr v-if="!pagedRecords.length">
              <td colspan="15" class="empty-row">暂无符合筛选条件的用户</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="pager-row">
        <small>第 {{ page }} / {{ totalPages }} 页</small>
        <div class="panel-tools">
          <button class="btn ghost mini" :disabled="page <= 1" @click="page--">上一页</button>
          <button class="btn ghost mini" :disabled="page >= totalPages" @click="page++">下一页</button>
        </div>
      </div>
    </article>
  </section>

  <div v-if="selectedUser" class="dialog-mask" @click.self="closeUserPortrait">
    <article class="dialog-card portrait-dialog">
      <div class="portrait-dialog-head">
        <div>
          <p class="eyebrow">{{ previewAsLearner ? '用户视角预览' : '管理员画像详情' }}</p>
          <h4>{{ selectedUser.name }} · {{ selectedUser.id }}</h4>
          <p class="dialog-desc">
            {{ previewAsLearner ? '模拟用户在学习端查看“我的画像”页面内容。' : '查看用户学习过程画像、风险评估与干预动作。' }}
          </p>
        </div>
        <button class="icon-btn" @click="closeUserPortrait">关闭</button>
      </div>

      <div class="portrait-dialog-grid">
        <section class="portrait-dialog-panel">
          <h5>学习档案</h5>
          <ul class="portrait-kv">
            <li><span>画像类型</span><strong>{{ selectedUser.persona }}</strong></li>
            <li><span>学习阶段</span><strong>{{ selectedUser.stage }}</strong></li>
            <li><span>部门</span><strong>{{ selectedUser.department }}</strong></li>
            <li><span>归属类型</span><strong>{{ selectedUser.affiliationType }}</strong></li>
            <li><span>归属单位/帮扶标签</span><strong>{{ selectedUser.affiliation }}</strong></li>
            <li><span>督学老师</span><strong>{{ selectedUser.mentor }}</strong></li>
            <li><span>偏好内容</span><strong>{{ selectedUser.preferredContent }}</strong></li>
            <li><span>最近活跃</span><strong>{{ selectedUser.lastActive }}</strong></li>
          </ul>
        </section>

        <section class="portrait-dialog-panel">
          <h5>能力雷达（学习维度）</h5>
          <div class="ability-list">
            <div v-for="ability in userAbilityScores" :key="ability.label" class="ability-item">
              <div>
                <strong>{{ ability.label }}</strong>
                <small>{{ ability.value }} 分</small>
              </div>
              <div class="ability-bar"><span :style="{ width: `${ability.value}%` }"></span></div>
            </div>
          </div>
        </section>

        <section class="portrait-dialog-panel wide">
          <h5>学习轨迹</h5>
          <div class="journey-line">
            <article v-for="point in userJourney" :key="point.time + point.event" class="journey-line-item">
              <p>{{ point.time }}</p>
              <strong>{{ point.event }}</strong>
              <small>{{ point.detail }}</small>
            </article>
          </div>
        </section>

        <section class="portrait-dialog-panel wide">
          <h5>个性化动作建议</h5>
          <ul class="workflow-list">
            <li v-for="item in userActionPlan" :key="item">{{ item }}</li>
          </ul>
        </section>
      </div>

      <div class="dialog-actions">
        <button class="btn ghost" @click="previewAsLearner = !previewAsLearner">
          {{ previewAsLearner ? '切回管理员视角' : '切换用户视角' }}
        </button>
        <button class="btn primary">发送画像给用户</button>
      </div>
    </article>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useAdminStore } from '../stores/adminStore'
import StatCard from '../components/StatCard.vue'

const store = useAdminStore()
const portrait = computed(() => store.userPortrait)
const records = computed(() => portrait.value.records || [])

const keyword = ref('')
const stageFilter = ref('all')
const personaFilter = ref('all')
const affiliationTypeFilter = ref('all')
const riskFilter = ref('all')
const page = ref(1)
const pageSize = ref(20)
const selectedUser = ref(null)
const previewAsLearner = ref(false)

const stageOptions = computed(() => [...new Set(records.value.map((item) => item.stage))])
const personaOptions = computed(() => [...new Set(records.value.map((item) => item.persona))])

const filteredRecords = computed(() => {
  const key = keyword.value.toLowerCase()
  return records.value.filter((item) => {
    const hitKeyword =
      !key ||
      item.id.toLowerCase().includes(key) ||
      item.name.toLowerCase().includes(key) ||
      item.department.toLowerCase().includes(key) ||
      item.affiliation.toLowerCase().includes(key) ||
      item.affiliationType.toLowerCase().includes(key)

    const hitStage = stageFilter.value === 'all' || item.stage === stageFilter.value
    const hitPersona = personaFilter.value === 'all' || item.persona === personaFilter.value
    const hitAffiliationType = affiliationTypeFilter.value === 'all' || item.affiliationType === affiliationTypeFilter.value
    const hitRisk = riskFilter.value === 'all' || item.riskLevel === riskFilter.value
    return hitKeyword && hitStage && hitPersona && hitAffiliationType && hitRisk
  })
})

const maxFunnelUsers = computed(() => {
  const users = portrait.value.stageFunnel?.map((item) => item.users) || []
  return users.length ? Math.max(...users) : 1
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredRecords.value.length / pageSize.value)))

const pagedRecords = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredRecords.value.slice(start, start + pageSize.value)
})

const userAbilityScores = computed(() => {
  if (!selectedUser.value) return []
  const user = selectedUser.value

  const absorb = clampScore(Math.round(user.completionRate * 0.8 + user.avgScore * 0.2))
  const practice = clampScore(Math.round(user.avgScore * 0.7 + user.weeklyQaCount * 1.6))
  const interaction = clampScore(Math.round(user.weeklyQaCount * 6 + user.acceptedRate * 0.5))
  const persistence = clampScore(Math.round(100 - user.activeGapDays * 4 + user.learningHours * 1.2))
  const quality = clampScore(Math.round(user.acceptedRate * 0.85 + user.avgScore * 0.25))

  return [
    { label: '知识吸收', value: absorb },
    { label: '实战应用', value: practice },
    { label: '互动表达', value: interaction },
    { label: '学习韧性', value: persistence },
    { label: '答题质量', value: quality }
  ]
})

const userJourney = computed(() => {
  if (!selectedUser.value) return []
  const user = selectedUser.value
  return [
    { time: '第 1 周', event: '完成基础开营任务', detail: `完课率 ${Math.max(12, user.completionRate - 22)}%` },
    { time: '第 2 周', event: '进入问答联动学习', detail: `周问答 ${Math.max(2, user.weeklyQaCount - 2)} 次` },
    { time: '第 3 周', event: `达成${user.stage}阶段里程碑`, detail: `平均得分 ${user.avgScore}` },
    { time: '本周', event: '执行个性化干预计划', detail: user.recommendAction }
  ]
})

const userActionPlan = computed(() => {
  if (!selectedUser.value) return []
  const user = selectedUser.value

  const base = [
    `归属：${user.affiliationType} · ${user.affiliation}`,
    `风险等级：${user.riskLevel}，建议动作：${user.recommendAction}`,
    `按${user.persona}类型推荐内容：${user.preferredContent} + 互动问答组合`,
    `督学${user.mentor}在 48 小时内完成一次学习复盘反馈`
  ]

  if (user.riskLevel === '高') {
    base.push('加入重点跟进名单，连续 7 天追踪学习活跃度')
  } else if (user.riskLevel === '中') {
    base.push('安排一次 1v1 答疑，优先补齐弱项章节')
  } else if (user.riskLevel === '低') {
    base.push('发放轻量提醒任务，保持学习节奏')
  } else {
    base.push('进入复训巩固计划，推动经验分享')
  }

  return base
})

watch([filteredRecords, pageSize], () => {
  if (page.value > totalPages.value) page.value = totalPages.value
})

function funnelWidth(users) {
  return Math.max(8, Math.round((users / maxFunnelUsers.value) * 100))
}

function openUserPortrait(user, asLearner = false) {
  selectedUser.value = user
  previewAsLearner.value = asLearner
}

function closeUserPortrait() {
  selectedUser.value = null
  previewAsLearner.value = false
}

function clampScore(value) {
  return Math.max(20, Math.min(value, 99))
}
</script>

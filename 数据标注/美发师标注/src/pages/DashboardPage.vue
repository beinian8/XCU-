<template>
  <section class="page-stack">
    <article class="card-card">
      <div class="card-head">
        <div>
          <h3>资金看板</h3>
          <p class="text-muted">根据任务状态统计已赚取与冻结金额</p>
        </div>
      </div>

      <div class="money-grid">
        <div class="money-card earned">
          <p>已赚取金额</p>
          <h4>¥{{ earnedAmount }}</h4>
          <span>已通过任务累计</span>
        </div>
        <div class="money-card frozen">
          <p>冻结金额</p>
          <h4>¥{{ frozenAmount }}</h4>
          <span>已完成/待审核任务累计</span>
        </div>
      </div>
    </article>

    <article class="card-card">
      <div class="card-head">
        <div>
          <h3>任务概览</h3>
          <p class="text-muted">实时查看待领取、进行中、已完成、待审核、已通过任务规模</p>
        </div>
      </div>

      <div class="kpi-grid">
        <div v-for="item in statCards" :key="item.status" class="kpi-item">
          <p class="kpi-label">{{ item.label }}</p>
          <p class="kpi-value">{{ item.count }}</p>
          <p class="kpi-foot">占比 {{ item.percent }}%</p>
        </div>
      </div>
    </article>

    <article class="card-card">
      <div class="card-head">
        <div>
          <h3>任务列表</h3>
          <p class="text-muted">按状态筛选当前任务并追踪标注进度</p>
        </div>
        <div class="filter-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.value"
            class="tab-btn"
            :class="{ active: activeTab === tab.value }"
            @click="activeTab = tab.value"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>任务ID</th>
              <th>任务简介</th>
              <th>状态</th>
              <th>进度</th>
              <th>任务金额</th>
              <th>截止时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="task in filteredTasks" :key="task.id">
              <td>{{ task.id }}</td>
              <td>{{ task.summary }}</td>
              <td>
                <span class="status-tag" :class="statusClass(task.status)">
                  {{ statusLabelMap[task.status] }}
                </span>
              </td>
              <td>
                <div class="progress-cell">
                  <div class="progress-track">
                    <div class="progress-fill" :style="{ width: `${progress(task)}%` }"></div>
                  </div>
                  <span>{{ task.done }}/{{ task.total }}</span>
                </div>
              </td>
              <td class="price-col">¥{{ formatMoney(task.unitPrice) }}</td>
              <td>{{ task.deadline }}</td>
              <td>
                <button class="btn btn-plain">查看</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </article>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { dashboardTasks, statusLabelMap } from '../mock/data'

const activeTab = ref('all')

const tabs = [
  { label: '全部任务', value: 'all' },
  { label: '待领取', value: 'pendingClaim' },
  { label: '进行中', value: 'inProgress' },
  { label: '待审核', value: 'pendingReview' }
]

const statCards = computed(() => {
  const total = dashboardTasks.length || 1
  return Object.entries(statusLabelMap).map(([status, label]) => {
    const count = dashboardTasks.filter((task) => task.status === status).length
    return {
      status,
      label,
      count,
      percent: ((count / total) * 100).toFixed(1)
    }
  })
})

const earnedAmount = computed(() => {
  const sum = dashboardTasks
    .filter((task) => task.status === 'approved')
    .reduce((acc, task) => acc + task.unitPrice, 0)
  return formatMoney(sum)
})

const frozenAmount = computed(() => {
  const sum = dashboardTasks
    .filter((task) => ['completed', 'pendingReview'].includes(task.status))
    .reduce((acc, task) => acc + task.unitPrice, 0)
  return formatMoney(sum)
})

const filteredTasks = computed(() => {
  if (activeTab.value === 'all') return dashboardTasks
  return dashboardTasks.filter((task) => task.status === activeTab.value)
})

const progress = (task) => {
  if (!task.total) return 0
  return Math.round((task.done / task.total) * 100)
}

const statusClass = (status) => `status-${status}`

const formatMoney = (value) =>
  Number(value).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
</script>

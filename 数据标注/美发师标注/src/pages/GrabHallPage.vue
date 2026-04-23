<template>
  <section class="page-stack">
    <article class="card-card">
      <div class="card-head">
        <div>
          <h3>抢单大厅</h3>
          <p class="text-muted">卡片式展示全部工单与单价，可按性别/长度/类型筛选</p>
        </div>
        <button class="btn btn-primary" @click="refreshOrders">刷新任务列表</button>
      </div>

      <div class="toolbar-grid">
        <label>
          性别
          <select v-model="filters.gender">
            <option value="全部">全部</option>
            <option value="男">男</option>
            <option value="女">女</option>
          </select>
        </label>

        <label>
          发型长度
          <select v-model="filters.hairLength">
            <option value="全部">全部</option>
            <option value="短款">短款</option>
            <option value="中长款">中长款</option>
            <option value="长款">长款</option>
          </select>
        </label>

        <label>
          工单类型
          <select v-model="filters.orderType">
            <option value="全部">全部</option>
            <option value="标注">标注</option>
            <option value="一审">一审</option>
            <option value="二审">二审</option>
          </select>
        </label>
      </div>
    </article>

    <article class="card-card">
      <div class="summary-grid compact-3">
        <div class="summary-item">
          <p class="text-muted">可抢单数</p>
          <p class="summary-value">{{ filteredOrders.length }}</p>
        </div>
        <div class="summary-item">
          <p class="text-muted">标注单 / 审核单</p>
          <p class="summary-value">{{ markCount }} / {{ reviewCount }}</p>
        </div>
        <div class="summary-item">
          <p class="text-muted">最近刷新</p>
          <p class="summary-value refresh-time">{{ lastRefreshAt }}</p>
        </div>
      </div>
    </article>

    <article class="card-card">
      <div class="card-head card-head-compact">
        <h3>订单卡片</h3>
      </div>

      <div class="grab-card-grid">
        <article v-for="order in filteredOrders" :key="order.id" class="grab-card">
          <div class="grab-card-top">
            <span class="status-tag" :class="order.orderType === '标注' ? 'status-inProgress' : 'status-pendingReview'">
              {{ order.orderType }}
            </span>
            <span class="text-muted">{{ order.id }}</span>
          </div>

          <h4>{{ order.title }}</h4>

          <div class="grab-meta">
            <p><span>截止：</span>{{ order.deadline }}</p>
            <p><span>份数：</span>{{ order.amount }} 份</p>
            <p><span>单价：</span><strong class="price-col">¥{{ order.price }}</strong></p>
          </div>

          <button class="btn btn-primary">立即抢单</button>
        </article>
      </div>
    </article>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { hallOrders } from '../mock/data'

const filters = reactive({
  gender: '全部',
  hairLength: '全部',
  orderType: '全部'
})

const displayOrders = ref([...hallOrders])
const lastRefreshAt = ref(formatRefreshTime(new Date()))

const filteredOrders = computed(() => {
  return displayOrders.value.filter((order) => {
    const byGender = filters.gender === '全部' || order.gender === filters.gender
    const byLength = filters.hairLength === '全部' || order.hairLength === filters.hairLength
    const byType = filters.orderType === '全部' || order.orderType === filters.orderType
    return byGender && byLength && byType
  })
})

const markCount = computed(() => filteredOrders.value.filter((item) => item.orderType === '标注').length)
const reviewCount = computed(() => filteredOrders.value.length - markCount.value)

function refreshOrders() {
  const cloned = [...displayOrders.value]
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = cloned[i]
    cloned[i] = cloned[j]
    cloned[j] = temp
  }
  displayOrders.value = cloned
  lastRefreshAt.value = formatRefreshTime(new Date())
}

function formatRefreshTime(date) {
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}
</script>

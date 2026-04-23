<template>
  <section v-if="module" class="module-page">
    <section class="page-head">
      <div>
        <p class="eyebrow">{{ module.category }}</p>
        <h3>{{ module.title }}</h3>
        <p>{{ module.description }}</p>
      </div>
      <div class="action-row">
        <button v-for="action in module.actions" :key="action" class="btn ghost" @click="runAction(action)">
          {{ action }}
        </button>
      </div>
    </section>

    <section class="stats-grid">
      <StatCard
        v-for="item in module.kpis"
        :key="item.label"
        :label="item.label"
        :value="item.value"
        :delta="item.delta"
      />
    </section>

    <section class="module-work-grid">
      <article class="panel module-panel wide">
        <div class="panel-head">
          <h4>运行记录</h4>
          <div class="panel-tools">
            <input v-model.trim="recordKeyword" type="search" placeholder="搜索记录名称或负责人" />
            <select v-model="statusFilter">
              <option value="all">全部状态</option>
              <option value="running">运行中</option>
              <option value="paused">已暂停</option>
              <option value="draft">草稿</option>
            </select>
            <button class="btn ghost">批量操作</button>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>名称</th>
              <th>状态</th>
              <th>负责人</th>
              <th>优先级</th>
              <th>更新时间</th>
              <th>备注</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in filteredRecords" :key="record.name">
              <td class="doc-name">{{ record.name }}</td>
              <td><span class="status" :data-status="record.status">{{ statusLabel(record.status) }}</span></td>
              <td>{{ record.owner }}</td>
              <td>{{ record.priority }}</td>
              <td>{{ record.updated }}</td>
              <td>{{ record.note }}</td>
              <td>
                <button class="btn ghost mini" @click="store.toggleRecordStatus(module.id, record.name)">切换状态</button>
              </td>
            </tr>
            <tr v-if="!filteredRecords.length">
              <td colspan="7" class="empty-row">暂无符合条件的数据</td>
            </tr>
          </tbody>
        </table>
      </article>

      <article class="panel module-panel">
        <div class="panel-head">
          <h4>策略配置</h4>
          <div class="panel-tools">
            <button class="btn ghost" @click="resetSettings">重置</button>
            <button class="btn primary" @click="saveSettings">保存配置</button>
          </div>
        </div>
        <div class="settings-grid">
          <article v-for="item in settingDraft" :key="item.key" class="setting-item">
            <div class="setting-head">
              <h5>{{ item.key }}</h5>
              <span class="badge">{{ item.type }}</span>
            </div>
            <input v-model="item.value" :placeholder="item.key" />
            <small>{{ item.description }}</small>
          </article>
        </div>
      </article>

      <article class="panel module-panel">
        <div class="panel-head">
          <h4>运营看板</h4>
          <button class="btn ghost">导出报表</button>
        </div>
        <div class="mini-kpi-grid">
          <div class="mini-kpi">
            <p>运行中</p>
            <h5>{{ runningCount }}</h5>
          </div>
          <div class="mini-kpi">
            <p>已暂停</p>
            <h5>{{ pausedCount }}</h5>
          </div>
          <div class="mini-kpi">
            <p>草稿</p>
            <h5>{{ draftCount }}</h5>
          </div>
          <div class="mini-kpi">
            <p>最近 24h 事件</p>
            <h5>{{ module.events.length }}</h5>
          </div>
        </div>
        <ul class="list-block">
          <li class="list-item">
            <div>
              <strong>自动化任务状态</strong>
              <small>任务执行健康度 {{ healthScore }}%</small>
            </div>
            <span class="badge">稳定</span>
          </li>
          <li class="list-item">
            <div>
              <strong>审批队列</strong>
              <small>当前待审批 {{ approvalQueue }} 项</small>
            </div>
            <span class="badge">处理中</span>
          </li>
        </ul>
      </article>

      <article class="panel module-panel">
        <div class="panel-head">
          <h4>事件时间线</h4>
          <button class="btn ghost">导出事件</button>
        </div>
        <ul class="list-block">
          <li v-for="item in module.events" :key="item.time + item.message" class="list-item">
            <div>
              <span class="severity" :data-level="item.severity">{{ severityLabel(item.severity) }}</span>
              <strong>{{ item.message }}</strong>
            </div>
            <small>{{ item.time }}</small>
          </li>
        </ul>
      </article>

      <article class="panel module-panel wide">
        <div class="panel-head">
          <h4>接口联调预览</h4>
          <button class="btn ghost">复制 JSON</button>
        </div>
        <pre class="json-panel">{{ integrationPreview }}</pre>
      </article>
    </section>
  </section>

  <section v-else class="panel">
    <h4>模块不存在</h4>
    <RouterLink to="/dashboard" class="btn ghost">返回总控看板</RouterLink>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useAdminStore } from '../stores/adminStore'
import StatCard from '../components/StatCard.vue'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const store = useAdminStore()
const recordKeyword = ref('')
const statusFilter = ref('all')
const settingDraft = ref([])

const module = computed(() => store.moduleMap[props.id])

watch(
  () => module.value,
  (current) => {
    if (!current) {
      settingDraft.value = []
      return
    }
    settingDraft.value = current.settings.map((item) => ({ ...item }))
  },
  { immediate: true }
)

const filteredRecords = computed(() => {
  if (!module.value) return []
  const key = recordKeyword.value.toLowerCase()
  return module.value.records.filter((record) => {
    const hitStatus = statusFilter.value === 'all' || record.status === statusFilter.value
    const hitKeyword =
      !key ||
      record.name.toLowerCase().includes(key) ||
      record.owner.toLowerCase().includes(key) ||
      record.note.toLowerCase().includes(key)
    return hitStatus && hitKeyword
  })
})

const runningCount = computed(() => module.value?.records.filter((item) => item.status === 'running').length || 0)
const pausedCount = computed(() => module.value?.records.filter((item) => item.status === 'paused').length || 0)
const draftCount = computed(() => module.value?.records.filter((item) => item.status === 'draft').length || 0)
const approvalQueue = computed(() => Math.max(1, pausedCount.value + draftCount.value))
const healthScore = computed(() => {
  const total = module.value?.records.length || 1
  return Math.round((runningCount.value / total) * 100)
})

const integrationPreview = computed(() => {
  if (!module.value) return '{}'
  return JSON.stringify(
    {
      moduleId: module.value.id,
      moduleTitle: module.value.title,
      selectedRange: store.selectedRange,
      actions: module.value.actions,
      settings: settingDraft.value,
      records: filteredRecords.value
    },
    null,
    2
  )
})

function runAction(action) {
  if (!module.value) return
  store.runModuleAction(module.value.id, action)
}

function saveSettings() {
  if (!module.value) return
  module.value.settings = settingDraft.value.map((item) => ({ ...item }))
  store.runModuleAction(module.value.id, '保存模块配置')
}

function resetSettings() {
  if (!module.value) return
  settingDraft.value = module.value.settings.map((item) => ({ ...item }))
}

function severityLabel(level) {
  return (
    {
      critical: '紧急',
      high: '高',
      warning: '中',
      medium: '中',
      info: '低',
      low: '低'
    }[level] || level
  )
}

function statusLabel(status) {
  return (
    {
      running: '运行中',
      paused: '已暂停',
      draft: '草稿'
    }[status] || status
  )
}
</script>

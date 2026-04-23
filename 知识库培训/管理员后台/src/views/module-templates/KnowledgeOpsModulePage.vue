<template>
  <section v-if="module" class="module-page knowledge-page">
    <section class="page-head knowledge-head">
      <div>
        <p class="eyebrow">{{ meta.heroTag }}</p>
        <h3>{{ module.title }}</h3>
        <p>{{ module.description }}</p>
      </div>
      <div class="action-row">
        <button class="btn ghost">{{ meta.secondaryAction }}</button>
        <button class="btn primary">{{ meta.primaryAction }}</button>
      </div>
    </section>

    <section class="insight-strip">
      <article class="insight-card">
        <p>运行任务</p>
        <h5>{{ runningRecords.length }}</h5>
        <small>持续处理中</small>
      </article>
      <article class="insight-card">
        <p>阻塞任务</p>
        <h5>{{ pausedRecords.length }}</h5>
        <small>待人工介入</small>
      </article>
      <article class="insight-card">
        <p>待上线任务</p>
        <h5>{{ draftRecords.length }}</h5>
        <small>草稿阶段任务</small>
      </article>
    </section>

    <section class="stats-grid">
      <StatCard v-for="item in module.kpis" :key="item.label" :label="item.label" :value="item.value" :delta="item.delta" />
    </section>

    <RecordAdminTable
      :module-id="module.id"
      :records="module.records"
      :title="meta.listTitle"
      :search-placeholder="meta.searchPlaceholder"
      :show-status-filter="true"
    />

    <section class="module-work-grid">
      <article class="panel module-panel">
        <div class="panel-head"><h4>{{ meta.boardTitle }}</h4></div>
        <div class="kanban-lanes">
          <div class="lane">
            <h5>运行中</h5>
            <div v-for="item in runningRecords" :key="item.name" class="lane-card">{{ item.name }}</div>
          </div>
          <div class="lane">
            <h5>已暂停</h5>
            <div v-for="item in pausedRecords" :key="item.name" class="lane-card">{{ item.name }}</div>
          </div>
          <div class="lane">
            <h5>草稿</h5>
            <div v-for="item in draftRecords" :key="item.name" class="lane-card">{{ item.name }}</div>
          </div>
        </div>
      </article>

      <article class="panel module-panel">
        <div class="panel-head"><h4>{{ meta.configTitle }}</h4><button class="btn primary">{{ meta.configAction }}</button></div>
        <ul class="list-block">
          <li v-for="item in module.settings" :key="item.key" class="list-item">
            <div>
              <strong>{{ item.key }}</strong>
              <small>{{ item.description }}</small>
            </div>
            <span class="badge">{{ item.value }}</span>
          </li>
        </ul>
      </article>

      <article class="panel module-panel wide">
        <div class="panel-head"><h4>{{ meta.logTitle }}</h4><button class="btn ghost">{{ meta.logAction }}</button></div>
        <ul class="list-block">
          <li v-for="event in module.events" :key="event.time + event.message" class="list-item">
            <div>
              <span class="severity" :data-level="event.severity">{{ severityLabel(event.severity) }}</span>
              <strong>{{ event.message }}</strong>
            </div>
            <small>{{ event.time }}</small>
          </li>
        </ul>
      </article>
    </section>
  </section>
  <section v-else class="panel"><h4>模块不存在</h4></section>
</template>

<script setup>
import { computed } from 'vue'
import { useAdminStore } from '../../stores/adminStore'
import StatCard from '../../components/StatCard.vue'
import RecordAdminTable from '../../components/RecordAdminTable.vue'
import { moduleMeta } from '../../mock/moduleMeta'

const props = defineProps({ id: { type: String, required: true } })
const store = useAdminStore()
const module = computed(() => store.moduleMap[props.id])
const meta = computed(() => moduleMeta[props.id] || {
  heroTag: '知识运营',
  primaryAction: '新建任务',
  secondaryAction: '导出清单',
  listTitle: '任务列表',
  searchPlaceholder: '搜索任务',
  boardTitle: '任务泳道',
  configTitle: '任务配置',
  configAction: '保存配置',
  logTitle: '任务日志',
  logAction: '导出日志'
})

const runningRecords = computed(() => module.value?.records.filter((item) => item.status === 'running') || [])
const pausedRecords = computed(() => module.value?.records.filter((item) => item.status === 'paused') || [])
const draftRecords = computed(() => module.value?.records.filter((item) => item.status === 'draft') || [])

function severityLabel(level) {
  return { critical: '紧急', high: '高', warning: '中', medium: '中', info: '低', low: '低' }[level] || level
}

</script>

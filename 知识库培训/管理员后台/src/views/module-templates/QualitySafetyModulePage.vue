<template>
  <section v-if="module" class="module-page quality-page">
    <section class="page-head quality-head">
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
        <p>高优先工单</p>
        <h5>{{ highPriorityCount }}</h5>
        <small>需优先处理</small>
      </article>
      <article class="insight-card">
        <p>处理中工单</p>
        <h5>{{ runningCount }}</h5>
        <small>运行中状态工单</small>
      </article>
      <article class="insight-card">
        <p>风险事件数</p>
        <h5>{{ module.events.length }}</h5>
        <small>近一周期事件</small>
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
      :show-priority-filter="true"
    />

    <section class="module-work-grid">
      <article class="panel module-panel">
        <div class="panel-head"><h4>{{ meta.configTitle }}</h4><button class="btn primary">{{ meta.configAction }}</button></div>
        <div class="quality-bars">
          <div v-for="(item, idx) in module.kpis" :key="item.label" class="quality-row">
            <small>{{ item.label }}</small>
            <div class="bar-bg"><span class="bar-fill" :style="{ width: `${72 + idx * 7}%` }"></span></div>
          </div>
        </div>
      </article>

      <article class="panel module-panel">
        <div class="panel-head"><h4>{{ meta.guideTitle }}</h4></div>
        <ul class="workflow-list">
          <li v-for="(step, index) in meta.guideSteps" :key="step"><strong>步骤 {{ index + 1 }}：</strong>{{ step }}</li>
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
  heroTag: '质量运营',
  primaryAction: '新建工单',
  secondaryAction: '导出样本',
  listTitle: '工单列表',
  searchPlaceholder: '搜索工单',
  configTitle: '质量策略',
  configAction: '保存策略',
  logTitle: '质量日志',
  logAction: '导出日志',
  guideTitle: '管理指引',
  guideSteps: ['识别问题', '分派工单', '执行处置', '回归复验']
})

const highPriorityCount = computed(() => module.value?.records.filter((item) => item.priority === '高').length || 0)
const runningCount = computed(() => module.value?.records.filter((item) => item.status === 'running').length || 0)

function severityLabel(level) {
  return { critical: '紧急', high: '高', warning: '中', medium: '中', info: '低', low: '低' }[level] || level
}
</script>

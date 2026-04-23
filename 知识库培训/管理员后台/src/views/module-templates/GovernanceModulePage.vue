<template>
  <section v-if="module" class="module-page governance-page">
    <section class="page-head governance-head">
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
        <p>治理对象总数</p>
        <h5>{{ module.records.length }}</h5>
        <small>当前模块纳管对象</small>
      </article>
      <article class="insight-card">
        <p>待复核数量</p>
        <h5>{{ pendingCount }}</h5>
        <small>暂停 + 草稿对象</small>
      </article>
      <article class="insight-card">
        <p>流程覆盖</p>
        <h5>{{ meta.guideSteps.length }} 步</h5>
        <small>{{ meta.guideTitle }}</small>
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
        <div class="panel-head"><h4>{{ meta.configTitle }}</h4><button class="btn primary">{{ meta.configAction }}</button></div>
        <div class="settings-grid">
          <article v-for="item in module.settings" :key="item.key" class="setting-item">
            <div class="setting-head"><h5>{{ item.key }}</h5><span class="badge">{{ item.type }}</span></div>
            <input :value="item.value" readonly />
            <small>{{ item.description }}</small>
          </article>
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
  heroTag: '治理中心',
  primaryAction: '新增治理对象',
  secondaryAction: '导出清单',
  listTitle: '治理对象列表',
  searchPlaceholder: '搜索治理对象',
  configTitle: '治理配置',
  configAction: '保存配置',
  logTitle: '治理日志',
  logAction: '导出日志',
  guideTitle: '治理指引',
  guideSteps: ['提交申请', '审批复核', '策略发布', '日志归档']
})

const pendingCount = computed(() => module.value?.records.filter((item) => item.status !== 'running').length || 0)

function severityLabel(level) {
  return { critical: '紧急', high: '高', warning: '中', medium: '中', info: '低', low: '低' }[level] || level
}

</script>

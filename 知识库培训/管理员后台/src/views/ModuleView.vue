<template>
  <section v-if="module" class="module-page">
    <section class="page-head">
      <div>
        <p class="eyebrow">{{ module.category }}</p>
        <h3>{{ module.title }}</h3>
        <p>{{ module.description }}</p>
      </div>
      <div class="action-row">
        <button
          v-for="action in module.actions"
          :key="action"
          class="btn ghost"
          @click="runAction(action)"
        >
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

    <section class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="tab-btn"
        :class="{ active: activeTab === tab }"
        @click="activeTab = tab"
      >
        {{ tab }}
      </button>
    </section>

    <section v-if="activeTab === '记录'" class="panel">
      <div class="panel-head">
        <h4>运行记录</h4>
        <button class="btn ghost">批量更新</button>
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
          <tr v-for="record in module.records" :key="record.name">
            <td>{{ record.name }}</td>
            <td><span class="status" :data-status="record.status">{{ statusLabel(record.status) }}</span></td>
            <td>{{ record.owner }}</td>
            <td>{{ record.priority }}</td>
            <td>{{ record.updated }}</td>
            <td>{{ record.note }}</td>
            <td>
              <button class="btn ghost mini" @click="store.toggleRecordStatus(module.id, record.name)">
                切换
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section v-else-if="activeTab === '配置'" class="panel">
      <div class="panel-head">
        <h4>模块配置</h4>
        <button class="btn primary">保存配置</button>
      </div>
      <div class="settings-grid">
        <article v-for="item in module.settings" :key="item.key" class="setting-item">
          <div class="setting-head">
            <h5>{{ item.key }}</h5>
            <span class="badge">{{ item.type }}</span>
          </div>
          <input :value="item.value" readonly />
          <small>{{ item.description }}</small>
        </article>
      </div>
    </section>

    <section v-else class="panel">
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
    </section>
  </section>

  <section v-else class="panel">
    <h4>模块不存在</h4>
    <RouterLink to="/dashboard" class="btn ghost">返回总控看板</RouterLink>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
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
const activeTab = ref('记录')
const tabs = ['记录', '配置', '事件']

const module = computed(() => store.moduleMap[props.id])

function runAction(action) {
  if (!module.value) return
  store.runModuleAction(module.value.id, action)
  activeTab.value = '事件'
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

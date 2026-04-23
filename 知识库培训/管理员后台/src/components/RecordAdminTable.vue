<template>
  <section class="panel record-panel">
    <div class="panel-head record-toolbar">
      <h4>{{ title }}</h4>
      <div class="panel-tools">
        <input v-model.trim="keyword" type="search" :placeholder="searchPlaceholder" />
        <select v-if="showStatusFilter" v-model="statusFilter">
          <option value="all">全部状态</option>
          <option value="running">运行中</option>
          <option value="paused">已暂停</option>
          <option value="draft">草稿</option>
        </select>
        <select v-if="showPriorityFilter" v-model="priorityFilter">
          <option value="all">全部优先级</option>
          <option value="高">高</option>
          <option value="中">中</option>
          <option value="低">低</option>
        </select>
        <select v-model.number="pageSize">
          <option :value="5">5 条/页</option>
          <option :value="10">10 条/页</option>
          <option :value="20">20 条/页</option>
        </select>
      </div>
    </div>

    <div v-if="selectedRows.length" class="bulk-bar">
      <span>已选择 {{ selectedRows.length }} 条</span>
      <div class="panel-tools">
        <button class="btn ghost mini" @click="batchSetStatus('running')">批量设为运行中</button>
        <button class="btn ghost mini" @click="batchSetStatus('paused')">批量设为已暂停</button>
        <button class="btn ghost mini" @click="clearSelection">取消选择</button>
      </div>
    </div>

    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th class="check-col">
              <input type="checkbox" :checked="allPageSelected" @change="togglePageSelection($event.target.checked)" />
            </th>
            <th>名称</th>
            <th>状态</th>
            <th>负责人</th>
            <th>优先级</th>
            <th v-if="showTraffic">流量占比</th>
            <th>更新时间</th>
            <th>备注</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in pagedRows" :key="item.name">
            <td class="check-col">
              <input type="checkbox" :checked="selectedNames.has(item.name)" @change="toggleOne(item.name, $event.target.checked)" />
            </td>
            <td class="doc-name">{{ item.name }}</td>
            <td><span class="status" :data-status="item.status">{{ statusLabel(item.status) }}</span></td>
            <td>{{ item.owner }}</td>
            <td>{{ item.priority }}</td>
            <td v-if="showTraffic">{{ trafficWeight((page - 1) * pageSize + index) }}%</td>
            <td>{{ item.updated }}</td>
            <td>{{ item.note }}</td>
            <td>
              <button class="btn ghost mini" @click="store.toggleRecordStatus(moduleId, item.name)">切换</button>
            </td>
          </tr>
          <tr v-if="!pagedRows.length">
            <td :colspan="showTraffic ? 9 : 8" class="empty-row">暂无匹配数据</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pager-row">
      <small>共 {{ filteredRows.length }} 条，当前第 {{ page }} / {{ totalPages }} 页</small>
      <div class="panel-tools">
        <button class="btn ghost mini" :disabled="page <= 1" @click="page--">上一页</button>
        <button class="btn ghost mini" :disabled="page >= totalPages" @click="page++">下一页</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useAdminStore } from '../stores/adminStore'

const props = defineProps({
  moduleId: { type: String, required: true },
  records: { type: Array, default: () => [] },
  title: { type: String, default: '记录列表' },
  searchPlaceholder: { type: String, default: '搜索名称/负责人' },
  showStatusFilter: { type: Boolean, default: true },
  showPriorityFilter: { type: Boolean, default: false },
  showTraffic: { type: Boolean, default: false }
})

const store = useAdminStore()
const keyword = ref('')
const statusFilter = ref('all')
const priorityFilter = ref('all')
const page = ref(1)
const pageSize = ref(10)
const selectedNames = ref(new Set())

const filteredRows = computed(() => {
  const key = keyword.value.toLowerCase()
  return props.records.filter((item) => {
    const hitKeyword = !key || item.name.toLowerCase().includes(key) || item.owner.toLowerCase().includes(key) || item.note.toLowerCase().includes(key)
    const hitStatus = !props.showStatusFilter || statusFilter.value === 'all' || item.status === statusFilter.value
    const hitPriority = !props.showPriorityFilter || priorityFilter.value === 'all' || item.priority === priorityFilter.value
    return hitKeyword && hitStatus && hitPriority
  })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredRows.value.length / pageSize.value)))

const pagedRows = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filteredRows.value.slice(start, start + pageSize.value)
})

const allPageSelected = computed(() => pagedRows.value.length > 0 && pagedRows.value.every((item) => selectedNames.value.has(item.name)))
const selectedRows = computed(() => filteredRows.value.filter((item) => selectedNames.value.has(item.name)))

watch([filteredRows, pageSize], () => {
  if (page.value > totalPages.value) page.value = totalPages.value
})

function togglePageSelection(checked) {
  pagedRows.value.forEach((item) => {
    if (checked) selectedNames.value.add(item.name)
    else selectedNames.value.delete(item.name)
  })
}

function toggleOne(name, checked) {
  if (checked) selectedNames.value.add(name)
  else selectedNames.value.delete(name)
}

function clearSelection() {
  selectedNames.value = new Set()
}

function batchSetStatus(nextStatus) {
  props.records.forEach((item) => {
    if (selectedNames.value.has(item.name)) item.status = nextStatus
  })
}

function statusLabel(status) {
  return { running: '运行中', paused: '已暂停', draft: '草稿' }[status] || status
}

function trafficWeight(index) {
  return Math.max(8, 44 - index * 3)
}
</script>

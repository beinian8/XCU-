<template>
  <section class="page-head">
    <div>
      <p class="eyebrow">文档中心</p>
      <h3>知识库文档统一管理</h3>
      <p>集中管理知识库内各类原始文档，当前为假发主题样例数据，覆盖 Word、PDF、视频、音频、图片。</p>
    </div>
    <button class="btn primary">上传文档</button>
  </section>

  <section class="stats-grid">
    <StatCard label="文档总数" :value="String(totalDocuments)" delta="+4" />
    <StatCard label="文档总容量" :value="`${totalSizeMB} MB`" delta="+128 MB" />
    <StatCard label="已入库" :value="String(indexedCount)" delta="+3" />
    <StatCard label="审核中" :value="String(reviewCount)" delta="+1" />
    <StatCard label="集合数量" :value="String(collectionCount)" delta="0" />
  </section>

  <section class="panel">
    <div class="panel-head">
      <h4>文档筛选</h4>
      <button class="btn ghost">批量导出元数据</button>
    </div>
    <div class="document-toolbar">
      <input v-model.trim="keyword" type="search" placeholder="搜索文档名、分类、标签..." />
      <select v-model="typeFilter">
        <option value="all">全部类型</option>
        <option value="word">Word</option>
        <option value="pdf">PDF</option>
        <option value="video">视频</option>
        <option value="audio">音频</option>
        <option value="image">图片</option>
      </select>
      <select v-model="collectionFilter">
        <option value="all">全部集合</option>
        <option v-for="collection in collections" :key="collection.name" :value="collection.name">
          {{ collection.name }}
        </option>
      </select>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head">
      <h4>文档列表</h4>
      <small class="table-count">共 {{ filteredDocuments.length }} 条</small>
    </div>

    <table>
      <thead>
        <tr>
          <th>文档名称</th>
          <th>类型</th>
          <th>格式</th>
          <th>大小</th>
          <th>所属集合</th>
          <th>上传人</th>
          <th>更新时间</th>
          <th>状态</th>
          <th>标签</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="doc in filteredDocuments" :key="doc.id">
          <td class="doc-name">{{ doc.name }}</td>
          <td>
            <span class="type-chip" :data-type="doc.type">{{ typeLabel(doc.type) }}</span>
          </td>
          <td>{{ doc.format }}</td>
          <td>{{ doc.sizeMB }} MB</td>
          <td>{{ doc.category }}</td>
          <td>{{ doc.uploader }}</td>
          <td>{{ doc.updated }}</td>
          <td><span class="doc-status">{{ doc.status }}</span></td>
          <td>
            <div class="tag-wrap">
              <span v-for="tag in doc.tags" :key="`${doc.id}-${tag}`" class="tag-pill">{{ tag }}</span>
            </div>
          </td>
        </tr>
        <tr v-if="!filteredDocuments.length">
          <td colspan="9" class="empty-row">暂无符合条件的文档</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useAdminStore } from '../stores/adminStore'
import StatCard from '../components/StatCard.vue'

const store = useAdminStore()
const keyword = ref('')
const typeFilter = ref('all')
const collectionFilter = ref('all')

const documents = computed(() => store.documentCenter.documents)
const collections = computed(() => store.documentCenter.collections)

const filteredDocuments = computed(() => {
  return documents.value.filter((doc) => {
    const matchesType = typeFilter.value === 'all' || doc.type === typeFilter.value
    const matchesCollection = collectionFilter.value === 'all' || doc.category === collectionFilter.value
    const key = keyword.value.toLowerCase()
    const matchesKeyword =
      !key ||
      doc.name.toLowerCase().includes(key) ||
      doc.category.toLowerCase().includes(key) ||
      doc.tags.join(' ').toLowerCase().includes(key)
    return matchesType && matchesCollection && matchesKeyword
  })
})

const totalDocuments = computed(() => documents.value.length)
const collectionCount = computed(() => collections.value.length)
const indexedCount = computed(() => documents.value.filter((doc) => doc.status === '已入库').length)
const reviewCount = computed(() => documents.value.filter((doc) => doc.status === '审核中').length)
const totalSizeMB = computed(() => documents.value.reduce((sum, doc) => sum + doc.sizeMB, 0).toFixed(1))

function typeLabel(type) {
  return (
    {
      word: 'Word',
      pdf: 'PDF',
      video: '视频',
      audio: '音频',
      image: '图片'
    }[type] || type
  )
}
</script>

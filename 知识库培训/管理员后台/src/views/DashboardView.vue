<template>
  <section class="page-head">
    <div>
      <p class="eyebrow">全局概览</p>
      <h3>知识库 AI 管理总控台</h3>
      <p>覆盖治理、知识运营、模型检索、质量安全与平台运维，支持管理员统一运营。</p>
    </div>
    <button class="btn primary">生成日报简报</button>
  </section>

  <section class="stats-grid">
    <StatCard
      v-for="item in store.summary"
      :key="item.label"
      :label="item.label"
      :value="item.value"
      :delta="item.delta"
    />
  </section>

  <section class="content-grid">
    <article class="panel">
      <div class="panel-head">
        <h4>关键告警</h4>
        <button class="btn ghost">进入事件中心</button>
      </div>
      <ul class="list-block">
        <li v-for="alert in store.alerts" :key="alert.title + alert.time" class="list-item">
          <div>
            <span class="severity" :data-level="alert.severity">{{ severityLabel(alert.severity) }}</span>
            <strong>{{ alert.title }}</strong>
            <small>{{ alert.owner }}</small>
          </div>
          <small>{{ alert.time }}</small>
        </li>
      </ul>
    </article>

    <article class="panel">
      <div class="panel-head">
        <h4>管理员待办</h4>
        <button class="btn ghost">任务分派</button>
      </div>
      <ul class="list-block">
        <li v-for="task in store.todo" :key="task.item" class="list-item">
          <div>
            <strong>{{ task.item }}</strong>
            <small>{{ task.owner }}</small>
          </div>
          <span class="badge">{{ task.due }}</span>
        </li>
      </ul>
    </article>

    <article class="panel wide">
      <div class="panel-head">
        <h4>最近操作</h4>
        <button class="btn ghost">导出审计日志</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>时间</th>
            <th>操作者</th>
            <th>操作内容</th>
            <th>结果</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in store.activities" :key="row.time + row.action">
            <td>{{ row.time }}</td>
            <td>{{ row.actor }}</td>
            <td>{{ row.action }}</td>
            <td><span class="badge">{{ row.outcome }}</span></td>
          </tr>
        </tbody>
      </table>
    </article>

    <article class="panel wide">
      <div class="panel-head">
        <h4>功能模块覆盖</h4>
        <button class="btn ghost">查看矩阵</button>
      </div>
      <div class="module-grid">
        <div v-for="module in store.modules" :key="module.id" class="module-card">
          <p>{{ module.category }}</p>
          <h5>{{ module.title }}</h5>
          <small>{{ module.description }}</small>
          <RouterLink :to="`/modules/${module.id}`">进入模块</RouterLink>
        </div>
      </div>
    </article>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useAdminStore } from '../stores/adminStore'
import StatCard from '../components/StatCard.vue'

const store = useAdminStore()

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
</script>

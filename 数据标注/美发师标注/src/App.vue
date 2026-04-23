<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="brand">
        <p class="brand-mark">丝路智匠</p>
        <h1>丝路智匠数据标注平台</h1>
      </div>

      <nav class="menu-list">
        <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" class="menu-item">
          <span class="menu-icon">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>
    </aside>

    <section class="workspace">
      <header class="workspace-header">
        <div>
          <h2>{{ currentTitle }}</h2>
        </div>
        <div class="header-tools">
          <div class="header-pill">数据环境：正式</div>
          <div class="header-pill">{{ nowDate }}</div>
          <div class="admin-user">管理员 · 丝路智匠数据标注平台</div>
        </div>
      </header>

      <main class="workspace-body">
        <RouterView />
      </main>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { to: '/', label: '任务管理与仪表盘', icon: '任务' },
  { to: '/grab-hall', label: '抢单大厅', icon: '抢单' },
  { to: '/annotation-workbench', label: '标注工作台', icon: '标注' },
  { to: '/quality-review', label: '质量审核工作台', icon: '审核' },
  { to: '/profile', label: '个人信息', icon: '我的' }
]

const currentTitle = computed(() => route.meta.title || '后台管理')
const nowDate = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
}).format(new Date())
</script>

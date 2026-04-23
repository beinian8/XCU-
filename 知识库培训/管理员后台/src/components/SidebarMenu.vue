<template>
  <nav class="menu-wrap">
    <RouterLink class="menu-link dashboard-link" to="/dashboard" @click="$emit('navigate')">
      <span>总控看板</span>
      <small>全局概览与风险告警</small>
    </RouterLink>
    <RouterLink class="menu-link document-link" to="/documents" @click="$emit('navigate')">
      <span>文档中心</span>
      <small>知识库原始文档统一管理</small>
    </RouterLink>
    <RouterLink class="menu-link portrait-link" to="/user-portrait" @click="$emit('navigate')">
      <span>用户画像</span>
      <small>学习过程洞察与干预管理</small>
    </RouterLink>

    <section v-for="group in groups" :key="group.name" class="menu-section">
      <h3>{{ group.name }}</h3>
      <RouterLink
        v-for="item in group.items"
        :key="item.id"
        class="menu-link"
        :to="item.routePath"
        @click="$emit('navigate')"
      >
        <span>{{ item.title }}</span>
        <small>{{ item.records.length }} 条记录</small>
      </RouterLink>
    </section>
  </nav>
</template>

<script setup>
defineProps({
  groups: {
    type: Array,
    default: () => []
  }
})

defineEmits(['navigate'])
</script>

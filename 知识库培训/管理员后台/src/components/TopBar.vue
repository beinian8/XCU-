<template>
  <header class="topbar">
    <div class="topbar-left">
      <button class="icon-btn" @click="$emit('toggle-sidebar')">菜单</button>
      <div>
        <p class="eyebrow">{{ workspace.tenant }} · {{ workspace.region }}</p>
        <h2>{{ workspace.name }}</h2>
      </div>
    </div>

    <div class="topbar-right">
      <input type="search" placeholder="搜索模块、配置、事件..." />
      <select :value="selectedRange" @change="$emit('change-range', $event.target.value)">
        <option value="24h">近 24 小时</option>
        <option value="7d">近 7 天</option>
        <option value="30d">近 30 天</option>
      </select>
      <button class="btn ghost">导出</button>
      <button class="btn primary">新建</button>
    </div>
  </header>
</template>

<script setup>
defineProps({
  workspace: {
    type: Object,
    required: true
  },
  selectedRange: {
    type: String,
    required: true
  }
})

defineEmits(['toggle-sidebar', 'change-range'])
</script>

<template>
  <div class="not-found">
    <h2>404</h2>
    <p>你访问的页面不存在。</p>
    <RouterLink class="btn primary" to="/dashboard">返回总控看板</RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

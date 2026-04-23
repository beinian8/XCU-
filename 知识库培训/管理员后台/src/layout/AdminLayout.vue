<template>
  <div class="console-shell">
    <aside class="sidebar" :class="{ open: sidebarOpen }">
      <div class="sidebar-head">
        <div class="brand-block">
          <img class="brand-logo" src="/img/logo/logo.png" alt="丝路智匠平台" />
          <div>
            <p class="eyebrow">丝路智匠平台</p>
            <h1>管理员后台</h1>
          </div>
        </div>
        <button class="icon-btn mobile-only" @click="sidebarOpen = false">关闭</button>
      </div>
      <SidebarMenu :groups="store.moduleGroups" @navigate="sidebarOpen = false" />
    </aside>

    <div class="content-area">
      <TopBar
        :workspace="store.workspace"
        :selected-range="store.selectedRange"
        @toggle-sidebar="sidebarOpen = !sidebarOpen"
        @change-range="store.setRange"
      />
      <main class="main-content">
        <RouterView />
      </main>
    </div>

    <div v-if="sidebarOpen" class="overlay" @click="sidebarOpen = false"></div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import { useAdminStore } from '../stores/adminStore'
import SidebarMenu from '../components/SidebarMenu.vue'
import TopBar from '../components/TopBar.vue'

const store = useAdminStore()
const sidebarOpen = ref(false)
</script>

<template>
  <router-view />
  <BottomTabBar v-if="!route.meta.hideTabBar" />
</template>

<script setup>
import { useRoute } from 'vue-router'
import BottomTabBar from '../components/BottomTabBar.vue'

const route = useRoute()
</script>

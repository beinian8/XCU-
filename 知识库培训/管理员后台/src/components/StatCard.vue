<template>
  <article class="stat-card">
    <p>{{ label }}</p>
    <h4>{{ value }}</h4>
    <small :class="deltaClass">{{ delta }}</small>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: String,
  value: String,
  delta: String
})

const deltaClass = computed(() => (props.delta?.startsWith('-') ? 'down' : 'up'))
</script>

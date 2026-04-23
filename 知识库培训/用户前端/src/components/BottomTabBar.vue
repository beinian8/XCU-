<template>
  <nav class="tabbar">
    <router-link v-for="item in tabs" :key="item.path" :to="item.path" class="tab-item">
      <span class="tab-icon" :class="`icon-${item.key}`"></span>
      <span class="tab-label">{{ item.label }}</span>
    </router-link>
  </nav>
</template>

<script setup>
const tabs = [
  { key: 'home', label: '首页', path: '/app/home' },
  { key: 'learn', label: '学习', path: '/app/learn' },
  { key: 'qa', label: '智能问答', path: '/app/qa' },
  { key: 'profile', label: '个人中心', path: '/app/profile' }
]
</script>

<style scoped>
.tabbar {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 100%;
  max-width: 560px;
  background: rgba(255, 255, 255, 0.92);
  border-top: 1px solid #d5e2ed;
  backdrop-filter: blur(14px);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 8px 8px calc(10px + env(safe-area-inset-bottom));
  box-shadow: 0 -8px 22px rgba(9, 45, 73, 0.08);
}

.tab-item {
  text-align: center;
  text-decoration: none;
  color: #6a8196;
  border-radius: 12px;
  padding: 8px 4px;
  display: grid;
  justify-items: center;
  gap: 6px;
  transition: all 0.18s ease;
}

.tab-item.router-link-active {
  color: #0f6fad;
  background: linear-gradient(180deg, #f1f8ff, #e7f3ff);
}

.tab-icon {
  width: 18px;
  height: 18px;
  position: relative;
}

.icon-home::before,
.icon-home::after,
.icon-learn::before,
.icon-learn::after,
.icon-qa::before,
.icon-qa::after,
.icon-profile::before,
.icon-profile::after {
  content: '';
  position: absolute;
}

.icon-home::before {
  inset: 5px 3px 2px;
  border: 1.8px solid currentColor;
  border-top: none;
  border-radius: 2px;
}

.icon-home::after {
  left: 3px;
  right: 3px;
  top: 1px;
  height: 8px;
  border-left: 1.8px solid currentColor;
  border-top: 1.8px solid currentColor;
  border-right: 1.8px solid currentColor;
  transform: skewY(-26deg);
}

.icon-learn::before {
  left: 1px;
  width: 7px;
  top: 2px;
  bottom: 2px;
  border: 1.8px solid currentColor;
  border-right: none;
  border-radius: 2px 0 0 2px;
}

.icon-learn::after {
  right: 1px;
  width: 7px;
  top: 2px;
  bottom: 2px;
  border: 1.8px solid currentColor;
  border-left: none;
  border-radius: 0 2px 2px 0;
}

.icon-qa::before {
  left: 1px;
  right: 1px;
  top: 2px;
  bottom: 4px;
  border: 1.8px solid currentColor;
  border-radius: 8px;
}

.icon-qa::after {
  left: 6px;
  bottom: 0;
  width: 5px;
  height: 5px;
  border-left: 1.8px solid currentColor;
  border-bottom: 1.8px solid currentColor;
  transform: skewX(-28deg);
}

.icon-profile::before {
  width: 8px;
  height: 8px;
  left: 5px;
  top: 1px;
  border: 1.8px solid currentColor;
  border-radius: 50%;
}

.icon-profile::after {
  left: 2px;
  right: 2px;
  bottom: 1px;
  height: 7px;
  border: 1.8px solid currentColor;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
}

.tab-label {
  font-size: 11px;
  font-weight: 700;
}
</style>

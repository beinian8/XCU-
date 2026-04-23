<template>
  <div class="page learn-path-page" v-if="path">
    <section class="hero-panel">
      <p class="hero-label">学习总览</p>
      <h1>大师进阶训练</h1>
      <p class="hero-desc">{{ path.postName }} · 章节递进解锁 · 过程追踪</p>
      <p class="hero-progress">学习进度 {{ doneCount }}/{{ totalCount }} · 待完成 {{ remainingCount }} 章</p>

      <div class="hero-stats">
        <div class="stat-item">
          <strong>{{ totalCount }}</strong>
          <span>章节总数</span>
        </div>
        <div class="stat-item">
          <strong>{{ doneCount }}</strong>
          <span>已完成</span>
        </div>
        <div class="stat-item">
          <strong>{{ remainingCount }}</strong>
          <span>待完成</span>
        </div>
        <div class="stat-item highlight">
          <strong>{{ trainingDays }}</strong>
          <span>训练天数</span>
        </div>
      </div>

      <div class="progress-shell">
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: `${store.progressRate.value}%` }"></div>
        </div>
        <div class="progress-meta">
          <span>完成率</span>
          <strong>{{ store.progressRate.value }}%</strong>
        </div>
      </div>
    </section>

    <section class="timeline-shell">
      <div class="timeline-line"></div>

      <article
        v-for="item in timeline"
        :key="item.id"
        class="timeline-row"
        :class="`status-${item.status}`"
      >
        <div class="node"></div>

        <div class="module-card">
          <div class="meta-row">
            <span class="index">模块 {{ String(item.order).padStart(2, '0') }}</span>
            <span class="status-pill" :class="`status-${item.status}`">{{ statusText[item.status] }}</span>
          </div>

          <h2>{{ item.title }}</h2>
          <p class="summary">{{ item.summary }}</p>

          <p class="lock-hint" v-if="item.status === 'locked'">{{ item.unlockHint }}</p>

          <div class="foot-row">
            <span class="duration">{{ item.duration }}</span>
            <button
              class="action-btn"
              :class="`status-${item.status}`"
              :disabled="item.status === 'locked'"
              @click="openChapter(item)"
            >
              {{ actionText[item.status] }}
            </button>
          </div>
        </div>
      </article>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/appStore'

const router = useRouter()
const store = useAppStore()
const path = store.currentPath

const statusText = {
  done: '已完成',
  active: '进行中',
  locked: '待解锁'
}

const actionText = {
  done: '复习章节',
  active: '继续学习',
  locked: '完成前置章节后解锁'
}

const doneCount = computed(() => {
  if (!path.value) return 0
  return path.value.chapters.filter((item) => store.state.progress[item.id]).length
})

const totalCount = computed(() => (path.value ? path.value.chapters.length : 0))
const remainingCount = computed(() => Math.max(0, totalCount.value - doneCount.value))
const trainingDays = computed(() => {
  if (!store.state.onboarding.finishedAt) return 1
  const start = new Date(store.state.onboarding.finishedAt)
  const now = new Date()
  const diff = Math.max(0, now.getTime() - start.getTime())
  return Math.max(1, Math.floor(diff / (24 * 60 * 60 * 1000)) + 1)
})

const timeline = computed(() => {
  if (!path.value) return []

  return path.value.chapters.map((chapter, index) => {
    const done = Boolean(store.state.progress[chapter.id])
    const previousDone = path.value.chapters.slice(0, index).every((item) => store.state.progress[item.id])
    const locked = index > 0 && !previousDone
    const prevTitle = index > 0 ? path.value.chapters[index - 1].title : ''

    return {
      ...chapter,
      order: index + 1,
      status: done ? 'done' : locked ? 'locked' : 'active',
      unlockHint: locked ? `完成上一章节《${prevTitle}》后可解锁` : ''
    }
  })
})

function openChapter(item) {
  if (item.status === 'locked') return
  router.push(`/app/learn/${item.id}`)
}
</script>

<style scoped>
.learn-path-page {
  padding-top: 14px;
}

.hero-panel {
  padding: 18px;
  border-radius: 20px;
  border: 1px solid #d4e3ef;
  background:
    radial-gradient(circle at 18% -8%, rgba(109, 184, 232, 0.22), transparent 40%),
    radial-gradient(circle at 92% 105%, rgba(21, 98, 153, 0.12), transparent 42%),
    linear-gradient(150deg, #ffffff, #f5fafe 80%);
  box-shadow: var(--shadow-md);
}

.hero-label {
  margin: 0;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.6px;
  color: var(--brand);
}

h1 {
  margin: 10px 0 0;
  font-size: 32px;
  line-height: 1.08;
}

.hero-desc {
  margin: 10px 0 0;
  color: #3d5a71;
  font-size: 14px;
}

.hero-progress {
  margin: 10px 0 0;
  font-size: 13px;
  color: #35546b;
}

.hero-stats {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.stat-item {
  border: 1px solid #d8e5f1;
  border-radius: 12px;
  padding: 10px 8px;
  background: rgba(255, 255, 255, 0.75);
}

.stat-item strong {
  display: block;
  font-size: 20px;
  line-height: 1;
  color: #16324a;
}

.stat-item span {
  margin-top: 5px;
  display: block;
  font-size: 12px;
  color: #60788c;
}

.stat-item.highlight {
  border-color: #95c8ea;
  background: #e9f6ff;
}

.progress-shell {
  margin-top: 13px;
}

.progress-track {
  height: 8px;
  border-radius: 999px;
  background: #dfe9f3;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #0f6fad, #49a3dc);
  transition: width 0.35s ease;
}

.progress-meta {
  margin-top: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #5e778d;
}

.progress-meta strong {
  font-size: 13px;
  color: #16324a;
}

.timeline-shell {
  position: relative;
  margin-top: 13px;
  padding-left: 44px;
  display: grid;
  gap: 12px;
}

.timeline-line {
  position: absolute;
  left: 17px;
  top: 12px;
  bottom: 14px;
  width: 2px;
  background: linear-gradient(180deg, #8fbee0 0%, #d8e3ec 40%, #d8e3ec 100%);
}

.timeline-row {
  position: relative;
}

.node {
  position: absolute;
  left: -33px;
  top: 22px;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  border: 2px solid #8ea9bf;
  background: #fff;
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.95);
}

.status-done .node {
  border-color: #3ea373;
  background: #ddf6e8;
}

.status-active .node {
  border-color: var(--brand);
  background: #dff1ff;
  animation: pulse 1.45s ease-in-out infinite;
}

.module-card {
  border: 1px solid #d8e5f1;
  border-radius: 16px;
  padding: 14px;
  background: #fff;
  box-shadow: var(--shadow-sm);
}

.status-active .module-card {
  border-color: #9bc7e5;
  box-shadow: 0 13px 28px rgba(11, 73, 116, 0.14);
}

.status-locked .module-card {
  background: #f7fafd;
}

.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.index {
  font-size: 12px;
  color: #5f778d;
  font-weight: 700;
}

.status-pill {
  border-radius: 999px;
  padding: 4px 9px;
  font-size: 12px;
  font-weight: 700;
}

.status-pill.status-done {
  color: #2f8d62;
  background: #e4f8ed;
}

.status-pill.status-active {
  color: #0f6fad;
  background: #e5f3ff;
}

.status-pill.status-locked {
  color: #788998;
  background: #edf2f6;
}

h2 {
  margin: 10px 0 8px;
  font-size: 22px;
  line-height: 1.2;
  color: #122435;
}

.summary {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: #2f475b;
}

.lock-hint {
  margin: 9px 0 0;
  font-size: 12px;
  color: #7a8c9b;
}

.foot-row {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.duration {
  font-size: 12px;
  color: #648196;
}

.action-btn {
  border: none;
  border-radius: 999px;
  padding: 9px 14px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.action-btn.status-active {
  color: #fff;
  background: linear-gradient(95deg, #0f6fad, #2f95d5);
}

.action-btn.status-done {
  color: #2f8d63;
  background: #ecf8f1;
}

.action-btn.status-locked {
  color: #7f8d9b;
  background: #edf2f6;
  cursor: not-allowed;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 4px rgba(223, 241, 255, 0.8);
  }

  70% {
    box-shadow: 0 0 0 8px rgba(223, 241, 255, 0.2);
  }

  100% {
    box-shadow: 0 0 0 4px rgba(223, 241, 255, 0.8);
  }
}

@media (max-width: 420px) {
  h1 {
    font-size: 28px;
  }

  h2 {
    font-size: 20px;
  }
}
</style>

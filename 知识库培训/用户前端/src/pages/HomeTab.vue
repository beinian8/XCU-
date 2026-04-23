<template>
  <div class="page home-page" v-if="path">
    <section class="hero-card">
      <div class="hero-top">
        <div>
          <p class="factory">{{ platformName }}</p>
          <h1>{{ store.state.user.name }}，今天继续精进工艺</h1>
          <p class="role">岗位：{{ post?.name }}</p>
        </div>
        <div class="ring-box">
          <div class="ring" :style="ringStyle">
            <span>{{ store.progressRate.value }}%</span>
          </div>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-item">
          <strong>{{ displayTotalChapters }}</strong>
          <span>总章节</span>
        </div>
        <div class="stat-item">
          <strong>{{ displayDoneChapters }}</strong>
          <span>已完成</span>
        </div>
        <div class="stat-item">
          <strong>{{ displayTrainingDays }}</strong>
          <span>训练天数</span>
        </div>
        <div class="stat-item">
          <strong>{{ displayLearnedChapterCount }}</strong>
          <span>累计学习章节数</span>
        </div>
      </div>

      <div class="hero-actions">
        <button class="btn primary" @click="toLearn">进入学习路径</button>
        <button class="btn secondary" @click="toQa">智能问答</button>
      </div>

    </section>

    <section class="card next-card">
      <div class="title-row">
        <h2>下一步建议</h2>
        <span class="state-tag" :class="nextChapter ? 'active' : 'done'">{{ nextChapter ? '进行中' : '已完成' }}</span>
      </div>

      <template v-if="nextChapter">
        <h3>{{ nextChapter.title }}</h3>
        <p>{{ nextChapter.summary }}</p>
        <div class="next-foot">
          <span>{{ nextChapter.duration }}</span>
          <button class="quick-btn" @click="openChapter(nextChapter.id)">继续学习</button>
        </div>
      </template>

      <template v-else>
        <h3>当前路径已完成</h3>
        <p>可进入复训或通过智能问答查漏补缺，巩固实操标准。</p>
        <div class="next-foot">
          <span>建议复训 1 次</span>
          <button class="quick-btn" @click="toQa">去提问</button>
        </div>
      </template>
    </section>

    <section class="card board-card">
      <div class="title-row">
        <h2>路径看板</h2>
        <span class="sub">按顺序解锁</span>
      </div>

      <article
        v-for="item in chapterBoard"
        :key="item.id"
        class="board-row"
        :class="`status-${item.status}`"
      >
        <div class="row-main">
          <p class="row-title">{{ item.title }}</p>
          <p class="row-desc">{{ item.summary }}</p>
        </div>

        <div class="row-side">
          <span class="duration">{{ item.duration }}</span>
          <button
            class="row-action"
            :class="`status-${item.status}`"
            :disabled="item.status === 'locked'"
            @click="openChapter(item.id)"
          >
            {{ boardActionText[item.status] }}
          </button>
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
const platformName = '丝路智匠-智库平台'

const post = store.selectedPost
const path = store.currentPath

const doneCount = computed(() => {
  if (!path.value) return 0
  return path.value.chapters.filter((item) => store.state.progress[item.id]).length
})

const trainingDays = computed(() => {
  if (!store.state.onboarding.finishedAt) return 1
  const start = new Date(store.state.onboarding.finishedAt)
  const now = new Date()
  const diff = Math.max(0, now.getTime() - start.getTime())
  return Math.max(1, Math.floor(diff / (24 * 60 * 60 * 1000)) + 1)
})

const displayTotalChapters = computed(() => path.value?.chapters.length || 0)
const displayDoneChapters = computed(() => doneCount.value)
const displayTrainingDays = computed(() => trainingDays.value)
const displayLearnedChapterCount = computed(() => {
  if (!path.value) return 0
  const started = doneCount.value + (nextChapter.value ? 1 : 0)
  return Math.min(path.value.chapters.length, started)
})

const ringStyle = computed(() => ({ '--p': `${store.progressRate.value}%` }))

const nextChapter = computed(() => {
  if (!path.value) return null
  return path.value.chapters.find((item) => !store.state.progress[item.id]) || null
})

const boardActionText = {
  done: '复习',
  active: '学习',
  locked: '锁定'
}

const chapterBoard = computed(() => {
  if (!path.value) return []

  return path.value.chapters.map((chapter, index) => {
    const done = Boolean(store.state.progress[chapter.id])
    const unlocked = path.value.chapters.slice(0, index).every((item) => store.state.progress[item.id])

    return {
      ...chapter,
      status: done ? 'done' : unlocked ? 'active' : 'locked'
    }
  })
})

function openChapter(chapterId) {
  router.push(`/app/learn/${chapterId}`)
}

function toLearn() {
  router.push('/app/learn')
}

function toQa() {
  router.push('/app/qa')
}
</script>

<style scoped>
.home-page {
  padding-top: 14px;
}

.hero-card {
  border: 1px solid #d6e5f2;
  border-radius: 22px;
  padding: 18px;
  background:
    radial-gradient(circle at 85% 8%, rgba(107, 181, 231, 0.24), transparent 32%),
    radial-gradient(circle at 8% 100%, rgba(50, 132, 194, 0.12), transparent 36%),
    linear-gradient(140deg, #ffffff, #f5f9fd 70%);
  box-shadow: 0 16px 34px rgba(9, 45, 73, 0.12);
}

.hero-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.factory {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: #4f6b82;
}

h1 {
  margin: 6px 0 0;
  font-size: 25px;
  line-height: 1.25;
  color: #122536;
}

.role {
  margin: 8px 0 0;
  font-size: 13px;
  color: #5d7589;
}

.ring-box {
  padding-top: 2px;
}

.ring {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: conic-gradient(#0f6fad var(--p), #dce7f1 0);
  display: grid;
  place-items: center;
  position: relative;
}

.ring::before {
  content: '';
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: #fff;
  position: absolute;
}

.ring span {
  position: relative;
  z-index: 1;
  font-size: 14px;
  font-weight: 700;
  color: #134a74;
}

.stats-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
}

.stat-item {
  border: 1px solid #d7e4f0;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.78);
  padding: 10px 8px;
}

.stat-item strong {
  display: block;
  font-size: 22px;
  line-height: 1;
  color: #14324a;
}

.stat-item span {
  margin-top: 5px;
  display: block;
  font-size: 12px;
  color: #61788b;
}

.hero-actions {
  margin-top: 12px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.next-card,
.board-card {
  margin-top: 12px;
  border-radius: 18px;
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.title-row h2 {
  margin: 0;
  font-size: 16px;
}

.state-tag {
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 700;
}

.state-tag.active {
  background: #e4f2ff;
  color: #0f6fad;
}

.state-tag.done {
  background: #e8f8ef;
  color: #2c8d61;
}

.next-card h3 {
  margin: 12px 0 0;
  font-size: 22px;
  line-height: 1.2;
}

.next-card p {
  margin: 10px 0 0;
  color: #2e4558;
  line-height: 1.7;
  font-size: 14px;
}

.next-foot {
  margin-top: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.next-foot span {
  font-size: 12px;
  color: #61798d;
}

.quick-btn {
  border: none;
  border-radius: 999px;
  padding: 9px 14px;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(95deg, #0f6fad, #2d94d4);
  cursor: pointer;
}

.sub {
  font-size: 12px;
  color: #667c8f;
}

.board-row {
  margin-top: 10px;
  border: 1px solid #dbe6f1;
  border-radius: 12px;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.board-row.status-active {
  border-color: #9fc9e7;
  background: #f2f9ff;
}

.board-row.status-done {
  border-color: #bbe8ce;
  background: #f2fbf6;
}

.board-row.status-locked {
  background: #f7fafc;
}

.row-main {
  min-width: 0;
}

.row-title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: #172b3e;
}

.row-desc {
  margin: 6px 0 0;
  font-size: 12px;
  color: #5e778b;
  line-height: 1.5;
}

.row-side {
  display: grid;
  justify-items: end;
  gap: 8px;
}

.duration {
  font-size: 12px;
  color: #5d768b;
}

.row-action {
  border: none;
  border-radius: 999px;
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.row-action.status-active {
  color: #fff;
  background: #0f6fad;
}

.row-action.status-done {
  color: #2f8d63;
  background: #e7f8ee;
}

.row-action.status-locked {
  color: #7c8d9b;
  background: #edf2f6;
  cursor: not-allowed;
}

@media (max-width: 420px) {
  h1 {
    font-size: 22px;
  }

  .next-card h3 {
    font-size: 20px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

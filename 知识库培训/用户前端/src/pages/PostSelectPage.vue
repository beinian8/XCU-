<template>
  <div class="page post-page">
    <section class="intro-panel">
      <span class="pill ok">考试已完成</span>
      <h1>选择拟上岗岗位</h1>
      <p>当前成绩 {{ store.state.onboarding.score }}/{{ store.state.onboarding.total }}，系统将根据岗位能力模型生成学习路径。</p>
    </section>

    <section
      v-for="item in postOptions"
      :key="item.id"
      class="post-card"
      :class="{ active: selectedPostId === item.id }"
      @click="selectedPostId = item.id"
    >
      <div class="card-top">
        <h2>{{ item.name }}</h2>
        <span class="select-badge" v-if="selectedPostId === item.id">当前选择</span>
      </div>
      <p>{{ item.desc }}</p>
      <div class="tag-row">
        <span v-for="skill in item.skills" :key="skill" class="pill brand">{{ skill }}</span>
      </div>
    </section>

    <button class="btn primary submit-btn" :disabled="!selectedPostId || isMatching" @click="confirmPost">
      {{ isMatching ? '系统匹配中...' : '生成学习路径' }}
    </button>

    <div v-if="isMatching" class="matching-mask">
      <div class="matching-panel">
        <div class="loader" aria-hidden="true"></div>
        <h3>系统正在为你匹配学习路径</h3>
        <p>正在结合考试结果、岗位标准与章节模板进行计算。</p>
        <div class="stage-row">
          <span class="stage" :class="{ on: matchingStep >= 0 }">读取成绩</span>
          <span class="stage" :class="{ on: matchingStep >= 1 }">匹配岗位</span>
          <span class="stage" :class="{ on: matchingStep >= 2 }">生成计划</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { posts } from '../data/mock'
import { useAppStore } from '../store/appStore'

const router = useRouter()
const store = useAppStore()
const postOptions = posts
const selectedPostId = ref(store.state.onboarding.postId || '')
const isMatching = ref(false)
const matchingStep = ref(0)

async function confirmPost() {
  if (!selectedPostId.value || isMatching.value) return

  isMatching.value = true
  matchingStep.value = 0

  const timer = setInterval(() => {
    matchingStep.value = Math.min(2, matchingStep.value + 1)
  }, 450)

  try {
    await new Promise((resolve) => setTimeout(resolve, 1800))
    store.choosePost(selectedPostId.value)
    await router.push('/learning-path')
  } finally {
    clearInterval(timer)
    isMatching.value = false
  }
}
</script>

<style scoped>
.post-page {
  padding-top: 16px;
}

.intro-panel {
  border: 1px solid #d6e4ef;
  border-radius: 20px;
  padding: 18px;
  background:
    radial-gradient(circle at 100% 2%, rgba(126, 192, 235, 0.2), transparent 28%),
    linear-gradient(160deg, #ffffff, #f5fafe 78%);
  box-shadow: var(--shadow-md);
}

h1 {
  margin: 10px 0 0;
  font-size: 27px;
  line-height: 1.2;
}

.intro-panel p {
  margin: 10px 0 0;
  font-size: 13px;
  line-height: 1.65;
  color: #5f778b;
}

.post-card {
  margin-top: 11px;
  border: 1px solid #d7e5f0;
  border-radius: 17px;
  padding: 14px;
  background: #fff;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: all 0.2s ease;
}

.post-card:hover {
  transform: translateY(-1px);
}

.card-top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
}

h2 {
  margin: 0;
  font-size: 18px;
}

.select-badge {
  font-size: 12px;
  font-weight: 700;
  color: #0f6fad;
  background: #e5f2ff;
  border-radius: 999px;
  padding: 4px 10px;
  white-space: nowrap;
}

.post-card p {
  margin: 9px 0 12px;
  font-size: 14px;
  color: #5a7287;
  line-height: 1.65;
}

.post-card.active {
  border-color: #8bc1e4;
  background: linear-gradient(180deg, #ffffff, #f2f9ff);
  box-shadow: 0 14px 30px rgba(12, 89, 140, 0.15);
}

.submit-btn {
  margin-top: 12px;
}

.matching-mask {
  position: fixed;
  inset: 0;
  background: rgba(9, 31, 49, 0.36);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 14px;
  z-index: 40;
}

.matching-panel {
  width: min(430px, 100%);
  border: 1px solid #d6e3ee;
  border-radius: 18px;
  padding: 18px;
  background: linear-gradient(170deg, #ffffff, #f7fbff);
  box-shadow: var(--shadow-lg);
  text-align: center;
}

.loader {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  margin: 2px auto 12px;
  border: 4px solid #d7e8f5;
  border-top-color: #0f6fad;
  animation: spin 0.9s linear infinite;
}

.matching-panel h3 {
  margin: 0;
  font-size: 20px;
}

.matching-panel p {
  margin: 9px 0 14px;
  font-size: 13px;
  color: #60788d;
  line-height: 1.6;
}

.stage-row {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.stage {
  font-size: 12px;
  font-weight: 700;
  color: #6a8194;
  background: #edf3f8;
  border-radius: 999px;
  padding: 5px 10px;
}

.stage.on {
  color: #0f6fad;
  background: #e5f2ff;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 420px) {
  h1 {
    font-size: 24px;
  }
}
</style>

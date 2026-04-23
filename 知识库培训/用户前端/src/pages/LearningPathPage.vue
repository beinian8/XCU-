<template>
  <div class="page path-result-page" v-if="path">
    <section class="result-hero">
      <span class="pill brand">路径推荐</span>
      <h1>{{ path.postName }} 学习路径已生成</h1>
      <p>{{ path.target }}</p>

      <div class="meta-grid">
        <div>
          <strong>{{ path.chapters.length }}</strong>
          <span>总章节</span>
        </div>
        <div>
          <strong>{{ totalDuration }}</strong>
          <span>预计总时长</span>
        </div>
      </div>
    </section>

    <section class="chapter-list">
      <article class="chapter-card" v-for="(chapter, index) in path.chapters" :key="chapter.id">
        <div class="index">{{ String(index + 1).padStart(2, '0') }}</div>
        <div class="content">
          <h2>{{ chapter.title }}</h2>
          <p>{{ chapter.summary }}</p>
          <span class="pill brand">{{ chapter.duration }}</span>
        </div>
      </article>
    </section>

    <button class="btn primary" @click="goHome">进入主页开始学习</button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/appStore'

const router = useRouter()
const store = useAppStore()
const path = store.currentPath

const totalDuration = computed(() => {
  if (!path.value) return '--'
  const mins = path.value.chapters
    .map((c) => Number.parseInt(c.duration, 10))
    .filter((n) => Number.isFinite(n))
    .reduce((a, b) => a + b, 0)

  return `${mins} 分钟`
})

function goHome() {
  router.push('/app/home')
}
</script>

<style scoped>
.path-result-page {
  padding-top: 16px;
}

.result-hero {
  border: 1px solid #d4e3ef;
  border-radius: 20px;
  padding: 18px;
  background:
    radial-gradient(circle at 86% -8%, rgba(112, 186, 232, 0.24), transparent 32%),
    linear-gradient(160deg, #ffffff, #f6fbff 76%);
  box-shadow: var(--shadow-md);
}

h1 {
  margin: 10px 0 0;
  font-size: 27px;
  line-height: 1.2;
  color: #0f2538;
}

.result-hero p {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: #587085;
}

.meta-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.meta-grid div {
  border: 1px solid #d8e5f0;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.8);
  padding: 10px;
}

.meta-grid strong {
  display: block;
  font-size: 21px;
  line-height: 1;
  color: #15364f;
}

.meta-grid span {
  display: block;
  margin-top: 5px;
  font-size: 12px;
  color: #60788d;
}

.chapter-list {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}

.chapter-card {
  border: 1px solid #d8e5f0;
  border-radius: 16px;
  background: #fff;
  box-shadow: var(--shadow-sm);
  padding: 13px;
  display: flex;
  gap: 12px;
}

.index {
  min-width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  color: #0f6fad;
  background: #e7f3ff;
}

.content h2 {
  margin: 0;
  font-size: 17px;
}

.content p {
  margin: 7px 0 10px;
  color: #5d768b;
  line-height: 1.6;
  font-size: 13px;
}

.btn {
  margin-top: 12px;
}

@media (max-width: 420px) {
  h1 {
    font-size: 24px;
  }
}
</style>

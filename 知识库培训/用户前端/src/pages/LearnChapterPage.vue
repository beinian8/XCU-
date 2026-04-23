<template>
  <div class="chapter-shell" v-if="chapter && path">
    <section class="hero">
      <video
        ref="heroVideoRef"
        class="hero-video"
        :src="chapter.video"
        :poster="heroImage"
        :controls="videoControlsVisible"
        playsinline
        preload="metadata"
      ></video>

      <div class="hero-actions">
        <button class="circle-btn" type="button" @click="goBack" aria-label="返回">
          <span class="icon-back"></span>
        </button>
        <button class="circle-btn" type="button" aria-label="收藏">
          <span class="icon-bookmark"></span>
        </button>
      </div>

      <button
        v-if="!videoControlsVisible"
        class="play-btn"
        type="button"
        @click="playHeroVideo"
        aria-label="播放视频"
      >
        <span class="play-triangle"></span>
      </button>
    </section>

    <main class="page chapter-page">
      <section class="meta-row">
        <span>第 {{ chapterOrder }} 章</span>
        <span>{{ chapter.duration }}</span>
        <span>{{ path.postName }}</span>
      </section>

      <h1>{{ chapter.title }}</h1>

      <section class="trainer-row">
        <div class="trainer-avatar">讲</div>
        <div>
          <p class="trainer-name">{{ trainer.name }}</p>
          <p class="trainer-role">{{ trainer.role }}</p>
        </div>
      </section>

      <section class="content-section">
        <p v-for="(text, i) in introParagraphs" :key="`intro-${i}`">{{ text }}</p>
      </section>

      <section class="core-card">
        <h2>核心法则</h2>
        <p>{{ chapter.summary }}</p>
      </section>

      <section class="content-section">
        <p>{{ transitionText }}</p>
      </section>

      <figure class="figure-block" v-if="heroImage">
        <img :src="heroImage" alt="章节示意图" />
        <figcaption>图 {{ chapterOrder }}.1：钩针角度的精准控制与发丝引入</figcaption>
      </figure>

      <section class="content-section">
        <h3>{{ subTitle }}</h3>
        <p>{{ followupText }}</p>
      </section>
    </main>

    <footer class="cta-wrap">
      <button class="cta-btn" type="button" :disabled="actionDisabled" @click="handlePrimaryAction">
        {{ actionLabel }}
      </button>
    </footer>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '../store/appStore'

const route = useRoute()
const router = useRouter()
const store = useAppStore()
const heroVideoRef = ref(null)
const videoControlsVisible = ref(false)

const path = store.currentPath

const trainer = {
  name: '张薇（Wei Zhang）',
  role: '首席假发定制师'
}

const chapterList = computed(() => path.value?.chapters || [])
const chapterIndex = computed(() => chapterList.value.findIndex((item) => item.id === route.params.chapterId))
const chapter = computed(() => (chapterIndex.value >= 0 ? chapterList.value[chapterIndex.value] : null))
const chapterOrder = computed(() => chapterIndex.value + 1)

const isLocked = computed(() => {
  if (chapterIndex.value <= 0) return false
  return !chapterList.value.slice(0, chapterIndex.value).every((item) => store.state.progress[item.id])
})

const isDone = computed(() => (chapter.value ? Boolean(store.state.progress[chapter.value.id]) : false))
const nextChapter = computed(() => {
  if (chapterIndex.value < 0) return null
  return chapterList.value[chapterIndex.value + 1] || null
})

const canGoNext = computed(() => {
  if (!nextChapter.value) return false
  return chapterList.value.slice(0, chapterIndex.value + 1).every((item) => store.state.progress[item.id])
})

const introParagraphs = computed(() => {
  if (!chapter.value) return []
  return chapter.value.text
    .split('。')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => `${item}。`)
})

const transitionText = computed(() => {
  return '注意手腕力度与入针角度。每一根发丝植入都需与自然生长方向保持一致，建议使用细柄工具进行精准控制，以减少网底损伤并提升打结效率。'
})

const subTitle = computed(() => (chapter.value?.title.includes('发网') ? '漂白结节的处理' : '后续处理要点'))

const followupText = computed(() => {
  return '完成钩织后，应根据隐形效果进行漂白与密度复核。显色操作需循序渐进，避免一次性过度处理导致纤维脆化。建议先小范围验证，再扩展到整体区域。'
})

const heroImage = computed(() => {
  if (!chapter.value || !chapter.value.images?.length) return ''
  return chapter.value.images[0]
})

const actionLabel = computed(() => {
  if (!isDone.value) return '完成本章'
  if (canGoNext.value) return '进入下一章'
  return '本章已完成'
})

const actionDisabled = computed(() => isDone.value && !canGoNext.value)

watch(
  [path, chapter, isLocked],
  ([currentPath, currentChapter, locked]) => {
    if (!currentPath || !currentChapter || locked) {
      router.replace('/app/learn')
    }
  },
  { immediate: true }
)

watch(
  () => route.params.chapterId,
  () => {
    videoControlsVisible.value = false
  }
)

function goBack() {
  router.push('/app/learn')
}

async function playHeroVideo() {
  videoControlsVisible.value = true
  await nextTick()
  if (heroVideoRef.value) {
    heroVideoRef.value.play().catch(() => {})
  }
}

function handlePrimaryAction() {
  if (!chapter.value) return

  if (!isDone.value) {
    store.markChapter(chapter.value.id, true)
    return
  }

  if (canGoNext.value && nextChapter.value) {
    router.push(`/app/learn/${nextChapter.value.id}`)
  }
}
</script>

<style scoped>
.chapter-shell {
  min-height: 100vh;
  max-width: 560px;
  margin: 0 auto;
  background: #f2f4f7;
  padding-bottom: calc(92px + env(safe-area-inset-bottom));
  box-shadow: 0 0 0 1px rgba(210, 224, 236, 0.5);
}

.hero {
  position: relative;
}

.hero-video {
  width: 100%;
  height: min(52vh, 390px);
  border: none;
  border-radius: 0;
  object-fit: cover;
  background: #0f1114;
}

.hero-actions {
  position: absolute;
  left: 12px;
  right: 12px;
  top: 12px;
  display: flex;
  justify-content: space-between;
  z-index: 2;
}

.circle-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.92);
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(9, 19, 27, 0.18);
}

.icon-back {
  width: 10px;
  height: 10px;
  border-left: 2px solid #1b2e40;
  border-bottom: 2px solid #1b2e40;
  transform: rotate(45deg);
  margin-left: 3px;
}

.icon-bookmark {
  width: 11px;
  height: 14px;
  border: 2px solid #1b2e40;
  border-bottom: none;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 75%, 0 100%);
}

.play-btn {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 86px;
  height: 86px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.93);
  box-shadow: 0 20px 42px rgba(6, 16, 24, 0.3);
  display: grid;
  place-items: center;
  cursor: pointer;
}

.play-triangle {
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-bottom: 10px solid transparent;
  border-left: 17px solid #0f6fad;
  margin-left: 5px;
}

.chapter-page {
  padding-top: 14px;
  padding-bottom: 24px;
}

.meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
  color: #546879;
}

.meta-row span + span::before {
  content: '·';
  margin-right: 8px;
}

h1 {
  margin: 14px 0 0;
  font-size: 38px;
  line-height: 1.18;
  letter-spacing: 0.2px;
  color: #101f2d;
}

.trainer-row {
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.trainer-avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #dce9f5;
  color: #18324a;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
}

.trainer-name {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #13283b;
}

.trainer-role {
  margin: 4px 0 0;
  font-size: 12px;
  color: #5b6d7d;
}

.content-section {
  margin-top: 18px;
}

.content-section p {
  margin: 0 0 12px;
  font-size: 16px;
  line-height: 1.95;
  color: #1c3144;
}

.content-section p:last-child {
  margin-bottom: 0;
}

.core-card {
  margin-top: 20px;
  border: 1px solid #e4e8ed;
  border-left: 3px solid #caa432;
  border-radius: 14px;
  padding: 16px;
  background: #f9f9fa;
}

.core-card h2 {
  margin: 0;
  font-size: 20px;
  line-height: 1.25;
  color: #14293d;
}

.core-card p {
  margin: 10px 0 0;
  font-size: 15px;
  line-height: 1.84;
  color: #1f3549;
}

.figure-block {
  margin: 22px 0 0;
}

.figure-block img {
  border-radius: 14px;
}

.figure-block figcaption {
  margin-top: 10px;
  text-align: center;
  font-size: 12px;
  color: #667988;
}

.content-section h3 {
  margin: 22px 0 10px;
  font-size: 34px;
  line-height: 1.2;
  color: #111f2f;
}

.cta-wrap {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: 0;
  width: 100%;
  max-width: 560px;
  padding: 12px 14px calc(12px + env(safe-area-inset-bottom));
  background: rgba(243, 244, 246, 0.96);
  border-top: 1px solid #dde2e7;
  backdrop-filter: blur(6px);
}

.cta-btn {
  width: 100%;
  border: none;
  border-radius: 999px;
  background: linear-gradient(90deg, #c8a127, #d8b236);
  color: #1f1f1f;
  font-size: 17px;
  font-weight: 700;
  padding: 14px 18px;
  cursor: pointer;
}

.cta-btn:disabled {
  background: #d6d9de;
  color: #6d7782;
  cursor: not-allowed;
}

@media (max-width: 420px) {
  h1 {
    font-size: 30px;
  }

  .trainer-name {
    font-size: 17px;
  }

  .content-section p,
  .core-card p {
    font-size: 15px;
  }

  .content-section h3 {
    font-size: 30px;
  }
}
</style>

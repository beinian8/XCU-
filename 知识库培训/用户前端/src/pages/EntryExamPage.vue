<template>
  <div class="page exam-page">
    <section class="exam-head">
      <div class="head-row">
        <span class="pill brand">入学考试</span>
        <span class="question-counter">{{ currentIndex + 1 }}/{{ questions.length }}</span>
      </div>
      <h1>假发工人上岗能力测评</h1>
      <p>单题作答，系统将根据结果推荐岗位学习路径。</p>

      <div class="progress-track">
        <div class="progress-fill" :style="{ width: `${stepProgress}%` }"></div>
      </div>

      <div class="meta-row">
        <span>已作答 {{ answeredCount }} / {{ questions.length }}</span>
        <span>建议时长 15 分钟</span>
      </div>
    </section>

    <section v-if="!submitted" class="card question-card">
      <p class="question-no">题目 {{ currentQuestion.id }}</p>
      <h2>{{ currentQuestion.question }}</h2>

      <button
        v-for="option in currentQuestion.options"
        :key="option"
        class="option-row"
        :class="{ active: answers[currentQuestion.id] === option }"
        @click="selectOption(option)"
      >
        <span class="option-dot"></span>
        <span class="option-text">{{ option }}</span>
      </button>

      <div class="action-row">
        <button class="btn secondary" :disabled="currentIndex === 0" @click="prevQuestion">上一题</button>
        <button v-if="!isLastQuestion" class="btn primary" :disabled="!currentAnswered" @click="nextQuestion">
          下一题
        </button>
        <button v-else class="btn primary" :disabled="!canSubmit" @click="submit">提交考试</button>
      </div>
    </section>

    <section class="card result-card" v-else>
      <span class="pill ok">得分 {{ score }}/{{ questions.length }}</span>
      <h2>测评完成</h2>
      <p>成绩已归档，可进入岗位选择并生成专属学习计划。</p>
      <button class="btn primary" @click="goPostSelect">进入岗位选择</button>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { examQuestions } from '../data/mock'
import { useAppStore } from '../store/appStore'

const router = useRouter()
const store = useAppStore()
const questions = examQuestions
const answers = reactive({})
const submitted = ref(false)
const score = ref(0)
const currentIndex = ref(0)

const currentQuestion = computed(() => questions[currentIndex.value])
const answeredCount = computed(() => Object.values(answers).filter(Boolean).length)
const stepProgress = computed(() => Math.round(((currentIndex.value + 1) / questions.length) * 100))
const currentAnswered = computed(() => Boolean(answers[currentQuestion.value.id]))
const isLastQuestion = computed(() => currentIndex.value === questions.length - 1)
const canSubmit = computed(() => answeredCount.value === questions.length)

function selectOption(option) {
  answers[currentQuestion.value.id] = option
}

function prevQuestion() {
  if (currentIndex.value > 0) currentIndex.value -= 1
}

function nextQuestion() {
  if (!currentAnswered.value || isLastQuestion.value) return
  currentIndex.value += 1
}

function submit() {
  score.value = questions.reduce((sum, q) => (answers[q.id] === q.answer ? sum + 1 : sum), 0)
  submitted.value = true
  store.submitExam(score.value, questions.length)
}

function goPostSelect() {
  router.push('/post-select')
}
</script>

<style scoped>
.exam-page {
  padding-top: 16px;
}

.exam-head {
  padding: 18px;
  border: 1px solid #d5e3ef;
  border-radius: 20px;
  background:
    radial-gradient(circle at 92% 8%, rgba(114, 186, 231, 0.2), transparent 30%),
    linear-gradient(150deg, #ffffff, #f6fafd 76%);
  box-shadow: var(--shadow-md);
}

.head-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.question-counter {
  font-size: 12px;
  font-weight: 700;
  color: #5a758c;
}

h1 {
  margin: 10px 0 0;
  font-size: 27px;
  line-height: 1.2;
  color: #112435;
}

.exam-head p {
  margin: 10px 0 0;
  color: #5c7487;
  font-size: 13px;
  line-height: 1.6;
}

.progress-track {
  height: 8px;
  margin-top: 14px;
  border-radius: 999px;
  background: #dfe9f3;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #0f6fad, #4ca5dc);
  transition: width 0.28s ease;
}

.meta-row {
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: #688196;
}

.question-card {
  margin-top: 12px;
  border-radius: 18px;
  border: 1px solid #d5e2ee;
}

.question-no {
  margin: 0;
  font-size: 12px;
  font-weight: 700;
  color: #486b87;
}

.question-card h2 {
  margin: 10px 0 0;
  font-size: 22px;
  line-height: 1.4;
}

.option-row {
  margin-top: 9px;
  width: 100%;
  border: 1px solid #d6e3ef;
  border-radius: 12px;
  background: #fff;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  cursor: pointer;
  text-align: left;
  transition: all 0.18s ease;
}

.option-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #90aac0;
}

.option-text {
  font-size: 14px;
  line-height: 1.5;
  color: #173148;
}

.option-row.active {
  border-color: #86bde1;
  background: #eef7ff;
  box-shadow: 0 10px 22px rgba(13, 99, 155, 0.11);
}

.option-row.active .option-dot {
  border-color: #0f6fad;
  background: radial-gradient(circle at center, #0f6fad 0 58%, #eef7ff 59%);
}

.action-row {
  margin-top: 14px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.result-card {
  margin-top: 12px;
  border-radius: 18px;
  border: 1px solid #cae9d8;
  background: linear-gradient(170deg, #ffffff, #f4fcf8 88%);
}

.result-card h2 {
  margin: 11px 0 0;
  font-size: 24px;
}

.result-card p {
  margin: 10px 0 14px;
  color: #4e6a80;
  font-size: 14px;
  line-height: 1.65;
}

@media (max-width: 420px) {
  h1 {
    font-size: 24px;
  }

  .question-card h2,
  .result-card h2 {
    font-size: 20px;
  }
}
</style>

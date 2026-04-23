<template>
  <div class="page qa-page">
    <header class="qa-header">
      <div class="mode-switch">
        <button
          v-for="item in modes"
          :key="item.key"
          class="mode-btn"
          :class="{ active: mode === item.key }"
          @click="mode = item.key"
        >
          <span class="mode-dot"></span>
          <span>{{ item.label }}</span>
        </button>
      </div>
    </header>

    <main class="chat-list">
      <article v-for="item in history" :key="item.id" class="chat-item">
        <section class="bubble user">
          <p>{{ item.question }}</p>
        </section>

        <div class="ai-head">
          <span class="ai-mark"></span>
          <strong>丝路智匠 AI</strong>
          <span class="mode-tag">{{ modeLabelMap[item.mode] }}</span>
        </div>

        <section class="bubble ai">
          <p class="answer-text" v-html="formatAnswer(item.answer)"></p>

          <div class="cite">
            <span>引用来源：{{ item.doc.title }}</span>
          </div>

          <div class="media-row">
            <a class="media-card" :href="item.doc.relatedVideo" target="_blank" rel="noreferrer">
              <img src="https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=1200&q=80" alt="相关视频" />
              <div class="media-foot">
                <span>教学视频</span>
                <span>03:45</span>
              </div>
            </a>

            <a class="media-card" :href="item.doc.relatedImage" target="_blank" rel="noreferrer">
              <img :src="item.doc.relatedImage" alt="相关图片" />
              <div class="media-foot">
                <span>相关图片</span>
                <span>查看</span>
              </div>
            </a>
          </div>

          <div class="ops-row">
            <button type="button">有帮助</button>
            <button type="button">无帮助</button>
            <button type="button" @click="copyText(item.answer)">复制</button>
          </div>
        </section>
      </article>

      <section class="typing" v-if="isThinking">
        <div class="typing-dots">
          <span></span><span></span><span></span>
        </div>
        <p>丝路智匠 AI 正在生成回答</p>
      </section>
    </main>

    <footer class="input-wrap">
      <button class="tool-btn" type="button">附件</button>
      <textarea
        v-model.trim="question"
        rows="1"
        placeholder="向 AI 询问问题"
        @keydown.enter.exact.prevent="ask"
      ></textarea>
      <button class="tool-btn" type="button">语音</button>
      <button class="send-btn" :disabled="!question || isThinking" @click="ask">发送</button>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { knowledgeDocs, qaTemplates } from '../data/mock'

const question = ref('')
const history = ref([])
const isThinking = ref(false)
const mode = ref('think')

const modes = [
  { key: 'fast', label: '快速' },
  { key: 'think', label: '思考' },
  { key: 'expert', label: '专家' }
]

const modeLabelMap = {
  fast: '快速模式',
  think: '思考模式',
  expert: '专家模式'
}

function matchDoc(text) {
  const lower = text.toLowerCase()
  const found = knowledgeDocs.find((doc) => doc.tags.some((tag) => lower.includes(tag.toLowerCase())))
  return found || knowledgeDocs[0]
}

function buildAnswer(base, selectedMode) {
  if (selectedMode === 'fast') {
    return `结论：${base}\n\n建议先执行关键步骤，再做结果复核。`
  }

  if (selectedMode === 'expert') {
    return `专业建议：${base}\n\n执行顺序：\n1. 按 SOP 完成基线处理；\n2. 对边缘区域做局部微调并记录参数；\n3. 复检自然度、牢固度和舒适度。\n\n如出现批量异常，先隔离批次并上报。`
  }

  return `分析结果：${base}\n\n建议先定位主因，再做小范围验证，确认后再全量处理。`
}

async function ask() {
  if (!question.value || isThinking.value) return

  const askText = question.value
  question.value = ''
  isThinking.value = true

  const doc = matchDoc(askText)
  const base = qaTemplates[doc.id] || '已匹配到知识库相关章节，请按标准流程执行。'
  await new Promise((resolve) => setTimeout(resolve, mode.value === 'fast' ? 500 : 1000))

  history.value.unshift({
    id: `${Date.now()}-${Math.random()}`,
    mode: mode.value,
    question: askText,
    answer: buildAnswer(base, mode.value),
    doc
  })

  isThinking.value = false
}

function formatAnswer(text) {
  return text.replace(/\n/g, '<br/>')
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch (error) {
    // ignore copy failure on unsupported environments
  }
}
</script>

<style scoped>
.qa-page {
  padding-top: 12px;
  padding-bottom: 176px;
}

.qa-header {
  position: sticky;
  top: 8px;
  z-index: 3;
  margin-bottom: 10px;
}

.mode-switch {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 6px;
  border-radius: 14px;
  border: 1px solid #d6e4ef;
  background: rgba(246, 251, 255, 0.92);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-sm);
}

.mode-btn {
  border: none;
  background: transparent;
  border-radius: 10px;
  padding: 10px 6px;
  font-size: 15px;
  font-weight: 700;
  color: #2f4a5f;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.mode-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #93acc0;
}

.mode-btn.active {
  color: #0f6fad;
  background: linear-gradient(180deg, #eef7ff, #e3f2ff);
}

.mode-btn.active .mode-dot {
  background: #0f6fad;
}

.chat-list {
  display: grid;
  gap: 14px;
}

.chat-item {
  display: grid;
  gap: 10px;
  align-items: start;
}

.bubble {
  border-radius: 16px;
  padding: 14px;
  max-width: 92%;
}

.bubble.user {
  justify-self: end;
  margin-left: auto;
  background: #e9eff5;
  border: 1px solid #d6e3ee;
  text-align: right;
}

.bubble.user p {
  margin: 0;
  font-size: 15px;
  color: #153047;
  line-height: 1.75;
  text-align: right;
}

.ai-head {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
}

.ai-mark {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid #c4dcef;
  background: linear-gradient(160deg, #f0f8ff, #dfedfb);
}

.mode-tag {
  margin-left: auto;
  font-size: 12px;
  color: #4d697f;
  background: #edf4fa;
  border: 1px solid #d6e4ee;
  border-radius: 999px;
  padding: 4px 9px;
}

.bubble.ai {
  justify-self: start;
  margin-right: auto;
  border: 1px solid #d9e6f1;
  background: #fff;
  box-shadow: var(--shadow-sm);
}

.answer-text {
  margin: 0;
  color: #19344a;
  line-height: 1.8;
  font-size: 15px;
}

.cite {
  margin-top: 10px;
}

.cite span {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  border: 1px solid #d7e5f1;
  background: #f2f8fd;
  padding: 6px 11px;
  color: #3b5870;
  font-size: 12px;
  font-weight: 600;
}

.media-row {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.media-card {
  border: 1px solid #d9e6f1;
  border-radius: 12px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  background: #fff;
}

.media-card img {
  height: 90px;
  border-radius: 0;
  border: none;
}

.media-foot {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #3a566d;
  padding: 8px;
}

.ops-row {
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.ops-row button {
  border: 1px solid #dbe6ef;
  background: #fff;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 12px;
  color: #37546b;
  font-weight: 700;
  cursor: pointer;
}

.typing {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 12px;
  border: 1px solid #d9e5f0;
  background: #fff;
  padding: 10px 12px;
}

.typing-dots {
  display: inline-flex;
  gap: 4px;
}

.typing-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--brand);
  animation: pulse 0.9s infinite alternate;
}

.typing-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

.typing p {
  margin: 0;
  font-size: 13px;
  color: #4c667c;
}

.input-wrap {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  bottom: calc(76px + env(safe-area-inset-bottom));
  width: calc(100% - 28px);
  max-width: 532px;
  border: 1px solid #d7e3ed;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-md);
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 8px;
  align-items: center;
  padding: 8px;
}

textarea {
  border: none;
  padding: 8px 2px;
  resize: none;
  background: transparent;
}

textarea:focus {
  outline: none;
}

.tool-btn,
.send-btn {
  min-width: 45px;
  height: 34px;
  border-radius: 10px;
  border: none;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.tool-btn {
  background: #edf4fa;
  color: #39556d;
}

.send-btn {
  background: linear-gradient(95deg, #0f6fad, #2f95d5);
  color: #fff;
  padding: 0 10px;
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@keyframes pulse {
  from {
    transform: translateY(0);
    opacity: 0.75;
  }

  to {
    transform: translateY(-2px);
    opacity: 1;
  }
}

@media (max-width: 420px) {
  .mode-btn {
    font-size: 14px;
  }

  .bubble {
    max-width: 95%;
  }

  .answer-text,
  .bubble.user p {
    font-size: 14px;
  }
}
</style>

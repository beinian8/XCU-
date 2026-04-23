import { computed, reactive } from 'vue'
import { learningPaths, posts } from '../data/mock'

const STORAGE_KEY = 'wig_worker_h5_state'

const defaultState = {
  user: {
    name: '李玉航',
    employeeId: 'WG-2026-018'
  },
  onboarding: {
    examCompleted: false,
    score: 0,
    total: 0,
    postId: '',
    finishedAt: ''
  },
  progress: {}
}

function applyProgressBaseline(plan, progressMap) {
  if (!plan || !plan.chapters.length) return progressMap

  const doneCount = plan.chapters.filter((chapter) => Boolean(progressMap[chapter.id])).length
  const targetDone = Math.min(plan.chapters.length, Math.max(3, Math.round(plan.chapters.length * 0.22)))
  if (doneCount >= targetDone) return progressMap

  let seeded = 0
  plan.chapters.forEach((chapter) => {
    if (doneCount + seeded >= targetDone) return
    if (progressMap[chapter.id]) return
    progressMap[chapter.id] = true
    seeded += 1
  })

  return progressMap
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return structuredClone(defaultState)

  try {
    const parsed = JSON.parse(raw)
    const merged = {
      ...structuredClone(defaultState),
      ...parsed,
      user: {
        ...structuredClone(defaultState).user,
        ...(parsed.user || {}),
        // Keep latest branding requirement stable even with old local cache.
        name: defaultState.user.name
      },
      onboarding: {
        ...structuredClone(defaultState).onboarding,
        ...(parsed.onboarding || {})
      },
      progress: {
        ...(parsed.progress || {})
      }
    }

    const seeded = ensureProgressSeed(merged)
    return seeded
  } catch (error) {
    return structuredClone(defaultState)
  }
}

function ensureProgressSeed(currentState) {
  const postId = currentState.onboarding.postId
  const plan = learningPaths[postId]
  if (!plan) return currentState

  applyProgressBaseline(plan, currentState.progress)

  return currentState
}

const state = reactive(loadState())

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function submitExam(score, total) {
  state.onboarding.examCompleted = true
  state.onboarding.score = score
  state.onboarding.total = total
  state.onboarding.finishedAt = new Date().toISOString()
  persist()
}

function choosePost(postId) {
  state.onboarding.postId = postId
  const plan = learningPaths[postId]
  if (plan) {
    const nextProgress = {}
    plan.chapters.forEach((chapter) => {
      nextProgress[chapter.id] = Boolean(state.progress[chapter.id])
    })

    // Keep visible progress baseline in the training path for new or migrated users.
    applyProgressBaseline(plan, nextProgress)
    state.progress = nextProgress
  }
  persist()
}

function markChapter(chapterId, done) {
  state.progress[chapterId] = done
  persist()
}

function resetAll() {
  Object.assign(state, structuredClone(defaultState))
  persist()
}

const selectedPost = computed(() => posts.find((item) => item.id === state.onboarding.postId) || null)
const currentPath = computed(() => {
  if (!state.onboarding.postId) return null
  return learningPaths[state.onboarding.postId] || null
})
const progressRate = computed(() => {
  if (!currentPath.value) return 0
  const total = currentPath.value.chapters.length
  if (!total) return 0
  const done = currentPath.value.chapters.filter((chapter) => state.progress[chapter.id]).length
  return Math.round((done / total) * 100)
})

export function useAppStore() {
  return {
    state,
    submitExam,
    choosePost,
    markChapter,
    resetAll,
    selectedPost,
    currentPath,
    progressRate
  }
}

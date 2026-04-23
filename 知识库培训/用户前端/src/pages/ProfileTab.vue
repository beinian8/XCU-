<template>
  <div class="page profile-page" v-if="path">
    <section class="profile-hero">
      <div class="identity">
        <div class="avatar">{{ displayInitial }}</div>
        <div>
          <h1>{{ store.state.user.name }}</h1>
          <p>工号 {{ store.state.user.employeeId }}</p>
          <p>{{ platformName }}</p>
        </div>
      </div>

      <div class="hero-side">
        <p>岗位</p>
        <strong>{{ post?.name }}</strong>
        <span>完成度 {{ store.progressRate.value }}%</span>
      </div>
    </section>

    <section class="card metrics-card">
      <div class="metric-item">
        <strong>{{ displayTotalChapters }}</strong>
        <span>总章节</span>
      </div>
      <div class="metric-item">
        <strong>{{ displayDoneChapters }}</strong>
        <span>已完成</span>
      </div>
      <div class="metric-item">
        <strong>{{ displayTrainingDays }}</strong>
        <span>训练天数</span>
      </div>
      <div class="metric-item">
        <strong>{{ displayLearnedChapterCount }}</strong>
        <span>累计学习章节数</span>
      </div>
    </section>

    <section class="card setting-card" v-for="group in settingGroups" :key="group.key">
      <div class="group-head">
        <h2>{{ group.title }}</h2>
        <span>{{ group.sub }}</span>
      </div>

      <div class="setting-row" v-for="item in group.items" :key="item.key">
        <div class="row-main">
          <p class="row-title">{{ item.label }}</p>
          <p class="row-desc">{{ item.desc }}</p>
        </div>

        <button
          v-if="item.type === 'switch'"
          class="switch"
          :class="{ on: settings[item.key] }"
          type="button"
          :aria-pressed="settings[item.key]"
          @click="toggleSetting(item.key)"
        >
          <span></span>
        </button>

        <button v-else class="row-action" type="button">管理</button>
      </div>
    </section>

    <section class="card danger-card">
      <h2>学习数据重置</h2>
      <p>将清空当前考试结果、岗位选择和学习进度，并返回入学考试。</p>
      <button class="btn secondary" @click="reset">重新参加入学考试</button>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/appStore'

const router = useRouter()
const store = useAppStore()
const path = store.currentPath
const post = store.selectedPost
const platformName = '丝路智匠-智库平台'

const settings = reactive({
  dailyReminder: true,
  abnormalAlert: true,
  weeklySummary: false,
  autoPlay: false,
  wifiOnly: true,
  highContrastText: false
})

const settingGroups = [
  {
    key: 'notice',
    title: '通知与提醒',
    sub: '生产节奏同步',
    items: [
      { key: 'dailyReminder', type: 'switch', label: '每日学习提醒', desc: '每日固定时间推送学习计划' },
      { key: 'abnormalAlert', type: 'switch', label: '工位异常预警', desc: '检测到关键异常时实时提醒' },
      { key: 'weeklySummary', type: 'switch', label: '周学习简报', desc: '每周汇总学习与完成情况' }
    ]
  },
  {
    key: 'study',
    title: '学习与播放',
    sub: '学习体验优化',
    items: [
      { key: 'autoPlay', type: 'switch', label: '自动播放下一节', desc: '当前视频结束后自动进入下一节' },
      { key: 'wifiOnly', type: 'switch', label: '仅在 Wi-Fi 下播放', desc: '减少移动网络数据消耗' },
      { key: 'highContrastText', type: 'switch', label: '高对比度文本', desc: '增强长文档阅读清晰度' }
    ]
  },
  {
    key: 'account',
    title: '账号与安全',
    sub: '账号管理',
    items: [
      { key: 'device', type: 'action', label: '设备管理', desc: '查看最近登录设备与会话状态' },
      { key: 'privacy', type: 'action', label: '隐私设置', desc: '管理个人资料与可见范围' },
      { key: 'cache', type: 'action', label: '缓存管理', desc: '清理本地缓存与离线资源' }
    ]
  }
]

const displayInitial = computed(() => store.state.user.name.slice(0, 1))

const doneCount = computed(() => {
  if (!path.value) return 0
  return path.value.chapters.filter((chapter) => store.state.progress[chapter.id]).length
})

const trainingDays = computed(() => {
  if (!store.state.onboarding.finishedAt) return 0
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
  const started = doneCount.value + (doneCount.value < path.value.chapters.length ? 1 : 0)
  return Math.min(path.value.chapters.length, started)
})

function toggleSetting(key) {
  settings[key] = !settings[key]
}

function reset() {
  store.resetAll()
  router.push('/exam')
}
</script>

<style scoped>
.profile-page {
  padding-top: 14px;
}

.profile-hero {
  border: 1px solid #d6e5f1;
  border-radius: 20px;
  padding: 16px;
  background:
    radial-gradient(circle at 90% 0%, rgba(115, 185, 230, 0.22), transparent 36%),
    linear-gradient(145deg, #ffffff, #f6f9fd);
  box-shadow: 0 16px 32px rgba(9, 45, 73, 0.1);
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.identity {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 800;
  color: #18517b;
  background: #dff0ff;
  border: 1px solid #b8d9f1;
}

h1 {
  margin: 0;
  font-size: 24px;
  line-height: 1.1;
  color: #132537;
}

.identity p {
  margin: 6px 0 0;
  font-size: 12px;
  color: #5b7388;
}

.hero-side {
  min-width: 110px;
  text-align: right;
}

.hero-side p {
  margin: 2px 0 0;
  font-size: 12px;
  color: #5e778b;
}

.hero-side strong {
  margin-top: 6px;
  display: block;
  font-size: 18px;
  color: #0f3b5e;
}

.hero-side span {
  margin-top: 8px;
  display: inline-block;
  font-size: 12px;
  color: #0f6fad;
  background: #e5f2ff;
  border-radius: 999px;
  padding: 4px 9px;
}

.metrics-card {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  border-radius: 16px;
}

.metric-item {
  border: 1px solid #d7e3ee;
  border-radius: 12px;
  padding: 10px 8px;
  background: #f9fcff;
}

.metric-item strong {
  display: block;
  font-size: 18px;
  line-height: 1;
  color: #123652;
}

.metric-item span {
  margin-top: 5px;
  display: block;
  font-size: 11px;
  color: #5f7689;
}

.setting-card {
  margin-top: 12px;
  border-radius: 18px;
}

.group-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.group-head h2 {
  margin: 0;
  font-size: 17px;
}

.group-head span {
  font-size: 12px;
  color: #667d8f;
}

.setting-row {
  margin-top: 10px;
  border: 1px solid #dde7f1;
  border-radius: 12px;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.row-main {
  min-width: 0;
}

.row-title {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: #162e43;
}

.row-desc {
  margin: 5px 0 0;
  font-size: 12px;
  color: #61798d;
  line-height: 1.45;
}

.switch {
  width: 48px;
  height: 28px;
  border-radius: 999px;
  border: none;
  background: #d7e2ec;
  padding: 3px;
  display: flex;
  align-items: center;
  transition: all 0.22s ease;
  cursor: pointer;
}

.switch span {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 8px rgba(7, 24, 38, 0.2);
  transition: all 0.22s ease;
}

.switch.on {
  background: #0f6fad;
}

.switch.on span {
  transform: translateX(20px);
}

.row-action {
  border: none;
  border-radius: 999px;
  background: #eef4f9;
  color: #2f536d;
  font-size: 12px;
  font-weight: 700;
  padding: 8px 12px;
  cursor: pointer;
}

.danger-card {
  margin-top: 12px;
  border-radius: 18px;
  border: 1px solid #ead8d8;
  background: linear-gradient(180deg, #fff, #fff8f8);
}

.danger-card h2 {
  margin: 0;
  font-size: 17px;
  color: #7b2e2e;
}

.danger-card p {
  margin: 8px 0 12px;
  color: #704747;
  font-size: 13px;
  line-height: 1.6;
}

@media (max-width: 420px) {
  .profile-hero {
    flex-direction: column;
  }

  .hero-side {
    text-align: left;
  }

  .metrics-card {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

}
</style>

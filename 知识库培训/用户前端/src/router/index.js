import { createRouter, createWebHistory } from 'vue-router'
import EntryExamPage from '../pages/EntryExamPage.vue'
import PostSelectPage from '../pages/PostSelectPage.vue'
import LearningPathPage from '../pages/LearningPathPage.vue'
import MainLayout from '../layouts/MainLayout.vue'
import HomeTab from '../pages/HomeTab.vue'
import LearnTab from '../pages/LearnTab.vue'
import LearnChapterPage from '../pages/LearnChapterPage.vue'
import QATab from '../pages/QATab.vue'
import ProfileTab from '../pages/ProfileTab.vue'
import { useAppStore } from '../store/appStore'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/exam'
    },
    {
      path: '/exam',
      name: 'exam',
      component: EntryExamPage
    },
    {
      path: '/post-select',
      name: 'post-select',
      component: PostSelectPage
    },
    {
      path: '/learning-path',
      name: 'learning-path',
      component: LearningPathPage
    },
    {
      path: '/app',
      component: MainLayout,
      redirect: '/app/home',
      children: [
        {
          path: 'home',
          name: 'home',
          component: HomeTab
        },
        {
          path: 'learn',
          name: 'learn',
          component: LearnTab
        },
        {
          path: 'learn/:chapterId',
          name: 'learn-chapter',
          component: LearnChapterPage,
          meta: { hideTabBar: true }
        },
        {
          path: 'qa',
          name: 'qa',
          component: QATab
        },
        {
          path: 'profile',
          name: 'profile',
          component: ProfileTab
        }
      ]
    }
  ]
})

router.beforeEach((to) => {
  const store = useAppStore()
  const doneExam = store.state.onboarding.examCompleted
  const selectedPost = store.state.onboarding.postId

  if (to.path.startsWith('/app') && (!doneExam || !selectedPost)) {
    return '/exam'
  }

  if (to.path === '/post-select' && !doneExam) {
    return '/exam'
  }

  if (to.path === '/learning-path' && !selectedPost) {
    return '/post-select'
  }

  return true
})

export default router

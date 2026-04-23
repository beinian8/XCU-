import { createRouter, createWebHistory } from 'vue-router'
import DashboardPage from '../pages/DashboardPage.vue'
import GrabHallPage from '../pages/GrabHallPage.vue'
import AnnotationWorkbenchPage from '../pages/AnnotationWorkbenchPage.vue'
import QualityReviewPage from '../pages/QualityReviewPage.vue'
import ProfilePage from '../pages/ProfilePage.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardPage,
    meta: { title: '任务管理与仪表盘' }
  },
  {
    path: '/grab-hall',
    name: 'grabHall',
    component: GrabHallPage,
    meta: { title: '抢单大厅' }
  },
  {
    path: '/annotation-workbench',
    name: 'annotationWorkbench',
    component: AnnotationWorkbenchPage,
    meta: { title: '标注工作台' }
  },
  {
    path: '/quality-review',
    name: 'qualityReview',
    component: QualityReviewPage,
    meta: { title: '质量审核工作台' }
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfilePage,
    meta: { title: '个人信息' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

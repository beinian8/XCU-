import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '../layout/AdminLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import DocumentCenterView from '../views/DocumentCenterView.vue'
import UserPortraitView from '../views/UserPortraitView.vue'
import NotFoundView from '../views/NotFoundView.vue'

import TenantGovernancePage from '../views/modules/TenantGovernancePage.vue'
import AdminUsersPage from '../views/modules/AdminUsersPage.vue'
import RolePolicyPage from '../views/modules/RolePolicyPage.vue'
import KnowledgeBasePage from '../views/modules/KnowledgeBasePage.vue'
import DocumentPipelinePage from '../views/modules/DocumentPipelinePage.vue'
import ChunkAndMetadataPage from '../views/modules/ChunkAndMetadataPage.vue'
import ConnectorsPage from '../views/modules/ConnectorsPage.vue'
import ModelRegistryPage from '../views/modules/ModelRegistryPage.vue'
import RetrievalStrategyPage from '../views/modules/RetrievalStrategyPage.vue'
import PromptCenterPage from '../views/modules/PromptCenterPage.vue'
import BotStudioPage from '../views/modules/BotStudioPage.vue'
import ConversationOpsPage from '../views/modules/ConversationOpsPage.vue'
import FeedbackLoopPage from '../views/modules/FeedbackLoopPage.vue'
import EvaluationLabPage from '../views/modules/EvaluationLabPage.vue'
import SafetyGuardrailPage from '../views/modules/SafetyGuardrailPage.vue'
import ApiWebhookPage from '../views/modules/ApiWebhookPage.vue'
import MonitorAlertPage from '../views/modules/MonitorAlertPage.vue'
import QuotaBillingPage from '../views/modules/QuotaBillingPage.vue'
import AuditCenterPage from '../views/modules/AuditCenterPage.vue'
import ReleaseLifecyclePage from '../views/modules/ReleaseLifecyclePage.vue'

const moduleRoutes = [
  { path: 'modules/tenant-governance', name: 'module-tenant-governance', component: TenantGovernancePage },
  { path: 'modules/admin-users', name: 'module-admin-users', component: AdminUsersPage },
  { path: 'modules/role-policy', name: 'module-role-policy', component: RolePolicyPage },
  { path: 'modules/knowledge-base', name: 'module-knowledge-base', component: KnowledgeBasePage },
  { path: 'modules/document-pipeline', name: 'module-document-pipeline', component: DocumentPipelinePage },
  { path: 'modules/chunk-and-metadata', name: 'module-chunk-and-metadata', component: ChunkAndMetadataPage },
  { path: 'modules/connectors', name: 'module-connectors', component: ConnectorsPage },
  { path: 'modules/model-registry', name: 'module-model-registry', component: ModelRegistryPage },
  { path: 'modules/retrieval-strategy', name: 'module-retrieval-strategy', component: RetrievalStrategyPage },
  { path: 'modules/prompt-center', name: 'module-prompt-center', component: PromptCenterPage },
  { path: 'modules/bot-studio', name: 'module-bot-studio', component: BotStudioPage },
  { path: 'modules/conversation-ops', name: 'module-conversation-ops', component: ConversationOpsPage },
  { path: 'modules/feedback-loop', name: 'module-feedback-loop', component: FeedbackLoopPage },
  { path: 'modules/evaluation-lab', name: 'module-evaluation-lab', component: EvaluationLabPage },
  { path: 'modules/safety-guardrail', name: 'module-safety-guardrail', component: SafetyGuardrailPage },
  { path: 'modules/api-webhook', name: 'module-api-webhook', component: ApiWebhookPage },
  { path: 'modules/monitor-alert', name: 'module-monitor-alert', component: MonitorAlertPage },
  { path: 'modules/quota-billing', name: 'module-quota-billing', component: QuotaBillingPage },
  { path: 'modules/audit-center', name: 'module-audit-center', component: AuditCenterPage },
  { path: 'modules/release-lifecycle', name: 'module-release-lifecycle', component: ReleaseLifecyclePage }
]

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: AdminLayout,
      children: [
        { path: '', redirect: '/dashboard' },
        { path: 'dashboard', name: 'dashboard', component: DashboardView },
        { path: 'documents', name: 'documents', component: DocumentCenterView },
        { path: 'user-portrait', name: 'user-portrait', component: UserPortraitView },
        ...moduleRoutes,
        { path: 'module/:id', redirect: (to) => `/modules/${to.params.id}` }
      ]
    },
    { path: '/:pathMatch(.*)*', name: '404', component: NotFoundView }
  ]
})

export default router

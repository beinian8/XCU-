const kpi = (label, value, delta) => ({ label, value, delta })
const row = (name, status, owner, priority, updated, note) => ({
  name,
  status,
  owner,
  priority,
  updated,
  note
})
const setting = (key, value, type, description) => ({
  key,
  value,
  type,
  description
})
const event = (time, severity, message) => ({ time, severity, message })

export const adminData = {
  workspace: {
    name: '丝路智匠平台',
    tenant: '全局租户',
    region: '华东生产区',
    version: 'v2.8.4'
  },
  summary: [
    kpi('知识库总数', '128', '+9.4%'),
    kpi('今日 AI 问答量', '230 万', '+14.1%'),
    kpi('回答准确率', '92.8%', '+1.2%'),
    kpi('平均响应时延', '782ms', '-8.6%'),
    kpi('安全拦截率', '3.7%', '+0.5%'),
    kpi('平台可用性 SLA', '99.96%', '+0.08%')
  ],
  alerts: [
    { severity: 'critical', title: '发制品企业专线问答时延突增', owner: 'SRE 值班', time: '2026-04-19 11:30' },
    { severity: 'high', title: '提示词越狱攻击趋势上升', owner: '安全运营', time: '2026-04-19 10:45' },
    { severity: 'medium', title: '连接器访问令牌将在 48 小时后过期', owner: '平台团队', time: '2026-04-19 09:56' },
    { severity: 'low', title: '配额套餐迁移待审批', owner: '财务运营', time: '2026-04-19 09:20' }
  ],
  todo: [
    { item: '审批新租户开通申请', owner: '超级管理员', due: '今天' },
    { item: '执行检索回归基准任务', owner: '测试负责人', due: '今天' },
    { item: '复核被拦截高风险对话样本', owner: '安全运营', due: '明天' },
    { item: '轮换 API 签名密钥', owner: '安全管理员', due: '明天' }
  ],
  activities: [
    { time: '2026-04-19 11:44', actor: '陈亮', action: '发布 Prompt 模板 v31', outcome: '成功' },
    { time: '2026-04-19 11:36', actor: '诺拉', action: '暂停连接器：发制品渠道 CRM', outcome: '成功' },
    { time: '2026-04-19 11:25', actor: 'SRE 机器人', action: '检索服务自动扩容至 22 个实例', outcome: '成功' },
    { time: '2026-04-19 11:16', actor: '运维管理员', action: '拒绝知识库删除申请', outcome: '已拦截' }
  ],
  documentCenter: {
    collections: [
      { name: '假发产品知识库', docs: 8 },
      { name: '假发培训资料库', docs: 6 },
      { name: '假发营销素材库', docs: 4 },
      { name: '假发售后支持库', docs: 4 }
    ],
    documents: [
      {
        id: 'doc-001',
        name: '假发材质对照手册.docx',
        type: 'word',
        format: 'DOCX',
        sizeMB: 2.4,
        category: '假发产品知识库',
        uploader: '商品运营组',
        updated: '2026-04-18',
        status: '已入库',
        tags: ['假发', '材质', '培训']
      },
      {
        id: 'doc-002',
        name: '假发门店培训讲义.doc',
        type: 'word',
        format: 'DOC',
        sizeMB: 1.8,
        category: '假发培训资料库',
        uploader: '渠道培训组',
        updated: '2026-04-17',
        status: '已入库',
        tags: ['假发', '培训', '门店']
      },
      {
        id: 'doc-003',
        name: '假发清洗护理标准作业书.docx',
        type: 'word',
        format: 'DOCX',
        sizeMB: 3.2,
        category: '假发售后支持库',
        uploader: '售后支持组',
        updated: '2026-04-16',
        status: '已入库',
        tags: ['假发', '护理', 'SOP']
      },
      {
        id: 'doc-004',
        name: '2026 假发流行趋势白皮书.pdf',
        type: 'pdf',
        format: 'PDF',
        sizeMB: 11.6,
        category: '假发产品知识库',
        uploader: '品牌研究组',
        updated: '2026-04-19',
        status: '已入库',
        tags: ['假发', '趋势', '白皮书']
      },
      {
        id: 'doc-005',
        name: '高温丝假发质检报告.pdf',
        type: 'pdf',
        format: 'PDF',
        sizeMB: 6.7,
        category: '假发产品知识库',
        uploader: '质检中心',
        updated: '2026-04-15',
        status: '已入库',
        tags: ['假发', '质检', '合规']
      },
      {
        id: 'doc-006',
        name: '真人发假发采购合同模板.pdf',
        type: 'pdf',
        format: 'PDF',
        sizeMB: 4.1,
        category: '假发产品知识库',
        uploader: '采购法务组',
        updated: '2026-04-14',
        status: '审核中',
        tags: ['假发', '采购', '合同']
      },
      {
        id: 'doc-007',
        name: '假发打理教学_短发款.mp4',
        type: 'video',
        format: 'MP4',
        sizeMB: 145.3,
        category: '假发培训资料库',
        uploader: '培训内容组',
        updated: '2026-04-19',
        status: '已入库',
        tags: ['假发', '教学', '视频']
      },
      {
        id: 'doc-008',
        name: '假发直播讲解话术演示.mp4',
        type: 'video',
        format: 'MP4',
        sizeMB: 223.7,
        category: '假发营销素材库',
        uploader: '直播运营组',
        updated: '2026-04-18',
        status: '已入库',
        tags: ['假发', '直播', '话术']
      },
      {
        id: 'doc-009',
        name: '假发仓储打包流程培训.mov',
        type: 'video',
        format: 'MOV',
        sizeMB: 188.2,
        category: '假发培训资料库',
        uploader: '仓配运营组',
        updated: '2026-04-16',
        status: '已入库',
        tags: ['假发', '仓储', '流程']
      },
      {
        id: 'doc-010',
        name: '假发客服售前话术_普通话版.mp3',
        type: 'audio',
        format: 'MP3',
        sizeMB: 9.8,
        category: '假发售后支持库',
        uploader: '客服培训组',
        updated: '2026-04-19',
        status: '已入库',
        tags: ['假发', '客服', '语音']
      },
      {
        id: 'doc-011',
        name: '假发色卡讲解录音_培训版.wav',
        type: 'audio',
        format: 'WAV',
        sizeMB: 26.5,
        category: '假发培训资料库',
        uploader: '商品讲师组',
        updated: '2026-04-17',
        status: '已入库',
        tags: ['假发', '色卡', '培训']
      },
      {
        id: 'doc-012',
        name: '假发佩戴常见问题语音答复.m4a',
        type: 'audio',
        format: 'M4A',
        sizeMB: 7.2,
        category: '假发售后支持库',
        uploader: '售后运营组',
        updated: '2026-04-15',
        status: '已入库',
        tags: ['假发', '佩戴', 'FAQ']
      },
      {
        id: 'doc-013',
        name: '假发色卡总览图_自然黑.jpg',
        type: 'image',
        format: 'JPG',
        sizeMB: 3.6,
        category: '假发营销素材库',
        uploader: '视觉设计组',
        updated: '2026-04-19',
        status: '已入库',
        tags: ['假发', '色卡', '图片']
      },
      {
        id: 'doc-014',
        name: '假发发际线细节对比图.png',
        type: 'image',
        format: 'PNG',
        sizeMB: 5.1,
        category: '假发产品知识库',
        uploader: '质检中心',
        updated: '2026-04-18',
        status: '已入库',
        tags: ['假发', '发际线', '细节']
      },
      {
        id: 'doc-015',
        name: '假发模特佩戴效果图_空气刘海.webp',
        type: 'image',
        format: 'WEBP',
        sizeMB: 2.8,
        category: '假发营销素材库',
        uploader: '视觉设计组',
        updated: '2026-04-17',
        status: '已入库',
        tags: ['假发', '模特', '效果图']
      },
      {
        id: 'doc-016',
        name: '假发包装标签示意图.jpg',
        type: 'image',
        format: 'JPG',
        sizeMB: 1.9,
        category: '假发售后支持库',
        uploader: '包装工程组',
        updated: '2026-04-14',
        status: '草稿',
        tags: ['假发', '包装', '标签']
      },
      {
        id: 'doc-017',
        name: '假发防滑佩戴指南.pdf',
        type: 'pdf',
        format: 'PDF',
        sizeMB: 3.4,
        category: '假发售后支持库',
        uploader: '售后支持组',
        updated: '2026-04-18',
        status: '已入库',
        tags: ['假发', '佩戴', '指南']
      },
      {
        id: 'doc-018',
        name: '假发新品发布会主持词.docx',
        type: 'word',
        format: 'DOCX',
        sizeMB: 0.9,
        category: '假发营销素材库',
        uploader: '品牌市场组',
        updated: '2026-04-13',
        status: '已入库',
        tags: ['假发', '发布会', '主持词']
      },
      {
        id: 'doc-019',
        name: '假发织造工艺解说长视频.mp4',
        type: 'video',
        format: 'MP4',
        sizeMB: 312.6,
        category: '假发产品知识库',
        uploader: '工艺研发组',
        updated: '2026-04-12',
        status: '已入库',
        tags: ['假发', '工艺', '长视频']
      },
      {
        id: 'doc-020',
        name: '假发直播背景音乐_展示版.mp3',
        type: 'audio',
        format: 'MP3',
        sizeMB: 12.1,
        category: '假发营销素材库',
        uploader: '直播运营组',
        updated: '2026-04-11',
        status: '已入库',
        tags: ['假发', '直播', '背景音乐']
      },
      {
        id: 'doc-021',
        name: '假发盘点拍摄清单.docx',
        type: 'word',
        format: 'DOCX',
        sizeMB: 1.1,
        category: '假发培训资料库',
        uploader: '仓配运营组',
        updated: '2026-04-10',
        status: '已入库',
        tags: ['假发', '盘点', '清单']
      },
      {
        id: 'doc-022',
        name: '假发品牌故事宣传图_复古款.png',
        type: 'image',
        format: 'PNG',
        sizeMB: 4.6,
        category: '假发营销素材库',
        uploader: '品牌设计组',
        updated: '2026-04-09',
        status: '已入库',
        tags: ['假发', '品牌', '宣传图']
      }
    ]
  },
  userPortrait: {
    overview: [],
    stageFunnel: [],
    segmentDistribution: [],
    behaviorMetrics: [],
    riskBuckets: [],
    journeyMoments: [
      { time: '第 1 天', event: '完成开通与学习档案初始化', completion: '91%' },
      { time: '第 3 天', event: '首次完成课程+问答联动任务', completion: '84%' },
      { time: '第 7 天', event: '进入稳步学习节奏并通过阶段测验', completion: '76%' },
      { time: '第 14 天', event: '提交实战案例并获得督学反馈', completion: '63%' },
      { time: '第 30 天', event: '完成结营复训与知识回流', completion: '47%' }
    ],
    records: []
  },
  modules: [
    {
      id: 'tenant-governance',
      title: '租户与工作区治理',
      category: '治理与权限',
      description: '管理租户层级、工作区生命周期、合规策略与环境隔离规则。',
      kpis: [kpi('活跃租户', '37', '+2'), kpi('待处理申请', '12', '-3'), kpi('策略漂移率', '1.1%', '-0.3%')],
      actions: ['新建租户', '冻结工作区', '导出合规包'],
      settings: [
        setting('default_data_retention_days', '365', 'number', '默认数据保留天数。'),
        setting('cross_tenant_access', 'disabled', 'enum', '是否允许跨租户访问。'),
        setting('workspace_approval_mode', 'dual-control', 'enum', '关键变更审批模式。')
      ],
      records: [
        row('qinghe-hair-enterprise', 'running', '租户运营', '高', '2026-04-19', '发制品企业入驻流程进行中'),
        row('ruizi-wig-group', 'running', '租户运营', '高', '2026-04-18', '企业策略已同步'),
        row('support-training-workspace', 'paused', '管理员', '中', '2026-04-16', '帮扶班权限待法务确认')
      ],
      events: [
        event('2026-04-19 11:12', 'info', '工作区审批链路已更新。'),
        event('2026-04-19 09:04', 'warning', '租户配额达到预警阈值。')
      ]
    },
    {
      id: 'admin-users',
      title: '管理员账号目录',
      category: '治理与权限',
      description: '统一维护管理员账号、MFA、会话安全与组织归属。',
      kpis: [kpi('管理员账号数', '214', '+5'), kpi('MFA 覆盖率', '99.1%', '+0.2%'), kpi('可疑会话', '4', '-1')],
      actions: ['邀请管理员', '重置 MFA', '强制下线会话'],
      settings: [
        setting('session_ttl_minutes', '90', 'number', '后台会话超时时间。'),
        setting('ip_allowlist_mode', 'strict', 'enum', '仅允许白名单网络访问。'),
        setting('sso_required', 'true', 'boolean', '是否强制 SSO 登录。')
      ],
      records: [
        row('global-super-admin', 'running', '安全团队', '高', '2026-04-19', '状态正常'),
        row('content-ops-admin', 'running', '内容运营', '高', '2026-04-18', '最近已提权'),
        row('contractor-temp-admin', 'draft', '人事', '中', '2026-04-17', '待合同校验')
      ],
      events: [
        event('2026-04-19 10:51', 'info', '已强制回收 2 个异常会话。'),
        event('2026-04-19 08:44', 'critical', '阻断来自非白名单网络的登录请求。')
      ]
    },
    {
      id: 'role-policy',
      title: '角色与权限策略',
      category: '治理与权限',
      description: '管理 RBAC 角色模板、资源作用域、审批流与最小权限治理。',
      kpis: [kpi('角色数', '42', '+1'), kpi('策略例外', '3', '-2'), kpi('最小权限评分', '96.2', '+1.1')],
      actions: ['新建角色模板', '发起权限复审', '回滚策略'],
      settings: [
        setting('access_review_cycle_days', '30', 'number', '权限复审周期。'),
        setting('emergency_role_expiry_hours', '6', 'number', '临时高权限过期时长。'),
        setting('policy_change_approval', 'required', 'enum', '策略变更是否强制审批。')
      ],
      records: [
        row('knowledge-admin', 'running', 'IAM 团队', '高', '2026-04-19', '按业务线分域'),
        row('eval-operator', 'running', '测试团队', '中', '2026-04-18', '复审已完成'),
        row('legacy-super-role', 'paused', '安全团队', '高', '2026-04-17', '准备下线')
      ],
      events: [
        event('2026-04-19 10:15', 'info', '角色继承冲突已自动修复。'),
        event('2026-04-18 21:22', 'warning', '发现 2 处策略重叠。')
      ]
    },
    {
      id: 'knowledge-base',
      title: '知识库注册中心',
      category: '知识运营',
      description: '管理知识库创建、发布、归档、所有权与可见性策略。',
      kpis: [kpi('知识库总量', '128', '+7'), kpi('已发布', '103', '+5'), kpi('待归档', '9', '-4')],
      actions: ['新建知识库', '批量发布', '归档过期知识库'],
      settings: [
        setting('default_visibility', 'internal', 'enum', '默认可见范围。'),
        setting('auto_archive_days', '180', 'number', '自动归档周期。'),
        setting('owner_change_requires_approval', 'true', 'boolean', '变更负责人是否审批。')
      ],
      records: [
        row('product-playbook', 'running', '内容团队', '高', '2026-04-19', '已完成重建索引'),
        row('legal-policy-kb', 'running', '法务运营', '高', '2026-04-19', '合规锁定中'),
        row('support-legacy-manuals', 'paused', '客服运营', '中', '2026-04-15', '待清理')
      ],
      events: [
        event('2026-04-19 11:05', 'info', '批量发布完成，共 8 个知识库。'),
        event('2026-04-18 20:02', 'warning', '检测到知识库负责人不一致。')
      ]
    },
    {
      id: 'document-pipeline',
      title: '文档采集处理流水线',
      category: '知识运营',
      description: '管理上传、解析、OCR、去重、失败重试与质检门禁。',
      kpis: [kpi('今日任务数', '4912', '+10%'), kpi('成功率', '98.3%', '-0.6%'), kpi('OCR 队列', '134', '+41')],
      actions: ['发起采集任务', '重跑失败批次', '调整解析规则'],
      settings: [
        setting('max_file_size_mb', '200', 'number', '单文件最大大小。'),
        setting('ocr_language_pack', 'auto', 'enum', 'OCR 语言识别策略。'),
        setting('dedup_similarity_threshold', '0.92', 'number', '去重相似度阈值。')
      ],
      records: [
        row('daily-handbook-sync', 'running', '数据运营', '高', '2026-04-19', '增量同步中'),
        row('contract-scan-batch', 'paused', '法务运营', '高', '2026-04-18', '解析异常升高'),
        row('faq-csv-loader', 'running', '客服运营', '中', '2026-04-19', '吞吐正常')
      ],
      events: [
        event('2026-04-19 11:31', 'critical', '解析失败率超过 5%。'),
        event('2026-04-19 09:40', 'info', '失败页面已触发自动重试。')
      ]
    },
    {
      id: 'chunk-and-metadata',
      title: '分块与元数据治理',
      category: '知识运营',
      description: '管理分块策略、重叠参数、标签体系与元数据规范。',
      kpis: [kpi('分块策略数', '17', '+2'), kpi('Schema 违规', '21', '-8'), kpi('标签覆盖率', '88.4%', '+3.1%')],
      actions: ['新建分块策略', '校验元数据', '批量打标签'],
      settings: [
        setting('default_chunk_size', '700', 'number', '默认分块 token 长度。'),
        setting('chunk_overlap_tokens', '120', 'number', '分块重叠 token 数。'),
        setting('metadata_required_fields', 'source,owner,security_level', 'list', '必填元数据字段。')
      ],
      records: [
        row('kb-default-profile', 'running', '算法平台', '高', '2026-04-19', '覆盖 52 个知识库'),
        row('legal-longform-profile', 'running', '法务数据', '高', '2026-04-18', '长文档模式'),
        row('legacy-small-chunk', 'draft', '归档组', '低', '2026-04-14', '待删除')
      ],
      events: [
        event('2026-04-19 10:21', 'warning', '检测到 143 条元数据不符合规范。'),
        event('2026-04-19 08:55', 'info', '标签传播任务已完成。')
      ]
    },
    {
      id: 'connectors',
      title: '外部数据连接器',
      category: '知识运营',
      description: '管理第三方数据源连接、凭据轮换、同步频率与错误恢复。',
      kpis: [kpi('连接器数量', '34', '+1'), kpi('同步新鲜度', '97.6%', '+0.4%'), kpi('凭据风险项', '6', '+2')],
      actions: ['新增连接器', '轮换凭据', '执行全量同步'],
      settings: [
        setting('incremental_sync_interval_minutes', '30', 'number', '增量同步周期。'),
        setting('retry_backoff_policy', 'exponential', 'enum', '失败重试退避策略。'),
        setting('credential_rotation_days', '60', 'number', '凭据轮换周期。')
      ],
      records: [
        row('factory-erp-sync', 'running', '集成团队', '高', '2026-04-19', '生产排期数据同步健康'),
        row('channel-crm-sync', 'paused', 'CRM 运营', '高', '2026-04-19', '授权令牌过期'),
        row('support-ticket-system', 'running', '客户成功', '中', '2026-04-18', '轻微延迟')
      ],
      events: [
        event('2026-04-19 10:56', 'warning', '连接器令牌将在 48 小时后过期。'),
        event('2026-04-19 07:30', 'info', '连接器超时后已自动恢复。')
      ]
    },
    {
      id: 'model-registry',
      title: '模型注册与路由',
      category: '模型与检索',
      description: '管理模型版本、路由规则、降级链路与成本时延平衡。',
      kpis: [kpi('在线模型', '11', '+1'), kpi('路由命中率', '93.2%', '+0.7%'), kpi('降级触发率', '1.8%', '-0.5%')],
      actions: ['注册新模型', '提升模型版本', '调整路由策略'],
      settings: [
        setting('default_generation_model', 'gpt-5.2', 'enum', '默认生成模型。'),
        setting('fallback_chain', 'gpt-5.2-mini,gpt-4.1-mini', 'list', '降级链路顺序。'),
        setting('cost_guard_usd_per_1k', '0.06', 'number', '千次请求成本阈值。')
      ],
      records: [
        row('gpt-5.2-prod', 'running', '模型平台', '高', '2026-04-19', '主力回答模型'),
        row('gpt-5.2-mini', 'running', '模型平台', '高', '2026-04-18', '低成本流量承接'),
        row('legacy-vendor-model-v1', 'paused', '平台团队', '中', '2026-04-13', '计划下线')
      ],
      events: [
        event('2026-04-19 11:10', 'info', '亚太流量路由策略已更新。'),
        event('2026-04-18 22:08', 'warning', '降级比例短时超过 2%。')
      ]
    },
    {
      id: 'retrieval-strategy',
      title: '检索与重排策略',
      category: '模型与检索',
      description: '管理混合检索参数、重排模型、Query 改写与召回质量。',
      kpis: [kpi('Recall@5', '0.87', '+0.03'), kpi('重排提升', '11.4%', '+0.9%'), kpi('未命中率', '5.2%', '-1.1%')],
      actions: ['运行检索评测', '切换索引配置', '优化 Query 改写'],
      settings: [
        setting('hybrid_search_enabled', 'true', 'boolean', '启用混合检索模式。'),
        setting('topk_before_rerank', '35', 'number', '重排前候选文档数量。'),
        setting('rerank_model', 'bge-reranker-v2', 'enum', '重排模型。')
      ],
      records: [
        row('global-hybrid-profile', 'running', '搜索团队', '高', '2026-04-19', '覆盖 76 个知识库'),
        row('support-speed-profile', 'running', '客服 AI', '高', '2026-04-19', '低时延模式'),
        row('archive-bm25-only', 'draft', '归档团队', '低', '2026-04-12', '待清理')
      ],
      events: [
        event('2026-04-19 11:24', 'critical', '法律语料召回率出现下降。'),
        event('2026-04-19 08:14', 'info', '改写词典已更新。')
      ]
    },
    {
      id: 'prompt-center',
      title: 'Prompt 模板中心',
      category: '模型与检索',
      description: '管理系统提示词模板、版本灰度、变量校验与回滚机制。',
      kpis: [kpi('模板数', '69', '+4'), kpi('在线版本', '23', '+1'), kpi('回滚次数', '2', '-1')],
      actions: ['新建模板', '发布新版本', '回滚模板'],
      settings: [
        setting('template_approval_required', 'true', 'boolean', '发布前强制审批。'),
        setting('prompt_variable_guard', 'strict', 'enum', '变量缺失与风险校验策略。'),
        setting('auto_ab_test_ratio', '20%', 'number', '默认灰度流量比例。')
      ],
      records: [
        row('customer-support-v31', 'running', 'Prompt 运营', '高', '2026-04-19', '与 v30 对照实验'),
        row('legal-fact-check-v9', 'running', '法务 AI', '高', '2026-04-18', '严格事实校验'),
        row('legacy-smalltalk-v3', 'paused', '对话团队', '低', '2026-04-11', '已废弃')
      ],
      events: [
        event('2026-04-19 11:44', 'info', '模板 v31 已放量至 25%。'),
        event('2026-04-19 09:13', 'warning', '检测到 1 个模板变量覆盖不足。')
      ]
    },
    {
      id: 'bot-studio',
      title: '助手与 Bot 工作室',
      category: '模型与检索',
      description: '管理多助手配置、渠道绑定、人格策略与版本发布。',
      kpis: [kpi('在线 Bot 数', '41', '+3'), kpi('接入渠道', '18', '+1'), kpi('可用性', '99.93%', '+0.05%')],
      actions: ['创建 Bot', '绑定渠道', '发布 Bot 版本'],
      settings: [
        setting('default_persona_policy', 'professional', 'enum', '默认人格风格。'),
        setting('channel_rate_limit_rpm', '180', 'number', '渠道速率限制。'),
        setting('bot_release_approval', 'required', 'enum', '发布是否强制审批。')
      ],
      records: [
        row('helpdesk-primary-bot', 'running', 'Bot 运营', '高', '2026-04-19', '承接 46% 对话流量'),
        row('hr-policy-bot', 'running', 'HR 技术', '高', '2026-04-18', '仅内部可见'),
        row('experiment-bot-labs', 'draft', 'AI 实验室', '中', '2026-04-19', '上线前联调')
      ],
      events: [
        event('2026-04-19 10:36', 'info', '企业微信渠道绑定完成。'),
        event('2026-04-18 23:18', 'warning', '发布校验未通过，已阻断上线。')
      ]
    },
    {
      id: 'conversation-ops',
      title: '会话运营中心',
      category: '质量与安全',
      description: '管理会话日志、问题复盘、工单分派与升级处理流程。',
      kpis: [kpi('日会话量', '41.2 万', '+12%'), kpi('升级率', '2.7%', '-0.4%'), kpi('问题解决率', '91.5%', '+2.3%')],
      actions: ['打开会话回放', '分配排查', '导出会话包'],
      settings: [
        setting('log_retention_days', '90', 'number', '会话日志保留天数。'),
        setting('pii_masking_mode', 'strict', 'enum', '敏感信息脱敏等级。'),
        setting('auto_escalation_threshold', '0.35', 'number', '自动升级风险阈值。')
      ],
      records: [
        row('session-triage-queue', 'running', '客服质检', '高', '2026-04-19', '队列健康'),
        row('vip-customer-review', 'running', '客户成功', '高', '2026-04-19', 'SLA 正常'),
        row('legacy-log-import', 'paused', '数据归档', '中', '2026-04-15', '格式待修复')
      ],
      events: [
        event('2026-04-19 11:33', 'info', '升级路由规则已更新。'),
        event('2026-04-19 10:08', 'warning', '3 条样本脱敏不完整。')
      ]
    },
    {
      id: 'feedback-loop',
      title: '反馈与标注闭环',
      category: '质量与安全',
      description: '管理用户反馈采集、标注队列、根因归类与改进追踪。',
      kpis: [kpi('日反馈量', '8940', '+6%'), kpi('可执行占比', '41%', '+2%'), kpi('平均闭环时长', '1.8 天', '-0.4 天')],
      actions: ['导入反馈', '分派标注员', '同步改进工单'],
      settings: [
        setting('feedback_sampling_ratio', '0.25', 'number', '人工抽样比例。'),
        setting('label_sla_hours', '24', 'number', '标注处理时限。'),
        setting('duplicate_feedback_merge', 'enabled', 'enum', '重复反馈自动合并。')
      ],
      records: [
        row('hallucination-label-queue', 'running', '标注团队', '高', '2026-04-19', '积压 72 条'),
        row('tone-mismatch-queue', 'running', '体验团队', '中', '2026-04-18', '每周复盘'),
        row('resolved-feedback-archive', 'paused', '归档团队', '低', '2026-04-16', '人工冻结')
      ],
      events: [
        event('2026-04-19 11:01', 'info', '反馈工单同步完成。'),
        event('2026-04-18 19:35', 'warning', '标注队列接近 SLA 阈值。')
      ]
    },
    {
      id: 'evaluation-lab',
      title: '评测与回归实验室',
      category: '质量与安全',
      description: '管理评测集、回归任务、版本对比与发布前质量门禁。',
      kpis: [kpi('评测套件', '33', '+2'), kpi('通过率', '89.7%', '+1.8%'), kpi('回归缺陷', '14', '-5')],
      actions: ['运行全量评测', '对比模型版本', '发布评测报告'],
      settings: [
        setting('release_gate_min_pass_rate', '0.9', 'number', '发布最低通过率。'),
        setting('nightly_regression_enabled', 'true', 'boolean', '是否开启夜间回归。'),
        setting('eval_sample_size', '500', 'number', '默认抽样规模。')
      ],
      records: [
        row('support-suite-nightly', 'running', '评测团队', '高', '2026-04-19', '最新通过率 91.4%'),
        row('legal-precision-suite', 'running', '法务质检', '高', '2026-04-18', '高精度要求'),
        row('archived-legacy-suite', 'draft', '测试团队', '低', '2026-04-10', '迁移中')
      ],
      events: [
        event('2026-04-19 11:22', 'info', '夜间回归报告已生成。'),
        event('2026-04-19 09:28', 'critical', '引用准确率出现回归。')
      ]
    },
    {
      id: 'safety-guardrail',
      title: '安全护栏策略',
      category: '质量与安全',
      description: '管理风险分类、注入攻击防护、策略模拟与拦截复核。',
      kpis: [kpi('日拦截请求', '8.4 万', '+5%'), kpi('误拦截率', '1.6%', '-0.2%'), kpi('策略覆盖率', '97.4%', '+0.4%')],
      actions: ['更新安全策略', '运行红队测试', '复核拦截样本'],
      settings: [
        setting('jailbreak_detector_mode', 'aggressive', 'enum', '越狱检测强度。'),
        setting('sensitive_topic_blocklist_version', '2026.04.2', 'text', '敏感词库版本。'),
        setting('policy_simulator_enabled', 'true', 'boolean', '发布前是否启用策略模拟。')
      ],
      records: [
        row('global-safety-policy', 'running', '安全团队', '高', '2026-04-19', '全量生效'),
        row('finance-restricted-policy', 'running', '风险团队', '高', '2026-04-18', '金融租户专用'),
        row('legacy-policy-2025q1', 'paused', '安全团队', '低', '2026-04-09', '历史快照')
      ],
      events: [
        event('2026-04-19 10:45', 'high', '越狱攻击请求较昨日上升 13%。'),
        event('2026-04-19 08:02', 'info', '策略模拟任务已完成。')
      ]
    },
    {
      id: 'api-webhook',
      title: 'API 密钥与 Webhook',
      category: '平台运维',
      description: '管理 API 密钥、Webhook 回调、签名密钥与重放防护。',
      kpis: [kpi('有效 API Key', '129', '+4'), kpi('Webhook 成功率', '99.2%', '+0.1%'), kpi('重放拦截数', '312', '+39')],
      actions: ['创建 API Key', '轮换签名密钥', '重放失败事件'],
      settings: [
        setting('default_api_key_expiry_days', '90', 'number', 'API Key 默认有效期。'),
        setting('webhook_retry_count', '6', 'number', 'Webhook 重试次数。'),
        setting('signature_algorithm', 'hmac-sha256', 'enum', 'Webhook 签名算法。')
      ],
      records: [
        row('public-inference-key-prod', 'running', '平台接口', '高', '2026-04-19', '受速率限制保护'),
        row('bi-export-webhook', 'running', '数据团队', '高', '2026-04-18', '投递稳定'),
        row('deprecated-internal-key', 'paused', '平台接口', '中', '2026-04-16', '待回收')
      ],
      events: [
        event('2026-04-19 09:59', 'warning', '端点 #42 重试次数过高。'),
        event('2026-04-19 07:22', 'info', 'API 签名密钥轮换完成。')
      ]
    },
    {
      id: 'monitor-alert',
      title: '监控与告警中心',
      category: '平台运维',
      description: '统一管理健康监控、SLO、告警路由、值班与故障演练。',
      kpis: [kpi('进行中事件', '3', '+1'), kpi('平均恢复时长', '22 分钟', '-4 分钟'), kpi('SLO 风险服务', '2', '+1')],
      actions: ['新增告警规则', '确认故障事件', '执行容灾演练'],
      settings: [
        setting('critical_alert_channels', 'sms,dingtalk,work-wechat', 'list', '紧急告警通知渠道。'),
        setting('slo_window_days', '30', 'number', 'SLO 统计窗口。'),
        setting('auto_remediation_enabled', 'true', 'boolean', '是否启用自动修复。')
      ],
      records: [
        row('rag-query-latency', 'running', 'SRE', '高', '2026-04-19', '今日触发 2 次'),
        row('vector-index-sync-delay', 'running', '搜索基础设施', '高', '2026-04-19', '持续观察'),
        row('legacy-alert-rule-old', 'draft', 'SRE', '低', '2026-04-14', '待清理')
      ],
      events: [
        event('2026-04-19 11:30', 'critical', '发制品企业问答服务 p95 时延超过阈值。'),
        event('2026-04-19 10:12', 'info', '自动修复已扩容检索节点。')
      ]
    },
    {
      id: 'quota-billing',
      title: '配额与计费运营',
      category: '平台运维',
      description: '管理调用配额、预算告警、套餐与多租户分摊计费。',
      kpis: [kpi('本月成本', '$184k', '+7.9%'), kpi('超配额租户', '5', '+1'), kpi('分摊准确率', '99.4%', '+0.2%')],
      actions: ['调整租户配额', '新建套餐', '导出成本报表'],
      settings: [
        setting('default_query_quota_per_day', '50000', 'number', '标准租户日配额。'),
        setting('budget_alert_threshold', '80%', 'number', '预算预警阈值。'),
        setting('overage_policy', 'soft-limit', 'enum', '超额后的处理策略。')
      ],
      records: [
        row('enterprise-plan-a', 'running', '财务运营', '高', '2026-04-19', '用量平稳'),
        row('startup-plan-b', 'running', '增长运营', '中', '2026-04-18', '接近阈值'),
        row('legacy-free-plan', 'paused', '产品运营', '低', '2026-04-12', '下线中')
      ],
      events: [
        event('2026-04-19 09:20', 'warning', 'ruizi-wig-group 达到软上限。'),
        event('2026-04-18 21:09', 'info', '月度分摊报表已生成。')
      ]
    },
    {
      id: 'audit-center',
      title: '审计与合规中心',
      category: '平台运维',
      description: '提供不可篡改审计日志、证据导出、取证查询与监管响应。',
      kpis: [kpi('日审计事件', '120 万', '+8%'), kpi('证据导出请求', '23', '+4'), kpi('篡改告警', '0', '0')],
      actions: ['执行审计查询', '导出证据包', '锁定调查窗口'],
      settings: [
        setting('audit_log_immutable', 'true', 'boolean', '审计日志是否不可篡改。'),
        setting('compliance_export_format', 'jsonl+csv', 'enum', '合规导出格式。'),
        setting('forensic_search_retention_days', '730', 'number', '取证索引保留天数。')
      ],
      records: [
        row('industry-quarterly-export', 'running', '合规团队', '高', '2026-04-19', '季度审计进行中'),
        row('privacy-request-tracker', 'running', '隐私团队', '高', '2026-04-18', '个人信息请求处理进度正常'),
        row('legacy-audit-mirror', 'paused', '基础设施', '低', '2026-04-11', '迁移完成')
      ],
      events: [
        event('2026-04-19 10:27', 'info', '审计证据包已生成。'),
        event('2026-04-19 08:48', 'warning', '取证查询流量短时上升。')
      ]
    },
    {
      id: 'release-lifecycle',
      title: '发布与变更生命周期',
      category: '平台运维',
      description: '管理功能开关、灰度放量、审批链路、回滚与变更冻结。',
      kpis: [kpi('在线开关数', '58', '+3'), kpi('灰度成功率', '94.2%', '+0.8%'), kpi('回滚率', '1.4%', '-0.3%')],
      actions: ['创建功能开关', '启动灰度发布', '执行回滚演练'],
      settings: [
        setting('default_canary_traffic', '10%', 'number', '默认灰度流量比例。'),
        setting('rollback_auto_trigger', 'enabled', 'enum', '关键故障是否自动回滚。'),
        setting('change_freeze_window', 'fri-18:00-mon-08:00', 'text', '变更冻结时间窗。')
      ],
      records: [
        row('retrieval-v2-rollout', 'running', '发布经理', '高', '2026-04-19', '当前灰度 35%'),
        row('safety-policy-v4', 'running', '安全发布', '高', '2026-04-18', '无回归风险'),
        row('legacy-ui-toggle', 'paused', '前端运维', '低', '2026-04-10', '待移除')
      ],
      events: [
        event('2026-04-19 10:03', 'info', '灰度流量从 20% 提升至 35%。'),
        event('2026-04-18 22:55', 'warning', '回滚演练出现超时告警。')
      ]
    }
  ]
}

const recordStatusCycle = ['running', 'paused', 'draft']
const priorityCycle = ['高', '中', '低']

function buildLargeRecordSet(baseRecords, targetCount, moduleId) {
  const expanded = [...baseRecords]
  let cursor = baseRecords.length + 1

  while (expanded.length < targetCount) {
    const template = baseRecords[(cursor - 1) % baseRecords.length]
    const day = String((cursor % 28) + 1).padStart(2, '0')
    expanded.push({
      ...template,
      name: `${template.name}-批次${String(cursor).padStart(4, '0')}`,
      status: recordStatusCycle[cursor % recordStatusCycle.length],
      owner: `${template.owner}${cursor % 5 === 0 ? '二组' : ''}`,
      priority: priorityCycle[cursor % priorityCycle.length],
      updated: `2026-04-${day}`,
      note: `${template.note}（${moduleId}-样本${cursor}）`
    })
    cursor += 1
  }
  return expanded
}

function buildLargeActivities(baseActivities, targetCount) {
  const actors = ['运营管理员', '安全管理员', '平台运维', '数据管理员', '测试管理员', 'SRE值班']
  const outcomes = ['成功', '成功', '成功', '已加入队列', '已拦截']
  const actions = [
    '批量更新模块配置',
    '执行权限复核',
    '导出运营报表',
    '触发自动巡检',
    '同步知识任务',
    '发布策略变更'
  ]
  const expanded = [...baseActivities]
  let i = 1
  while (expanded.length < targetCount) {
    const hour = String((i % 24)).padStart(2, '0')
    const minute = String((i * 7) % 60).padStart(2, '0')
    expanded.push({
      time: `2026-04-${String((i % 28) + 1).padStart(2, '0')} ${hour}:${minute}`,
      actor: actors[i % actors.length],
      action: `${actions[i % actions.length]} #${String(i).padStart(4, '0')}`,
      outcome: outcomes[i % outcomes.length]
    })
    i += 1
  }
  return expanded
}

function buildLargeDocuments(baseDocuments, targetCount) {
  const expanded = [...baseDocuments]
  let i = baseDocuments.length + 1
  while (expanded.length < targetCount) {
    const source = baseDocuments[(i - 1) % baseDocuments.length]
    const day = String((i % 28) + 1).padStart(2, '0')
    expanded.push({
      ...source,
      id: `doc-${String(i).padStart(4, '0')}`,
      name: `${source.name.replace(/\.(docx|doc|pdf|mp4|mov|mp3|wav|m4a|jpg|png|webp)$/i, '')}_扩展样本${String(i).padStart(4, '0')}.${source.format.toLowerCase()}`,
      sizeMB: Number((source.sizeMB + (i % 9) * 0.3).toFixed(1)),
      uploader: `${source.uploader}${i % 6 === 0 ? '二组' : ''}`,
      updated: `2026-04-${day}`,
      status: i % 11 === 0 ? '审核中' : i % 17 === 0 ? '草稿' : '已入库'
    })
    i += 1
  }
  return expanded
}

function rebuildCollections(documents) {
  const counter = {}
  documents.forEach((doc) => {
    counter[doc.category] = (counter[doc.category] || 0) + 1
  })
  return Object.entries(counter).map(([name, docs]) => ({ name, docs }))
}

const learnerStageOrder = ['注册入学', '开营导学', '稳步学习', '实战应用', '结营复训']
const learnerPersonas = ['高频冲刺型', '稳步进阶型', '问答驱动型', '实操偏好型', '复训巩固型']
const learnerDepartments = ['门店导购', '直播运营', '售后支持', '仓配运营', '培训讲师', '内容编辑']
const learnerSupportDepartments = ['帮扶学员', '公益培训班', '就业辅导班', '技能实训班']
const learnerWigCompanies = [
  '青禾发制品有限公司',
  '瑞姿假发制造有限公司',
  '海韵发制品集团',
  '锦尚发业科技',
  '丽纤发制品工厂',
  '优发国际贸易',
  '臻丝发制品有限公司',
  '华妍发套制造',
  '森禾假发供应链',
  '启航发业科技'
]
const learnerSupportTags = [
  '就业帮扶对象',
  '残障友好培训',
  '单亲家庭扶持',
  '低保家庭技能提升',
  '返乡妇女再就业',
  '困难毕业生帮扶',
  '失业转岗扶持',
  '乡村振兴技能帮扶'
]
const learnerContents = ['视频课程', '图文手册', '互动问答', '直播回放', '测验题库']
const stageBaseCompletion = {
  注册入学: 18,
  开营导学: 36,
  稳步学习: 63,
  实战应用: 82,
  结营复训: 93
}

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num))
}

function formatNumber(num) {
  return new Intl.NumberFormat('zh-CN').format(num)
}

function formatPercent(value) {
  return `${value.toFixed(1)}%`
}

function buildLearnerProfiles(targetCount) {
  const surnamePool = '赵钱孙李周吴郑王冯陈褚卫蒋沈韩杨朱秦许何吕施张孔曹严华金魏陶姜'.split('')
  const givenPool = [
    '子涵',
    '雨桐',
    '嘉豪',
    '宇辰',
    '思敏',
    '若彤',
    '文博',
    '欣怡',
    '佳宁',
    '明轩',
    '可欣',
    '天宇',
    '俊杰',
    '静怡',
    '梓萱',
    '浩然',
    '晨曦',
    '依诺',
    '志远',
    '博文'
  ]

  const profiles = []

  for (let i = 1; i <= targetCount; i += 1) {
    const progress = i / targetCount
    let stage = learnerStageOrder[0]
    if (progress > 0.18) stage = learnerStageOrder[1]
    if (progress > 0.36) stage = learnerStageOrder[2]
    if (progress > 0.65) stage = learnerStageOrder[3]
    if (progress > 0.87) stage = learnerStageOrder[4]

    const stageIndex = learnerStageOrder.indexOf(stage)
    const completionRate = clamp(stageBaseCompletion[stage] + (i % 17) - 8, 6, 100)
    const learningHours = Number((completionRate / 7 + (i % 9) * 0.7 + stageIndex * 1.3).toFixed(1))
    const avgScore = clamp(58 + stageIndex * 8 + (i % 15) - 7, 46, 99)
    const weeklyQaCount = clamp(Math.round((i % 12) + stageIndex * 1.8), 1, 26)
    const acceptedRate = clamp(61 + stageIndex * 6 + (i % 11) - 5, 48, 98)
    const activeGapDays = i % 23

    let riskLevel = '稳定'
    if (activeGapDays >= 12 || completionRate < 30) riskLevel = '高'
    else if (activeGapDays >= 8 || avgScore < 66) riskLevel = '中'
    else if (activeGapDays >= 4) riskLevel = '低'

    const riskReasonMap = {
      高: '连续多日未学习且阶段任务积压',
      中: '活跃下降，测验成绩波动',
      低: '节奏放缓，需要轻提醒',
      稳定: '学习节奏稳定，风险可控'
    }
    const actionMap = {
      高: '升级督学外呼 + 主管跟进',
      中: '推送补学包并安排 1v1 答疑',
      低: '发送学习提醒与短测验',
      稳定: '进入常规复训计划'
    }

    const lastActiveDay = String(clamp(20 - Math.min(activeGapDays, 18), 1, 20)).padStart(2, '0')
    const id = `LP${String(i).padStart(5, '0')}`
    const name = `${surnamePool[i % surnamePool.length]}${givenPool[i % givenPool.length]}`
    const isSupportGroup = i % 9 < 2
    const affiliationType = isSupportGroup ? '帮扶' : '企业'
    const affiliation = isSupportGroup
      ? learnerSupportTags[i % learnerSupportTags.length]
      : learnerWigCompanies[i % learnerWigCompanies.length]
    const department = isSupportGroup
      ? learnerSupportDepartments[i % learnerSupportDepartments.length]
      : learnerDepartments[i % learnerDepartments.length]

    profiles.push({
      id,
      name,
      persona: learnerPersonas[i % learnerPersonas.length],
      stage,
      department,
      affiliationType,
      affiliation,
      mentor: `督学${String((i % 36) + 1).padStart(2, '0')}`,
      preferredContent: learnerContents[(i + stageIndex) % learnerContents.length],
      learningHours,
      completionRate,
      avgScore,
      weeklyQaCount,
      acceptedRate,
      activeGapDays,
      riskLevel,
      riskReason: riskReasonMap[riskLevel],
      recommendAction: actionMap[riskLevel],
      lastActive: `2026-04-${lastActiveDay}`
    })
  }

  return profiles
}

function buildUserPortraitView(records) {
  const total = records.length || 1
  const weeklyActiveCount = records.filter((item) => item.activeGapDays <= 7).length
  const highRiskCount = records.filter((item) => item.riskLevel === '高').length
  const avgHours = records.reduce((sum, item) => sum + item.learningHours, 0) / total
  const avgCompletion = records.reduce((sum, item) => sum + item.completionRate, 0) / total
  const avgAccepted = records.reduce((sum, item) => sum + item.acceptedRate, 0) / total

  const stageCounts = learnerStageOrder.reduce((acc, stage) => {
    acc[stage] = records.filter((item) => item.stage === stage).length
    return acc
  }, {})

  let previousStageUsers = total
  const stageNotes = {
    注册入学: '已开通学习账号并完成基础信息绑定',
    开营导学: '完成导学课与目标设定',
    稳步学习: '进入常规学习 + 问答循环',
    实战应用: '已进入案例实操与复盘阶段',
    结营复训: '完成结营并进入周期性复训'
  }

  const stageFunnel = learnerStageOrder.map((stage) => {
    const users = stageCounts[stage] || 0
    const conversion = previousStageUsers ? formatPercent((users / previousStageUsers) * 100) : '0.0%'
    previousStageUsers = users || previousStageUsers
    return {
      stage,
      users,
      conversion,
      note: stageNotes[stage]
    }
  })

  const personaStats = learnerPersonas
    .map((name) => {
      const users = records.filter((item) => item.persona === name).length
      return { name, users }
    })
    .sort((a, b) => b.users - a.users)

  const personaTraitMap = {
    高频冲刺型: '节奏快，偏好高频短任务',
    稳步进阶型: '学习稳定，按计划推进',
    问答驱动型: '依赖问答反馈驱动学习',
    实操偏好型: '重实战，案例提交积极',
    复训巩固型: '回看频繁，擅长知识沉淀'
  }
  const personaFocusMap = {
    高频冲刺型: '建议增加阶段闯关机制',
    稳步进阶型: '建议配置月度晋级目标',
    问答驱动型: '建议强化专家答疑时段',
    实操偏好型: '建议提升案例库难度',
    复训巩固型: '建议安排知识回流任务'
  }

  const segmentDistribution = personaStats.map((item) => ({
    name: item.name,
    users: item.users,
    ratio: formatPercent((item.users / total) * 100),
    trait: personaTraitMap[item.name],
    focus: personaFocusMap[item.name]
  }))

  const contentCounter = learnerContents.reduce((acc, label) => {
    acc[label] = 0
    return acc
  }, {})
  records.forEach((item) => {
    contentCounter[item.preferredContent] += 1
  })
  const videoPreferenceRatio = ((contentCounter['视频课程'] + contentCounter['直播回放']) / total) * 100
  const qaEngageRatio = (records.filter((item) => item.weeklyQaCount >= 6).length / total) * 100
  const practiceSubmitRatio = (records.filter((item) => ['实战应用', '结营复训'].includes(item.stage)).length / total) * 100
  const lowActiveRatio = (records.filter((item) => item.activeGapDays > 7).length / total) * 100
  const highScoreRatio = (records.filter((item) => item.avgScore >= 85).length / total) * 100

  const behaviorMetrics = [
    { label: '视频学习偏好', value: Number(videoPreferenceRatio.toFixed(1)), benchmark: 58.2, trend: '+4.1%' },
    { label: '互动问答参与率', value: Number(qaEngageRatio.toFixed(1)), benchmark: 61.5, trend: '+3.6%' },
    { label: '实战任务覆盖率', value: Number(practiceSubmitRatio.toFixed(1)), benchmark: 33.8, trend: '+6.8%' },
    { label: '低活跃占比（>7天）', value: Number(lowActiveRatio.toFixed(1)), benchmark: 37.2, trend: '-5.9%' },
    { label: '高分学员占比（>=85分）', value: Number(highScoreRatio.toFixed(1)), benchmark: 28.4, trend: '+2.7%' }
  ]

  const riskCountMap = {
    高: records.filter((item) => item.riskLevel === '高').length,
    中: records.filter((item) => item.riskLevel === '中').length,
    低: records.filter((item) => item.riskLevel === '低').length,
    稳定: records.filter((item) => item.riskLevel === '稳定').length
  }

  const riskBuckets = [
    { level: '高', users: riskCountMap.高, reason: '连续 12 天以上未学习或完课率低于 30%', action: '升级到督学外呼 + 主管周复盘' },
    { level: '中', users: riskCountMap.中, reason: '活跃与测验波动超阈值', action: '推送补学任务并安排答疑' },
    { level: '低', users: riskCountMap.低, reason: '学习节奏轻微放缓', action: '自动提醒 + 每周短测' },
    { level: '稳定', users: riskCountMap.稳定, reason: '学习节奏稳定', action: '维持当前训练节奏' }
  ]

  return {
    overview: [
      kpi('学习用户规模', formatNumber(total), '+182'),
      kpi('周活跃学习用户', formatNumber(weeklyActiveCount), '+6.7%'),
      kpi('7日完课率', formatPercent(avgCompletion), '+2.1%'),
      kpi('问答采纳率', formatPercent(avgAccepted), '+1.4%'),
      kpi('高风险学习用户', formatNumber(highRiskCount), '-22'),
      kpi('人均学习时长', `${avgHours.toFixed(1)}h`, '+0.9h')
    ],
    stageFunnel,
    segmentDistribution,
    behaviorMetrics,
    riskBuckets
  }
}

const MODULE_RECORD_TARGET = 160
const ADMIN_USER_TARGET = 3000
const DOCUMENT_TARGET = 680
const ACTIVITY_TARGET = 260
const LEARNER_TARGET = 3000

adminData.modules = adminData.modules.map((module) => ({
  ...module,
  records: buildLargeRecordSet(
    module.records,
    module.id === 'admin-users' ? ADMIN_USER_TARGET : MODULE_RECORD_TARGET,
    module.id
  )
}))

adminData.activities = buildLargeActivities(adminData.activities, ACTIVITY_TARGET)
adminData.documentCenter.documents = buildLargeDocuments(adminData.documentCenter.documents, DOCUMENT_TARGET)
adminData.documentCenter.collections = rebuildCollections(adminData.documentCenter.documents)
adminData.userPortrait.records = buildLearnerProfiles(LEARNER_TARGET)

const userPortraitView = buildUserPortraitView(adminData.userPortrait.records)
adminData.userPortrait.overview = userPortraitView.overview
adminData.userPortrait.stageFunnel = userPortraitView.stageFunnel
adminData.userPortrait.segmentDistribution = userPortraitView.segmentDistribution
adminData.userPortrait.behaviorMetrics = userPortraitView.behaviorMetrics
adminData.userPortrait.riskBuckets = userPortraitView.riskBuckets

adminData.summary = adminData.summary.map((item) => {
  if (item.label === '知识库总数') return { ...item, value: '1,286', delta: '+18.4%' }
  if (item.label === '今日 AI 问答量') return { ...item, value: '2,380', delta: '+16.2%' }
  if (item.label === '回答准确率') return { ...item, value: '93.4%', delta: '+1.6%' }
  if (item.label === '平均响应时延') return { ...item, value: '768ms', delta: '-11.2%' }
  if (item.label === '安全拦截率') return { ...item, value: '4.1%', delta: '+0.7%' }
  if (item.label === '平台可用性 SLA') return { ...item, value: '99.97%', delta: '+0.11%' }
  return item
})

const adminUsersModule = adminData.modules.find((module) => module.id === 'admin-users')
if (adminUsersModule) {
  adminUsersModule.kpis = adminUsersModule.kpis.map((item) => {
    if (item.label === '管理员账号数') return { ...item, value: '3,286', delta: '+142' }
    if (item.label === 'MFA 覆盖率') return { ...item, value: '99.6%', delta: '+0.3%' }
    if (item.label === '可疑会话') return { ...item, value: '17', delta: '-5' }
    return item
  })
}

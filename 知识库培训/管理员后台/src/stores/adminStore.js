import { defineStore } from 'pinia'
import { adminData } from '../mock/adminData'

export const useAdminStore = defineStore('admin', {
  state: () => ({
    workspace: adminData.workspace,
    summary: adminData.summary,
    alerts: adminData.alerts,
    activities: adminData.activities,
    todo: adminData.todo,
    documentCenter: adminData.documentCenter,
    userPortrait: adminData.userPortrait,
    modules: adminData.modules,
    selectedRange: '7d'
  }),
  getters: {
    moduleMap: (state) =>
      state.modules.reduce((acc, item) => {
        acc[item.id] = item
        return acc
      }, {}),
    moduleGroups: (state) => {
      const grouped = {}
      state.modules.forEach((item) => {
        if (!grouped[item.category]) grouped[item.category] = []
        grouped[item.category].push(item)
      })
      return Object.entries(grouped).map(([name, items]) => ({
        name,
        items: items.sort((a, b) => a.title.localeCompare(b.title)).map((item) => ({
          ...item,
          routePath: `/modules/${item.id}`
        }))
      }))
    }
  },
  actions: {
    setRange(value) {
      this.selectedRange = value
    },
    runModuleAction(moduleId, actionLabel) {
      const module = this.modules.find((item) => item.id === moduleId)
      if (!module) return

      const now = new Date().toISOString().slice(0, 16).replace('T', ' ')
      module.events.unshift({
        time: now,
        severity: 'info',
        message: `已执行操作：${actionLabel}`
      })
      this.activities.unshift({
        time: now,
        actor: '系统管理员',
        action: `${module.title} - ${actionLabel}`,
        outcome: '已加入队列'
      })
      this.activities = this.activities.slice(0, 16)
    },
    toggleRecordStatus(moduleId, recordName) {
      const module = this.modules.find((item) => item.id === moduleId)
      if (!module) return

      const record = module.records.find((item) => item.name === recordName)
      if (!record) return

      const statusCycle = ['running', 'paused', 'draft']
      const nextIndex = (statusCycle.indexOf(record.status) + 1) % statusCycle.length
      record.status = statusCycle[nextIndex]
      record.updated = new Date().toISOString().slice(0, 10)
    }
  }
})

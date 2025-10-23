import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', () => {
  // 应用设置
  const appSettings = ref({
    version: '1.0.0',
    lastUpdateTime: new Date().toISOString(),
    debugMode: false,
  })

  // 临时设置（不持久化）
  const tempSettings = ref({
    currentPage: '',
    loading: false,
  })

  // 更新应用设置
  function updateAppSettings(updates: Partial<typeof appSettings.value>) {
    appSettings.value = { ...appSettings.value, ...updates }
  }

  // 更新临时设置
  function updateTempSettings(updates: Partial<typeof tempSettings.value>) {
    tempSettings.value = { ...tempSettings.value, ...updates }
  }

  return {
    appSettings,
    tempSettings,
    updateAppSettings,
    updateTempSettings,
  }
}, {
  // 持久化配置
  persist: {
    key: 'app-settings',
    storage: localStorage,
  }
})

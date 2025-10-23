import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface UserInfo {
  id: number
  name: string
  email: string
  avatar?: string
  role: string
}

export const useUserStore = defineStore('user', () => {
  // 用户信息
  const userInfo = ref<UserInfo | null>(null)
  const token = ref<string>('')
  const isLoggedIn = computed(() => !!token.value && !!userInfo.value)

  // 用户偏好设置
  const preferences = ref({
    theme: 'light' as 'light' | 'dark',
    language: 'zh-CN',
    sidebarCollapsed: false,
    notifications: true,
  })

  // 登录
  function login(user: UserInfo, authToken: string) {
    userInfo.value = user
    token.value = authToken
  }

  // 登出
  function logout() {
    userInfo.value = null
    token.value = ''
  }

  // 更新用户信息
  function updateUserInfo(updates: Partial<UserInfo>) {
    if (userInfo.value) {
      userInfo.value = { ...userInfo.value, ...updates }
    }
  }

  // 更新偏好设置
  function updatePreferences(updates: Partial<typeof preferences.value>) {
    preferences.value = { ...preferences.value, ...updates }
  }

  return {
    userInfo,
    token,
    isLoggedIn,
    preferences,
    login,
    logout,
    updateUserInfo,
    updatePreferences,
  }
}, {
  // 持久化配置
  persist: {
    key: 'user-store',
    storage: localStorage,
  }
})

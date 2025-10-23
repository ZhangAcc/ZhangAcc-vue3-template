import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
}, {
  // 持久化配置
  persist: {
    key: 'counter-store', // 自定义存储键名
    storage: localStorage, // 使用 localStorage
  }
})

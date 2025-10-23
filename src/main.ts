import './assets/main.css'
import 'virtual:uno.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createPersistedState } from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
import { registerEcharts } from '@/utils/registerEcharts.ts';

(async () => {
  const app = createApp(App)

  // 创建 Pinia 实例并配置持久化插件
  const pinia = createPinia()
  pinia.use(createPersistedState({
    // 全局配置
    storage: localStorage, // 使用 localStorage 存储
    key: (id) => `_${id}`, // 自定义存储键名
  }))

  app.use(pinia)
  app.use(router)
  // 注册echarts图表
  registerEcharts(app);
  app.mount('#app')
})();


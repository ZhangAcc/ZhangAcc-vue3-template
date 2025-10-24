// src/configs/vite/src/plugins/index.ts
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import UnoCSS from 'unocss/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'
import VueRouter from 'unplugin-vue-router/vite';

/**
 * 获取 Vite 插件配置
 */
export function getPlugins() {
  return [
    // Vue 相关插件
    vue(),
    vueJsx(),
    vueDevTools(),

    // CSS 框架
    UnoCSS(),

    // 自动导入 API
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        'pinia',
      ],
      dts: "./types/auto-imports.d.ts",
      eslintrc: {
        enabled: true, // 生成 .eslintrc-auto-import.json
      },
    }),

    // 自动导入组件
    Components({
      dts: "./types/components.d.ts", // 生成类型声明文件
      resolvers: [
        AntDesignVueResolver({
          importStyle: false, // css in js
        }),
        IconsResolver({
          prefix: 'i',
        }),
      ],
    }),

    // 图标
    Icons(),
    VueRouter({
      routesFolder: 'src/views',
      dts: "./types/routes.d.ts",
    }),
  ]
}

// 动态路由模块声明
// 支持常见的动态路由文件模式

// 支持 [...all].vue 格式（catch-all路由）
declare module '@/views/system/[...all].vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{
    path: string
  }>
  export default component
}

// 支持 [...slug].vue 格式
declare module '@/views/**/[...slug].vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{
    path: string
  }>
  export default component
}

// 支持 [id].vue 格式（参数路由）
declare module '@/views/**/[id].vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{
    id: string
  }>
  export default component
}

// 支持 [slug].vue 格式
declare module '@/views/**/[slug].vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{
    slug: string
  }>
  export default component
}

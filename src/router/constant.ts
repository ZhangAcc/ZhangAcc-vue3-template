// src/router/constant.ts
import type { RouteRecordRaw } from 'vue-router';

/**
 * 常量路由：不需要权限即可访问
 */
export const constantRoutes: RouteRecordRaw[] = [

  {
    path: '/:pathMatch(.*)*', // 匹配所有未找到的路径
    name: 'notFound',
    component: () => import('@/views/system/[...all].vue'),
    meta: {
      title: '页面不存在',
      layout: false,
    }
  }
];

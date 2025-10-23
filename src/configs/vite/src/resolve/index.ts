// src/configs/vite/src/resolve/index.ts
import { fileURLToPath, URL } from 'node:url'

/**
 * 获取路径别名配置
 */
export function getAliases() {
  return {
    '@': fileURLToPath(new URL('../../../..', import.meta.url)),
    '#': fileURLToPath(new URL('../../../../types', import.meta.url))
  }
}

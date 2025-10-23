// configs/vite/src/helper/index.ts

import type { ProxyOptions } from 'vite';

/**
 * 根据环境变量自动生成 Vite 代理配置
 * @param env - Vite 加载的环境变量对象
 * @param isProxy - 是否启用代理的总开关
 */
export function getServerProxy(env: Record<string, string>, isProxy: boolean) {
  // 如果总开关关闭，则不启用代理
  if (!isProxy) {
    return {};
  }

  // 约定：所有需要代理的 API 地址都以 'VITE_APP_API_' 开头
  const targetPrefix = 'VITE_APP_API_';
  const proxyKeys = Object.keys(env).filter(key => key.startsWith(targetPrefix));

  const serverProxy: Record<string, ProxyOptions> = {};

  for (const envKey of proxyKeys) {
    const urlString = env[envKey];
    if (!urlString) {
      console.error(`环境变量 ${envKey} 未定义，请检查你的 .env 文件`);
      continue;
    }
    const url = new URL(urlString);

    // 约定：代理的入口路径为 API 的路径名 + '/proxy'
    // 例如：/api/v1/proxy
    const proxyPath = `${url.pathname}/proxy`;

    // 防止重复定义
    if (proxyPath in serverProxy) {
      console.error(`代理键 ${proxyPath} 已存在，请检查你的 .env 文件`);
      continue;
    }

    serverProxy[proxyPath] = {
      // 代理目标：完整的 API 地址
      target: urlString,
      // 必须开启，才能让后端服务正确识别来源
      changeOrigin: true,
      // 路径重写：移除代理入口部分，将纯净的路径转发给后端
      // 例如：/api/v1/proxy/users -> /users
      rewrite: (path) => path.replace(proxyPath, ''),
      // 如果你的 API 是 https，但证书有问题，可以设置为 false
      secure: false,
    };
  }
  return serverProxy;
}

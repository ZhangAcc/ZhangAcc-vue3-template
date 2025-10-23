// configs/vite/src/config/application.ts

import { type UserConfig, defineConfig as defineViteConfig, loadEnv, mergeConfig } from 'vite';
import { getServerProxy } from '../helper/index';
import { getPlugins } from '../plugins/index';
import { getAliases } from '../resolve/index';

export function defineConfig(defineOptions: UserConfig = {}) {
  return defineViteConfig(({ mode, command }) => {
    const root = process.cwd();
    const env = loadEnv(mode, root);
    const isBuild = command === 'build';

    // 约定：从 .env 文件读取代理开关
    const { VITE_OPEN_PROXY } = env;

    // 仅在开发环境且开关为 'true' 时，才启用代理
    const useProxy = !isBuild && VITE_OPEN_PROXY === 'true';
    const serverProxy = getServerProxy(env, useProxy);

    const config: UserConfig = {
      plugins: getPlugins(),
      resolve: {
        alias: getAliases(),
      },
      server: {
        host: true,
        proxy: serverProxy,
      },
    };

    // 使用 mergeConfig 可以让你在具体项目的 vite.config.ts 中覆盖或扩展这里的配置
    return mergeConfig(config, defineOptions);
  });
}

# Vite 配置系统

这个配置系统提供了自动化的 Vite 代理配置功能。

## 使用方法

### 1. 创建环境变量文件

在项目根目录创建 `.env` 文件：

```env
# 开发环境配置
VITE_OPEN_PROXY=true

# API 代理配置
# 主 API 服务
VITE_APP_API_MAIN=http://localhost:3000/api

# 认证服务
VITE_APP_API_AUTH=http://localhost:3001/api

# 文件服务
VITE_APP_API_FILE=http://localhost:3002/api
```

### 2. 代理规则

- 环境变量以 `VITE_APP_API_` 开头
- 代理路径为 API 路径 + `/proxy`
- 通过 `VITE_OPEN_PROXY` 控制是否启用代理

### 3. 使用示例

```ts
// vite.config.ts
import { defineConfig } from './src/configs/vite/src'

export default defineConfig({
  // 你的项目特定配置
  plugins: [...],
  // 代理配置会自动合并
})
```

### 4. 代理效果

- 开发时访问 `/api/main/proxy/users` → 代理到 `http://localhost:3000/api/users`
- 访问 `/api/auth/proxy/login` → 代理到 `http://localhost:3001/api/login`
- 访问 `/api/file/proxy/upload` → 代理到 `http://localhost:3002/api/upload`

### 5. 环境变量说明

- `VITE_OPEN_PROXY`: 是否启用代理（true/false）
- `VITE_APP_API_*`: API 服务地址，支持多个服务

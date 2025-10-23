<div align="center">

# 🚀 ZhangAcc Admin

> 一个基于 Vue 3 + TypeScript + Vite 构建的现代化后台管理系统

[![Vue](https://img.shields.io/badge/Vue-3.5.22-4FC08D?style=flat-square&logo=vue.js)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![UnoCSS](https://img.shields.io/badge/UnoCSS-66.5.4-4F46E5?style=flat-square&logo=unocss)](https://unocss.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

## ✨ 项目特色

### 🎨 现代化技术栈

- **Vue 3** - 采用 Composition API 和 `<script setup>` 语法
- **TypeScript** - 完整的类型安全保障
- **Vite** - 极速的开发体验和构建工具
- **UnoCSS** - 原子化 CSS 引擎，按需生成样式
- **Pinia** - 现代化的状态管理，支持持久化

### 🛠️ 开发工具链

- **ESLint + Prettier** - 代码质量和格式化
- **Commitizen** - 规范化提交信息
- **Vitest** - 单元测试框架
- **Vue DevTools** - 开发调试工具

### 📊 数据可视化

- **ECharts** - 强大的图表库，支持多种图表类型
- **Vue-ECharts** - Vue 3 的 ECharts 封装
- **Liquid Fill** - 水球图特效

### 🌐 网络请求

- **Alova** - 轻量级请求库，支持缓存和状态管理
- **Axios** - HTTP 客户端适配器
- **请求拦截器** - 统一的错误处理和响应处理

## 🏗️ 项目架构

```
zhangAcc-admin/
├── 📁 src/
│   ├── 📁 api/              # API 接口层
│   │   ├── 📁 enum/         # 枚举定义
│   │   ├── 📁 request/      # 请求配置
│   │   ├── factory.ts       # 请求工厂
│   │   └── helper.ts        # 请求辅助函数
│   ├── 📁 assets/           # 静态资源
│   ├── 📁 components/       # 公共组件
│   ├── 📁 configs/          # 配置文件
│   ├── 📁 router/           # 路由配置
│   ├── 📁 stores/           # 状态管理
│   ├── 📁 utils/            # 工具函数
│   └── 📁 views/            # 页面组件
├── 📁 public/               # 公共资源
├── 📁 types/                # 类型定义
└── 📁 scripts/              # 构建脚本
```

## 🚀 快速开始

### 环境要求

- **Node.js** >= 20.19.0 或 >= 22.12.0
- **pnpm** >= 9.1.1

### 安装依赖

```bash
# 克隆项目
git clone <repository-url>
cd zhangAcc-admin

# 安装依赖
pnpm install
```

### 开发模式

```bash
# 启动开发服务器
pnpm dev

# 或者使用 npm
npm run dev
```

### 构建部署

```bash
# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 🧪 测试与质量

### 运行测试

```bash
# 单元测试
pnpm test:unit

# 代码检查
pnpm lint

# 代码格式化
pnpm format
```

### 提交规范

项目使用 [Commitizen](https://commitizen.github.io/cz-cli/) 规范提交信息：

```bash
# 使用交互式提交
pnpm commit
```

## 🎯 核心功能

### 🔐 用户管理

- 用户登录/登出
- 用户信息管理
- 权限控制
- 状态持久化

### 📊 数据可视化

- 多种图表类型支持
- 响应式图表设计
- 水球图特效
- 实时数据更新

### 🎨 UI/UX 设计

- 现代化界面设计
- 响应式布局
- 暗色/亮色主题
- 流畅的动画效果

### 🔧 开发体验

- 热重载开发
- TypeScript 类型提示
- ESLint 代码检查
- 自动格式化

## 📦 技术栈详情

### 前端框架

- **Vue 3.5.22** - 渐进式 JavaScript 框架
- **Vue Router 4.5.1** - 官方路由管理器
- **Pinia 3.0.3** - 状态管理库

### 构建工具

- **Vite 7.1.7** - 下一代前端构建工具
- **TypeScript 5.9.0** - JavaScript 的超集
- **UnoCSS 66.5.4** - 原子化 CSS 引擎

### UI 组件

- **Ant Design Vue 4.x** - 企业级 UI 组件库
- **VueUse 13.9.0** - Vue 组合式 API 工具集

### 数据可视化

- **ECharts 6.0.0** - 数据可视化图表库
- **Vue-ECharts 8.0.1** - Vue 3 的 ECharts 封装
- **ECharts LiquidFill 3.1.0** - 水球图插件

### 网络请求

- **Alova 3.3.4** - 轻量级请求库
- **Axios 1.12.2** - HTTP 客户端
- **@alova/adapter-axios 2.0.16** - Axios 适配器

### 开发工具

- **ESLint 9.33.0** - 代码检查工具
- **Prettier 3.6.2** - 代码格式化工具
- **Vitest 3.2.4** - 单元测试框架
- **Vue Test Utils 2.4.6** - Vue 测试工具

## 📄 许可证

本项目基于 [MIT](LICENSE) 许可证开源。

## 🙏 致谢

感谢以下开源项目的支持：

- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Vite](https://vitejs.dev/) - 下一代前端构建工具
- [UnoCSS](https://unocss.dev/) - 原子化 CSS 引擎
- [ECharts](https://echarts.apache.org/) - 数据可视化图表库
- [Ant Design Vue](https://antdv.com/) - 企业级 UI 组件库

---

<div align="center">
  <p>⭐ 如果这个项目对你有帮助，请给它一个星标！</p>
  <p>Made with ❤️ by ZhangAcc Team</p>
</div>

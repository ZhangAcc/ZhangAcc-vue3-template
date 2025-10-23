<template>
  <div class="space-y-6">
    <!-- 页面标题 -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <h1 class="text-2xl font-bold text-gray-900">关于系统</h1>
      <p class="text-gray-600 mt-2">了解管理后台系统的详细信息</p>
    </div>

    <!-- 系统信息 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">系统信息</h3>
        <div class="space-y-3">
          <div class="flex justify-between">
            <span class="text-gray-600">系统版本</span>
            <span class="font-medium">v1.0.0</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">构建时间</span>
            <span class="font-medium">2024-01-15</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">运行环境</span>
            <span class="font-medium">Production</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">数据库版本</span>
            <span class="font-medium">MySQL 8.0</span>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">技术栈</h3>
        <div class="space-y-3">
          <div class="flex items-center space-x-3">
            <icon-mdi-vuejs class="w-6 h-6 text-green-600" />
            <span class="text-gray-700">Vue 3 + TypeScript</span>
          </div>
          <div class="flex items-center space-x-3">
            <icon-mdi-lightning-bolt class="w-6 h-6 text-yellow-600" />
            <span class="text-gray-700">Vite 构建工具</span>
          </div>
          <div class="flex items-center space-x-3">
            <icon-mdi-palette class="w-6 h-6 text-blue-600" />
            <span class="text-gray-700">UnoCSS 样式框架</span>
          </div>
          <div class="flex items-center space-x-3">
            <icon-mdi-router class="w-6 h-6 text-purple-600" />
            <span class="text-gray-700">Vue Router 路由</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 开发团队 -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">开发团队</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <icon-mdi-account class="w-6 h-6 text-white" />
          </div>
          <div>
            <p class="font-medium text-gray-900">张三</p>
            <p class="text-sm text-gray-600">前端开发工程师</p>
          </div>
        </div>
        <div class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div class="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
            <icon-mdi-account class="w-6 h-6 text-white" />
          </div>
          <div>
            <p class="font-medium text-gray-900">李四</p>
            <p class="text-sm text-gray-600">后端开发工程师</p>
          </div>
        </div>
        <div class="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div class="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
            <icon-mdi-account class="w-6 h-6 text-white" />
          </div>
          <div>
            <p class="font-medium text-gray-900">王五</p>
            <p class="text-sm text-gray-600">UI/UX 设计师</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 联系方式 -->
    <div class="bg-white rounded-lg shadow-sm p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">联系方式</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex items-center space-x-3">
          <icon-mdi-email class="w-5 h-5 text-blue-600" />
          <span class="text-gray-700">admin@example.com</span>
        </div>
        <div class="flex items-center space-x-3">
          <icon-mdi-phone class="w-5 h-5 text-green-600" />
          <span class="text-gray-700">+86 138-0000-0000</span>
        </div>
        <div class="flex items-center space-x-3">
          <icon-mdi-map-marker class="w-5 h-5 text-red-600" />
          <span class="text-gray-700">北京市朝阳区</span>
        </div>
        <div class="flex items-center space-x-3">
          <icon-mdi-github class="w-5 h-5 text-gray-600" />
          <span class="text-gray-700">github.com/example</span>
        </div>
      </div>
    </div>
  </div>
</template>

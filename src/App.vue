<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-gray-50 w-full">
    <header class="bg-white shadow-sm">
      <div class="container mx-auto px-4 py-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <img alt="Vue logo" class="w-16 h-16" src="@/assets/logo.svg" />
            <h1 class="text-2xl font-bold text-gray-900">Vue Admin</h1>
          </div>

          <nav class="flex space-x-6">
            <RouterLink to="/"
              class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              active-class="bg-blue-100 text-blue-700">
              Home
            </RouterLink>
            <RouterLink to="/about"
              class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              active-class="bg-blue-100 text-blue-700">
              About
            </RouterLink>
          </nav>
        </div>
      </div>
    </header>

    <main class="container mx-auto px-4 py-8">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
/* UnoCSS 已经处理了大部分样式，这里只保留必要的自定义样式 */
</style>

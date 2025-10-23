import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(), // 默认预设，包含 Tailwind CSS 兼容的工具类
    presetAttributify(), // 属性化模式，支持 <div bg="blue-400" text="white"> 语法
    presetIcons(), // 图标预设，支持各种图标库
  ],
  rules: [
    // 自定义规则
    ['text-shadow', { 'text-shadow': '0 2px 4px rgba(0,0,0,0.10)' }],
    ['text-shadow-md', { 'text-shadow': '0 4px 8px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)' }],
    ['text-shadow-lg', { 'text-shadow': '0 15px 35px rgba(0,0,0,0.12), 0 5px 15px rgba(0,0,0,0.07)' }],
    ['text-shadow-none', { 'text-shadow': 'none' }],
  ],

  safelist: [
    // 安全列表，确保这些类始终被包含
    'text-red-500',
    'text-green-500',
    'text-blue-500',
    'text-yellow-500',
    'text-purple-500',
    'text-pink-500',
    'text-indigo-500',
    'text-gray-500',
    'bg-red-500',
    'bg-green-500',
    'bg-blue-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-gray-500',
  ],
})

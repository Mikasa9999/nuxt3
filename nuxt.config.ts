// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt', // 启用 Tailwind CSS 模块
  ],

  runtimeConfig: {
    DASHSCOPE_API_KEY: process.env.DASHSCOPE_API_KEY, // 仅服务端可见
  },
  
  plugins: ['~/plugins/element-plus.js'],
})

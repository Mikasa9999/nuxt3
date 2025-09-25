// plugins/element-plus.js

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css' // 引入 Element Plus 的样式

import * as ElementPlusIconsVue from '@element-plus/icons-vue' // 引入 Element Plus 图标库

export default defineNuxtPlugin(nuxtApp => {
  // 全局注册 Element Plus
  nuxtApp.vueApp.use(ElementPlus)

  // 全局注册所有图标
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    nuxtApp.vueApp.component(key, component)
  }

  
})

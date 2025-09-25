<template>
  <el-container style="height: 100vh">
    <!-- 左侧边栏 -->
     <el-aside width="200px"  class="bg-gray-800 text-white h-full">
      <div class="p-4 text-lg font-bold">文生图</div>
      <el-menu
        :default-active="route.path"
        background-color="bg-gray-800"
        text-color="#fff"
        active-text-color="#409eff"
        class="el-menu-vertical-demo"
        :router="true" 
      >
        <el-menu-item index="/">首页</el-menu-item>
        <el-menu-item index="/generate">生成</el-menu-item>
        <el-menu-item index="/favorates">收藏</el-menu-item>
        <el-menu-item index="/about">关于</el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧内容 -->
    <el-container>
      <el-header
        class="flex items-center justify-between 
              bg-gray-300
              shadow-md px-6 py-3"
      >
        <!-- 左侧标题 -->
   

        <!-- 右侧用户信息 -->
          <div class="flex items-center space-x-3">
          <span class="text-gray-800 font-medium">
            {{ userStore.user?.nickname || '游客' }}
          </span>
          <el-avatar size="small" src="/2.png" />
        </div>

        <el-button
            type="text"
            class="text-red-500"
            @click="logout"
          >
            退出登录
          </el-button>

      </el-header>

      <el-main class="p-6 bg-gray-100 min-h-screen">
        <NuxtPage /> <!-- 页面内容会显示在这里 -->
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref, watch } from 'vue'
import { useUserStore } from '~/stores/user'
const userStore = useUserStore()
const route = useRoute()
const activeMenu = ref(route.path)

// 监听路由变化，更新激活菜单
watch(
  () => route.path,
  (newPath) => {
    activeMenu.value = newPath
  }
)

const logout = () => {
  // 执行退出登录操作，比如清除用户信息和token
  userStore.$reset()  // 清空 Pinia 状态
  // 进行路由跳转到登录页
  navigateTo('/')
}
</script>

<style scoped>
.el-menu-vertical-demo {
  border-right: none;
}
</style>

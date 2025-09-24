<template>
  <el-container style="height: 100vh">
    <!-- 左侧边栏 -->
     <el-aside width="200px" class="bg-gray-800 text-white">
      <div class="p-4 text-lg font-bold">文生图</div>
      <el-menu
        :default-active="route.path"
        background-color="#1f2937"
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
              bg-gradient-to-r from-gray-100 via-gray-300 to-gray-500 
              shadow-md px-6 py-3"
      >
        <!-- 左侧标题 -->
        <h1 class="text-xl font-bold text-gray-800">我的系统</h1>

        <!-- 右侧用户信息 -->

      </el-header>

      <el-main class="p-6 bg-gray-100">
        <NuxtPage /> <!-- 页面内容会显示在这里 -->
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref, watch } from 'vue'

const route = useRoute()
const activeMenu = ref(route.path)

// 监听路由变化，更新激活菜单
watch(
  () => route.path,
  (newPath) => {
    activeMenu.value = newPath
  }
)
</script>

<style scoped>
.el-menu-vertical-demo {
  border-right: none;
}
</style>

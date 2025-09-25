<script setup lang="ts">
const version = 'v1.0.0' // 你可以改成动态读取 package.json 的版本
</script>

<template>
  <div class="max-w-8xl h-full mx-auto p-6 bg-white rounded shadow">
    <h1 class="text-3xl font-bold mb-6 text-gray-800">关于本项目</h1>

    <!-- 作者信息 -->
    <section class="mb-6 flex items-center space-x-4">
      <el-avatar
        size="large"
        src="/1.png"
        class="shadow-md"
      />
      <div>
        <p class="text-gray-700 font-semibold">👨‍💻 作者昵称：light</p>
        <p class="text-gray-600">📧 联系方式：3203193790@qq.com</p>
        <p class="text-gray-600">
          🌐 GitHub:
          <a href="https://github.com/Mikasa9999" target="_blank" class="text-blue-500">
            https://github.com/Mikasa9999
          </a>
        </p>
      </div>
    </section>

    <!-- 项目介绍 -->
    <section class="mb-6">
      <h2 class="text-xl font-semibold mb-2 text-gray-700">项目简介</h2>
      <p class="text-gray-600 leading-relaxed">
        本项目是一个基于 <b>Nuxt 3 + Vue 3</b> 的全栈应用，集成了
        <b>通义万相</b> 的文生图功能，用户可以输入提示词自动生成图片。
        同时支持用户注册登录、收藏图片、下载等功能。
      </p>
    </section>

    <!-- 技术栈 -->
    <section class="mb-6">
      <h2 class="text-xl font-semibold mb-2 text-gray-700">技术栈</h2>
      <ul class="list-disc pl-6 text-gray-600">
        <li>前端：Nuxt 3, Vue 3, Tailwind CSS, Element Plus</li>
        <li>状态管理：Pinia</li>
        <li>后端：Express + SQLite</li>
        <li>AI 服务：阿里云 DashScope (通义万相)</li>
      </ul>
    </section>

    <!-- 致谢 -->
    <section class="mb-6">
      <h2 class="text-xl font-semibold mb-2 text-gray-700">致谢</h2>
      <p class="text-gray-600">
        特别感谢 <b>阿里云 DashScope</b> 提供的 API，
        以及 <b>开源社区</b> 的支持，让本项目得以顺利完成 🎉
      </p>
    </section>

    <!-- 版本信息 -->
    <section class="text-right text-sm text-gray-500">
      当前版本：{{ version }}
    </section>
  </div>
</template>

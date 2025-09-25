<template>
  <div class="flex  flex-col  bg-gray-100 p-8">
    <!-- 标题 -->
    <h1 class="text-2xl font-bold text-blue-600 mb-8">欢迎使用通义万象文生图！</h1>
<br >
<br >
    <!-- 轮播图 -->
   <div class="block w-[1000px] text-center mx-auto bg-blue-200">
      <el-carousel height="500px"   >
        <el-carousel-item v-for="item in banners" :key="item.id">
          <div class="relative w-full h-full">
            <!-- 图片 -->
            <img
              :src="item.image"
              alt="banner"
              class="w-full h-full object-cover "
            />

            <!-- 文字覆盖层 -->
            <div
              class="absolute bottom-5 left-0 w-full text-white text-center py-2 rounded-b-lg"
            > 
              <p class="text-2xl text-red-800 !text-red-800">{{ item.text }}</p>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
     <br>
     <br>
     <br>
    


<div class="text-center mb-8">
      <h2 class="text-xl font-semibold text-gray-700 mb-4">体验不同风格的文字生成图片</h2>
      <p class="text-gray-600">
        我们提供了多种风格的文字生成图片体验，您可以选择合适的风格进行创作。点击以下链接开始您的创作之旅，登录后可以收藏您的作品。
      </p>
    </div>

    <!-- 下划线链接 -->
    <div class="flex justify-center space-x-4">
      <span class="text-blue-500 cursor-pointer underline" @click="navigateTo('/generate')">
        去体验
      </span>
      <span class="text-blue-500 cursor-pointer underline" @click="navigateTo('/1/login')">
        去登录
      </span>
    </div>

</div>

  
</template>

<script setup lang="ts">
const banners = [
  {
    id: 1,
    text: '中国画',
    image: '/images/1.png'
  },
  {
    id: 2,
    text: '动画风',
    image: '/images/2.png'
  },
  {
    id: 3,
    text: '素描',
    image: '/images/3.png'
  },
  {
    id: 4,
    text: '写实',
    image: '/images/4.png'
  }
]

const goLogin = () => {
  navigateTo('/login')
}
</script>

<style scoped>
/* 调整文字 */
.el-carousel__item p {
  color: #475669;
  margin: 0;
  text-align: center;
}

/* 偶数、奇数项不同背景色 */
.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}
.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>

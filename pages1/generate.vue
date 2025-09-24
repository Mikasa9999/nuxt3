<template>
  <div class="flex  flex-col  min-h-screen bg-gray-100 p-8">
    <!-- 标题 -->
    <h1 class="text-3xl font-bold text-gray-800 mb-8">生成</h1>

    <!-- 轮播图 -->
   <div class="block w-[600px] text-center mx-auto bg-blue-200">
      <el-carousel height="300px"  indicator-position="outside" >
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
              class="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 text-white text-center py-2 rounded-b-lg"
            >
              <p class="text-base font-semibold">{{ item.text }}</p>
            </div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
     <br>
     <br>
     <br>
    
<div class="flex justify-center">
  <el-button type="primary" @click="navigateTo('/1/login')" class="w-48">
    去登录
  </el-button>
</div>

  </div>
</template>

<script setup lang="ts">
const banners = [
  {
    id: 1,
    text: '轻松管理任务，高效办公',
    image: '/images/1.png'
  },
  {
    id: 2,
    text: '数据报表，一目了然',
    image: '/images/2.png'
  },
  {
    id: 3,
    text: '团队协作，畅快沟通',
    image: '/images/3.png'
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

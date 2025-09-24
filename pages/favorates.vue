<script setup lang="ts">
import { onMounted } from 'vue'
import { useFavoritesStore } from '~/stores/favorates'
import { useUserStore } from '~/stores/user'
import { ElMessage } from 'element-plus'

const favoritesStore = useFavoritesStore()
const userStore = useUserStore()

// 页面加载时，从后端加载收藏
onMounted(() => {
  if (userStore.user?.id) {
    favoritesStore.fetchFavorites(userStore.user.id)
  } else {
    ElMessage.warning('请先登录再查看收藏')
  }
})

const handleDelete = (id: number) => {
  favoritesStore.removeFavorite(id)
}
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-6">我的收藏</h1>

    <!-- 如果没有收藏 -->
    <el-empty
      v-if="favoritesStore.favorites.length === 0"
      description="暂无收藏"
    />

    <!-- 展示收藏的图片 -->
    <div
      v-else
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <el-card
        v-for="item in favoritesStore.favorites"
        :key="item.id"
        class="shadow-lg"
      >
        <img
          :src="item.url"
          :alt="item.title || '收藏图片'"
          class="w-full h-40 object-cover rounded"
        />
        <div class="flex justify-between items-center mt-3">
          <span class="text-gray-700 truncate">
            {{ item.title || '未命名' }}
          </span>
          <el-button
            type="danger"
            size="small"
            @click="handleDelete(item.id)"
          >
            删除
          </el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>

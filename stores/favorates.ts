// stores/favorates.ts
import { defineStore } from 'pinia'
import { ElMessage } from 'element-plus'

export interface FavoriteImage {
  id: number
  url: string
  title?: string
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    favorites: [] as FavoriteImage[]
  }),

  actions: {
    // 加载收藏（从后端取）
    async fetchFavorites(userId: number) {
      try {
        // ✅ 改成路径参数 /api/favorites/:userId
        const res = await $fetch<FavoriteImage[]>(`/backend/api/favorites/${userId}`)
        this.favorites = res
      } catch (err) {
        console.error(err)
        ElMessage.error('加载收藏失败 ❌')
      }
    },

    // 添加收藏（保存到后端 + 本地更新）
    async addFavorite(userId: number, image: { url: string; title?: string }) {
      try {
        const res = await $fetch<FavoriteImage>('/backend/api/favorites', {
          method: 'POST',
          body: {
            userId,
            url: image.url,
            title: image.title || ''
          }
        })
        this.favorites.push(res)
        ElMessage.success('收藏成功 ✅')
      } catch (err) {
        console.error(err)
        ElMessage.error('收藏失败 ❌')
      }
    },

    // 删除收藏（后端删除 + 本地更新）
    async removeFavorite(id: number) {
      try {
        await $fetch(`/backend/api/favorites/${id}`, {
          method: 'DELETE'
        })
        this.favorites = this.favorites.filter(f => f.id !== id)
        ElMessage.success('已删除收藏')
      } catch (err) {
        console.error(err)
        ElMessage.error('删除失败 ❌')
      }
    },

    // 清空收藏（本地）
    clearFavorites() {
      this.favorites = []
    }
  }
})

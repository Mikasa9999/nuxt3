import { defineStore } from 'pinia'

interface User {
  id: number
  email: string
  nickname: string
  token: string
}

export const useUserStore = defineStore('user', {
  state: (): { user: User | null } => ({
    user: null
  }),

  actions: {
    setUser(user: User) {
      this.user = user
    },
    clearUser() {
      this.user = null
    }
  },
  persist: true
  // 如果你装了 pinia-plugin-persistedstate，可以让数据存到 localStorage
})

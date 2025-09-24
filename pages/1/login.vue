<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import { useUserStore } from '~/stores/user'

const userStore = useUserStore()


definePageMeta({
  layout: 'blank'   // 指定用 blank.vue
})

const form = reactive({
  email: '',
  password: ''
})

const formRef = ref<FormInstance>()

const rules: FormRules = {
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: ['blur', 'change'] }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}


interface LoginResponse {
  message: string
  token: string
  user: {
    id: number
    email: string
    nickname: string
  }
}

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        const res = await $fetch<LoginResponse>('http://localhost:3001/backend/api/login', {//后续改成相对路径
          method: 'POST',
          body: { email: form.email, password: form.password }
        })

        // 保存用户信息到 store
        userStore.setUser({
          id: res.user.id,
          email: res.user.email,
          nickname: res.user.nickname,
          token: res.token
        })

        ElMessage.success(`欢迎回来，${res.user.nickname} 🎉`)
        navigateTo('/')
      } catch (err: any) {
        ElMessage.error(err?.data?.error || '登录失败')
      }
    }
  })
}

</script>


<template>
  <!-- 外层容器：占满全屏并用 flex 居中 -->
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <!-- 卡片 -->
    <el-card
      class="shadow-lg rounded-lg p-6"
      :style="{ width: '400px', height: '320px' }"
    >
      <h2 class="text-center text-xl font-bold mb-6">用户登录</h2>

      <el-form
        :model="form"
        :rules="rules"
        ref="formRef"
        label-width="65px"
      >
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" clearable />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>

       <div class="flex justify-center mt-4">
        <el-button type="primary" @click="onSubmit" class="w-2/3">
            登录
        </el-button>
        </div>

      </el-form>

      <!-- 提示文字：跳转注册 -->
      <p class="text-center mt-4 text-sm text-gray-600">
        还没有账号？
        <a
          class="text-blue-500 hover:underline cursor-pointer"
          @click="navigateTo('/1/register')"
        >
          去注册
        </a>
      </p>
    </el-card>
  </div>
</template>



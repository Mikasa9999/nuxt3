<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'

definePageMeta({
  layout: 'blank' // 使用 blank.vue 布局
})

const form = reactive({
  email: '',
  nickname: '',
  password: ''
})

const formRef = ref<FormInstance>()

const rules: FormRules = {
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: ['blur', 'change'] }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { min: 2, message: '昵称至少 2 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) {
      try {
        const res = await $fetch('/backend/api/register', {
          method: 'POST',
          body: {
            email: form.email,
            password: form.password,
            nickname: form.nickname
          }
        })
        ElMessage.success('注册成功 🎉')
        console.log('注册返回:', res)
        navigateTo('/1/login') // 注册后跳转到登录页
      } catch (err: any) {
        ElMessage.error(err?.data?.error || '注册失败')
      }
    } else {
      ElMessage.error('请检查表单输入')
    }
  })
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <el-card class="shadow-lg rounded-lg p-6" :style="{ width: '400px' }">
      <h2 class="text-center text-xl font-bold mb-6">用户注册</h2>

      <el-form
        :model="form"
        :rules="rules"
        ref="formRef"
        label-width="65px"
      >
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" clearable />
        </el-form-item>

        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="form.nickname" placeholder="请输入昵称" clearable />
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
            注册
        </el-button>
        </div>

      </el-form>
    </el-card>
  </div>
</template>

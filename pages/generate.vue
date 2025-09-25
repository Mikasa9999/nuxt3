<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const form = ref({
  prompt: '',
  style: '<auto>',
  size: '1024*1024'
})

const loading = ref(false)
const imageUrl = ref<string | null>(null)

// 调试日志
const logs = ref<string[]>([])
const log = (...args: any[]) => {
  console.log(...args)
  logs.value.unshift(
    `[${new Date().toLocaleTimeString()}] ` +
    args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')
  )
  if (logs.value.length > 200) logs.value.pop()
}

const styles = [
  { label: '自动', value: '<auto>' },
  { label: '摄影', value: '<photography>' },
  { label: '人像写真', value: '<portrait>' },
  { label: '3D卡通', value: '<3d cartoon>' },
  { label: '动画', value: '<anime>' },
  { label: '油画', value: '<oil painting>' },
  { label: '水彩', value: '<watercolor>' },
  { label: '素描', value: '<sketch>' },
  { label: '中国画', value: '<chinese painting>' },
  { label: '扁平插画', value: '<flat illustration>' }
]

const sizes = [
  { label: '1024x1024', value: '1024*1024' },
  { label: '720x1280', value: '720*1280' },
  { label: '768x1152', value: '768*1152' },
  { label: '1280x720', value: '1280*720' }
]

// 小工具
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
const getStatus = (q: any) =>
  q?.output?.task_status || q?.status || q?.task_status || 'UNKNOWN'
const getImageUrl = (q: any) => q?.output?.results?.[0]?.url

// 核心：生成 + 轮询（带调试 & 超时）
const generateImage = async () => {
  loading.value = true
  imageUrl.value = null
  logs.value = []
  try {
    log('➡️ 请求 /api/generate', { ...form.value })

    // 1. 创建任务
    const res: any = await $fetch('/api/generate', {
      method: 'POST',
      body: {
        prompt: form.value.prompt,
        style: form.value.style,
        size: form.value.size
      }
    })
    log('🟢 生成任务响应:', res)

    const taskId = res?.output?.task_id
    if (!taskId) {
      ElMessage.error('未拿到 task_id，请看控制台/调试面板日志')
      return
    }
    log('📌 task_id =', taskId)

    // 2. 轮询查询
    const INTERVAL = 5000     // 建议 5s
    const MAX_RETRIES = 24    // 最多轮询 2 分钟
    let status = 'PENDING'

    for (let i = 1; i <= MAX_RETRIES; i++) {
      log(`⏳ 第 ${i}/${MAX_RETRIES} 次查询，当前状态: ${status}，等待 ${INTERVAL}ms`)
      await sleep(INTERVAL)

      let query: any
      try {
        query = await $fetch(`/api/query/${taskId}`)
      } catch (e: any) {
        log('❌ 查询接口错误:', e?.data || e?.message || e)
        continue
      }

      log('🔍 查询结果:', query)
      status = getStatus(query)
      log('ℹ️ 解析到的状态:', status, 'request_id:', query?.request_id)

      if (status === 'SUCCEEDED') {
        const url = getImageUrl(query)
        if (!url) {
          log('⚠️ SUCCEEDED 但未返回图片 URL，完整响应：', query)
          ElMessage.warning('生成成功但没有返回图片 URL，请查看日志')
          return
        }
        imageUrl.value = url
        ElMessage.success('图片生成成功 ✅')
        log('✅ 图片 URL:', url)
        return
      }

      if (status === 'FAILED') {
        log('❌ 任务失败，完整响应：', query)
        ElMessage.error('生成失败 ❌')
        return
      }
    }

    // 超时
    ElMessage.error('查询超时，请稍后重试或更换提示词/分辨率')
    log('⏰ 超过最大轮询次数，结束')
  } catch (err: any) {
    console.error(err)
    log('💥 前端捕获异常:', err?.data || err?.message || err)
    ElMessage.error('请求失败，请检查服务端日志')
  } finally {
    loading.value = false
  }
}

// 下载
const downloadImage = () => {
  if (!imageUrl.value) return
  const a = document.createElement('a')
  a.href = imageUrl.value
  a.download = 'generated_image.png'
  a.click()
}

const userStore = useUserStore()

// 添加收藏
const addToFavorites = async (title: string, url: string) => {
  if (!userStore.user?.id) {
    ElMessage.error('请先登录')
    return
  }

  try {
    await $fetch('/backend/api/favorites', {
      method: 'POST',
      body: {
        userId: userStore.user.id,
        title,
        url
      }
    })
    ElMessage.success('已收藏 ✅')
  } catch (err) {
    console.error(err)
    ElMessage.error('收藏失败 ❌')
  }
}
</script>


<template>
  <div class="p-6 flex flex-col md:flex-row gap-6 ">
    <!-- 左侧选择区域 -->
    <div class="flex-none bg-white p-6 rounded-lg shadow-md w-full md:w-1/3 h-full ">
      <h1 class="text-2xl font-bold text-gray-500 mb-6">通义万相 - 文生图</h1>

      <el-form :model="form" label-width="100px">
        <el-form-item label="提示词">
          <el-input
            v-model="form.prompt"
            type="textarea"
            :rows="10"
            placeholder="请输入描述，例如：一只坐着的橘黄色猫"
            class="w-full"
          />
        </el-form-item>

        <el-form-item label="风格">
          <el-select v-model="form.style" placeholder="选择风格" class="w-full">
            <el-option
              v-for="item in styles"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="分辨率">
          <el-select v-model="form.size" placeholder="选择分辨率" class="w-full">
            <el-option
              v-for="item in sizes"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="generateImage" :loading="loading" class="w-full">
            生成图片
          </el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 右侧展示区域 -->
    <div class="flex-1 bg-gray-50 p-6 rounded-lg shadow-md w-full h-full min-h-[700px]" >
      <h2 v-if="imageUrl" class="text-lg font-bold text-gray-800 mb-4">生成结果</h2>
      <div v-if="imageUrl" class="flex justify-center items-center flex-col gap-4">
        <img :src="imageUrl" alt="生成结果" class="max-w-full h-auto rounded-lg shadow-lg" />

        <div class="flex gap-4 mt-4">
          <el-button type="success" @click="addToFavorites(form.prompt, imageUrl!)">收藏</el-button>
          <el-button type="info" @click="downloadImage">下载</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

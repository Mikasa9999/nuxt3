export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const { id } = event.context.params! // 动态路由参数

  try {
    const res = await $fetch(`https://dashscope.aliyuncs.com/api/v1/tasks/${id}`, {
      headers: {
        'Authorization': `Bearer ${config.DASHSCOPE_API_KEY}`
      }
    })

    return res
  } catch (err: any) {
    return { error: err.message }
  }
})

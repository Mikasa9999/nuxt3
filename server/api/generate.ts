export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody(event)

  try {
    const res = await $fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text2image/image-synthesis', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.DASHSCOPE_API_KEY}`,
        'X-DashScope-Async': 'enable'
      },
      body: {
        model: 'wanx-v1',
        input: { prompt: body.prompt },
        parameters: {
          style: body.style,
          size: body.size,
          n: 1
        }
      }
    })

    return res
  } catch (err: any) {
    return { error: err.message }
  }
})

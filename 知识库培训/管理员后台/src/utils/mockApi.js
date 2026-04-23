export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function mockApiRequest(options = {}) {
  const { delayMs = 900, failRate = 0.25 } = options
  await delay(delayMs)
  if (Math.random() < failRate) {
    throw new Error('接口调用失败，请稍后重试')
  }
  return { ok: true, at: Date.now() }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function isRetryableError(error) {
  const status = error?.status
  const message = String(error?.message || '')
  return status === 503 || status === 429 || /high demand|try again later|unavailable|overloaded/i.test(message)
}

function isModelUnavailableError(error) {
  const status = error?.status
  const message = String(error?.message || '')
  return status === 404 || /no longer available|not found|is not found/i.test(message)
}

async function withRetries(run, { retries = 2, delayMs = 800 } = {}) {
  let lastError
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await run()
    } catch (error) {
      lastError = error
      if (!isRetryableError(error) || attempt === retries) throw error
      await sleep(delayMs * (attempt + 1))
    }
  }
  throw lastError
}

module.exports = { sleep, isRetryableError, isModelUnavailableError, withRetries }

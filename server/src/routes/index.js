const { Router } = require('express')

function createHealthRoutes(providers) {
  const router = Router()
  router.get('/health', (_request, response) => {
    response.json({
      ok: true,
      aiEnabled: providers.aiEnabled,
      provider: providers.provider,
    })
  })
  return router
}

module.exports = { createHealthRoutes }

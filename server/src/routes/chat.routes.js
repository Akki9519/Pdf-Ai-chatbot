const { Router } = require('express')

function createChatRoutes(chatController) {
  const router = Router()
  router.get('/documents/:documentId/history', chatController.history)
  router.post('/chat', chatController.answer)
  return router
}

module.exports = { createChatRoutes }

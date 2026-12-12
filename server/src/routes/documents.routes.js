const { Router } = require('express')
const { upload } = require('../middleware/upload')

function createDocumentRoutes(documentController) {
  const router = Router()
  router.get('/', documentController.list)
  router.post('/', upload.single('file'), documentController.upload)
  router.delete('/:documentId', documentController.remove)
  return router
}

module.exports = { createDocumentRoutes }

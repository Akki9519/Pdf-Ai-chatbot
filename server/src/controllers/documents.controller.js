const { asyncHandler } = require('../middleware/asyncHandler')

function createDocumentController({ documentService, documentRepository }) {
  return {
    list: asyncHandler(async (_request, response) => {
      response.json(await documentRepository.listDocuments())
    }),
    upload: asyncHandler(async (request, response) => {
      if (!request.file || request.file.mimetype !== 'application/pdf') {
        return response.status(400).json({ error: 'Please upload a PDF file.' })
      }
      response.status(201).json(await documentService.indexPdf(request.file))
    }),
    remove: asyncHandler(async (request, response) => {
      const { documentId } = request.params
      if (!(await documentRepository.getDocument(documentId))) {
        return response.status(404).json({ error: 'Document not found.' })
      }
      await documentRepository.deleteDocument(documentId)
      response.status(204).send()
    }),
  }
}

module.exports = { createDocumentController }

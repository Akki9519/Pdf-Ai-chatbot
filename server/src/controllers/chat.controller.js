const { asyncHandler } = require('../middleware/asyncHandler')

function createChatController({ chatService, documentRepository }) {
  return {
    history: asyncHandler(async (request, response) => {
      const { documentId } = request.params
      if (!(await documentRepository.getDocument(documentId))) {
        return response.status(404).json({ error: 'Document not found.' })
      }
      const conversation = await documentRepository.getLatestConversation(documentId)
      if (!conversation) {
        return response.json({ conversationId: null, messages: [] })
      }
      response.json({
        conversationId: conversation.id,
        messages: await documentRepository.getMessages(conversation.id),
      })
    }),
    answer: asyncHandler(async (request, response) => {
      const { question, documentId, conversationId, history = [] } = request.body
      if (!question || typeof question !== 'string') {
        return response.status(400).json({ error: 'A question is required.' })
      }
      if (documentId && !(await documentRepository.getDocument(documentId))) {
        return response.status(404).json({ error: 'Document not found.' })
      }
      response.json(
        await chatService.answer({
          question,
          documentId,
          conversationId,
          history: Array.isArray(history) ? history : [],
        }),
      )
    }),
  }
}

module.exports = { createChatController }

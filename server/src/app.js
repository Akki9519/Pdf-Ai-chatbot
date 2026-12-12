const cors = require('cors')
const express = require('express')
const { clientOrigin } = require('./config/env')
const { createChatController } = require('./controllers/chat.controller')
const { createDocumentController } = require('./controllers/documents.controller')
const { prisma } = require('./db/prisma')
const { InMemoryVectorStore } = require('./lib/vectorStore')
const { errorHandler } = require('./middleware/errorHandler')
const { createAiProviders } = require('./providers')
const { DocumentRepository } = require('./repositories/document.repository')
const { createChatRoutes } = require('./routes/chat.routes')
const { createDocumentRoutes } = require('./routes/documents.routes')
const { createHealthRoutes } = require('./routes')
const { ChatService } = require('./services/chat.service')
const { DocumentService } = require('./services/documents.service')

function createApp() {
  const app = express()
  const documentRepository = new DocumentRepository(prisma)
  const providers = createAiProviders()
  const documentService = new DocumentService({
    store: documentRepository,
    embeddings: providers.embeddings,
  })
  const chatService = new ChatService({
    store: documentRepository,
    vectorStore: new InMemoryVectorStore(documentRepository),
    embeddings: providers.embeddings,
    llm: providers.llm,
  })
  const documentController = createDocumentController({ documentService, documentRepository })
  const chatController = createChatController({ chatService, documentRepository })

  app.use(cors({ origin: clientOrigin }))
  app.use(express.json({ limit: '1mb' }))
  app.use('/api', createHealthRoutes(providers))
  app.use('/api/documents', createDocumentRoutes(documentController))
  app.use('/api', createChatRoutes(chatController))
  app.use(errorHandler)

  return { app, providers }
}

module.exports = { createApp }

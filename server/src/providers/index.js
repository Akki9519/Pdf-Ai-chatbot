const OpenAI = require('openai')
const { GoogleGenerativeAI } = require('@google/generative-ai')
const {
  aiProvider,
  geminiApiKey,
  chatModel,
  embeddingModel,
  openAiApiKey,
  openAiChatModel,
  openAiEmbeddingModel,
} = require('../config/env')
const { GeminiEmbeddingProvider } = require('./embeddings/geminiEmbeddingProvider')
const { GeminiLlmProvider } = require('./llm/geminiLlmProvider')
const { OpenAiEmbeddingProvider } = require('./embeddings/openAiEmbeddingProvider')
const { OpenAiLlmProvider } = require('./llm/openAiLlmProvider')

function createAiProviders() {
  if (aiProvider === 'openai') {
    if (!openAiApiKey.trim()) {
      throw new Error('AI_PROVIDER=openai but OPENAI_API_KEY is missing in server/.env')
    }
    const client = new OpenAI({ apiKey: openAiApiKey.trim() })
    return {
      embeddings: new OpenAiEmbeddingProvider(client, openAiEmbeddingModel),
      llm: new OpenAiLlmProvider(client, openAiChatModel),
      aiEnabled: true,
      provider: 'openai',
    }
  }

  if (aiProvider === 'gemini' || !aiProvider) {
    if (!geminiApiKey.trim()) {
      throw new Error('AI_PROVIDER=gemini but GEMINI_API_KEY is missing in server/.env')
    }
    const client = new GoogleGenerativeAI(geminiApiKey.trim())
    return {
      embeddings: new GeminiEmbeddingProvider(client, embeddingModel),
      llm: new GeminiLlmProvider(client, chatModel),
      aiEnabled: true,
      provider: 'gemini',
    }
  }

  throw new Error(`Unsupported AI_PROVIDER="${aiProvider}". Use "gemini" or "openai".`)
}

module.exports = { createAiProviders }

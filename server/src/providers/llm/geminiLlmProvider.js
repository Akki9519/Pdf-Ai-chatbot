const { isModelUnavailableError, isRetryableError, withRetries } = require('./geminiRetry')

const SYSTEM_INSTRUCTION = [
  'Answer using only the provided PDF context.',
  'If the answer is not present, say so clearly.',
  'Follow the user request exactly for length, format, and language.',
  'If they ask for N words, reply with about N words and nothing extra.',
].join(' ')

const FALLBACK_MODELS = [
  'gemini-3.8-flash',
  'gemini-2.5-flash',
  'gemini-flash-latest',
  'gemini-1.5-flash',
]

class GeminiLlmProvider {
  constructor(client, model) {
    this.client = client
    this.model = model
  }

  modelCandidates() {
    return [...new Set([this.model, ...FALLBACK_MODELS])]
  }

  async answerWithModel(modelName, question, matches, history) {
    const context = matches.map((match, index) => `[Source ${index + 1}] ${match.text}`).join('\n\n')
    const model = this.client.getGenerativeModel({
      model: modelName,
      systemInstruction: SYSTEM_INSTRUCTION,
    })
    const chat = model.startChat({
      history: history.slice(-6).map((message) => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: message.content }],
      })),
      generationConfig: { temperature: 0.2 },
    })
    const result = await chat.sendMessage(
      `PDF context:\n${context}\n\nUser request: ${question}\nReply with exactly what was asked.`,
    )
    return result.response.text() || 'I could not generate an answer.'
  }

  async answer(question, matches, history) {
    let lastError
    for (const modelName of this.modelCandidates()) {
      try {
        return await withRetries(
          () => this.answerWithModel(modelName, question, matches, history),
          { retries: 2, delayMs: 900 },
        )
      } catch (error) {
        lastError = error
        if (isModelUnavailableError(error) || isRetryableError(error)) continue
        throw error
      }
    }
    throw lastError
  }
}

module.exports = { GeminiLlmProvider }

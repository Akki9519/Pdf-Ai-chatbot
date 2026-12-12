function cosineSimilarity(left, right) {
  let dot = 0
  let leftLength = 0
  let rightLength = 0

  for (let index = 0; index < left.length; index += 1) {
    const leftValue = left[index]
    const rightValue = right[index]
    dot += leftValue * rightValue
    leftLength += leftValue * leftValue
    rightLength += rightValue * rightValue
  }

  return dot / ((Math.sqrt(leftLength) * Math.sqrt(rightLength)) || 1)
}

class InMemoryVectorStore {
  constructor(documentRepository) {
    this.documentRepository = documentRepository
  }

  async search(queryEmbedding, documentId, limit = 5) {
    const chunks = await this.documentRepository.getChunks(documentId)
    return chunks
      .map((chunk) => ({ ...chunk, score: cosineSimilarity(queryEmbedding, chunk.embedding) }))
      .sort((left, right) => right.score - left.score)
      .slice(0, limit)
  }
}

module.exports = { InMemoryVectorStore }

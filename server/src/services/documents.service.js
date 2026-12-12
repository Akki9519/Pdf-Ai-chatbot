const crypto = require('crypto')
const { splitText } = require('../lib/textChunker')
const { extractPdf } = require('../lib/pdfTextExtractor')

class DocumentService {
  constructor({ store, embeddings }) {
    this.store = store
    this.embeddings = embeddings
  }

  async indexPdf(file) {
    const parsed = await extractPdf(file.buffer)
    const id = crypto.randomUUID()
    const texts = splitText(parsed.text)
    const embeddings = await Promise.all(texts.map((text) => this.embeddings.embed(text)))
    const documentChunks = texts.map((text, index) => ({
      documentId: id,
      index,
      text,
      embedding: embeddings[index],
    }))
    const document = { id, name: file.originalname, pages: parsed.pages, chunks: documentChunks.length }
    await this.store.addDocument(document, documentChunks)
    return document
  }
}

module.exports = { DocumentService }

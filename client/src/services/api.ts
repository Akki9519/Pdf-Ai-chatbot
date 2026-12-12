import type { ApiError, Document, Message } from '../types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

type ChatResponse = { answer: string; conversationId: string }
type HistoryResponse = { conversationId: string | null; messages: Message[] }

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, init)
  if (response.status === 204) return undefined as T
  const data = (await response.json()) as T & ApiError
  if (!response.ok) throw new Error(data.error || 'Request failed.')
  return data
}

export function getDocuments() {
  return request<Document[]>('/documents')
}

export function getDocumentHistory(documentId: string) {
  return request<HistoryResponse>(`/documents/${documentId}/history`)
}

export function uploadDocument(file: File) {
  const body = new FormData()
  body.append('file', file)
  return request<Document>('/documents', { method: 'POST', body })
}

export function deleteDocument(documentId: string) {
  return request<void>(`/documents/${documentId}`, { method: 'DELETE' })
}

export function askDocument(
  question: string,
  documentId: string,
  history: Message[],
  conversationId?: string,
) {
  return request<ChatResponse>('/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, documentId, history, conversationId }),
  })
}

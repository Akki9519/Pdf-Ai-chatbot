import type { ChangeEvent, MouseEvent } from 'react'
import type { Document } from '../../types'

type DocumentSidebarProps = {
  documents: Document[]
  selectedId: string
  uploading: boolean
  onUpload: (file: File) => void
  onSelect: (documentId: string) => void
  onDelete: (documentId: string) => void
}

export function DocumentSidebar({
  documents,
  selectedId,
  uploading,
  onUpload,
  onSelect,
  onDelete,
}: DocumentSidebarProps) {
  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) onUpload(file)
    event.target.value = ''
  }

  function handleDelete(event: MouseEvent, documentId: string) {
    event.stopPropagation()
    onDelete(documentId)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        <span>Library</span>
        <span className="count">{documents.length.toString().padStart(2, '0')}</span>
      </div>

      <label className="upload-zone">
        <input type="file" accept="application/pdf" onChange={handleFileChange} />
        <span className="upload-icon">+</span>
        <strong>{uploading ? 'Indexing PDF...' : 'Add a PDF'}</strong>
        <small>PDF only · up to 20 MB</small>
      </label>

      <div className="document-list">
        {documents.map((document) => (
          <div
            className={`document ${document.id === selectedId ? 'selected' : ''}`}
            key={document.id}
          >
            <button className="document-select" onClick={() => onSelect(document.id)}>
              <span className="file-icon">PDF</span>
              <span className="document-meta">
                <strong>{document.name}</strong>
                <small>
                  {document.pages} pages · {document.chunks} sections
                </small>
              </span>
            </button>
            <button
              className="document-delete"
              type="button"
              aria-label={`Remove ${document.name}`}
              title="Remove document"
              onClick={(event) => handleDelete(event, document.id)}
            >
              ×
            </button>
          </div>
        ))}
        {!documents.length && (
          <p className="empty-library">Your uploaded papers will appear here.</p>
        )}
      </div>
    </aside>
  )
}

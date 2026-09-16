type ChatHeaderProps = { documentName?: string }

export function ChatHeader({ documentName }: ChatHeaderProps) {
  return (
    <div className="chat-header">
      <div><p className="eyebrow">ASK YOUR DOCUMENT</p><h2>{documentName || 'Choose a paper to begin'}</h2></div>
      {documentName && <span className="indexed-tag">INDEXED</span>}
    </div>
  )
}
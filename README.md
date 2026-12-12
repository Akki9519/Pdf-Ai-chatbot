# PaperTrail — PDF AI Chat

Retrieval-augmented chat over your PDFs. Upload a document, index its text, ask grounded questions, and remove files when you no longer need them.

## Features

- PDF upload, indexing, and delete
- Chunking + embeddings for semantic search
- Grounded Q&A with conversation history
- Gemini or OpenAI providers
- Prisma persistence (SQLite by default)

## Stack

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express |
| Data | Prisma, SQLite |
| AI | Gemini / OpenAI |

## Project structure

```text
Pdf-AI-Chat/
├── client/src/
│   ├── components/
│   │   ├── chat/           # Chat UI pieces
│   │   ├── documents/      # Library sidebar
│   │   └── layout/         # App header
│   ├── lib/                # Shared helpers
│   ├── pages/              # Screen-level views
│   ├── services/           # API client
│   ├── styles/             # Global + app CSS
│   └── types/              # Shared TypeScript types
└── server/src/
    ├── config/             # Environment config
    ├── controllers/        # Request handlers
    ├── db/                 # Prisma client
    ├── lib/                # PDF, chunking, vectors
    ├── middleware/         # Upload, errors, async
    ├── providers/          # Gemini / OpenAI adapters
    ├── repositories/       # Data access layer
    ├── routes/             # Express route maps
    └── services/           # Business logic
```

## Requirements

- Node.js 18.18+
- npm
- Gemini or OpenAI API key

## Quick start

### Backend

```powershell
cd server
npm install
copy .env.example .env
npx prisma generate
npx prisma migrate dev
npm run dev
```

API: `http://localhost:3001`

### Frontend

```powershell
cd client
npm install
npm run dev
```

UI: `http://localhost:5173`

## Configuration

```env
DATABASE_URL="file:./dev.db"
AI_PROVIDER=gemini
GEMINI_API_KEY=your_key_here
GEMINI_CHAT_MODEL=gemini-3.8-flash
```

OpenAI:

```env
AI_PROVIDER=openai
OPENAI_API_KEY=your_key_here
```

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health + AI provider |
| `GET` | `/api/documents` | List documents |
| `POST` | `/api/documents` | Upload PDF |
| `DELETE` | `/api/documents/:documentId` | Delete document |
| `GET` | `/api/documents/:documentId/history` | Conversation history |
| `POST` | `/api/chat` | Ask a question |

## How it works

1. Upload → extract → chunk → embed → store
2. Ask → embed question → similarity search → LLM answer
3. Delete cascades chunks and conversations

## Notes

- Do not commit `.env`, API keys, `node_modules`, or `server/prisma/dev.db`
- Max upload size defaults to 20 MB

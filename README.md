# 🤖 Personal AI — Document Assistant

> A 100% free, full-stack RAG (Retrieval-Augmented Generation) application.  
> Upload your PDFs, notes, or articles and chat with them using AI.

**Stack:** React · TypeScript · Node.js · Express · MongoDB · ChromaDB · Google Gemini 1.5 Flash

---

## ✨ Features

- 📄 Upload PDF, TXT, and Markdown files
- 🧠 AI answers sourced strictly from your documents
- 📚 Source citations shown on every answer
- 💬 Persistent chat history per session (MongoDB)
- 🗂️ Document library with delete support
- 🆓 100% free — no credit card required

---

## 🏗️ Architecture

```
React (Vite) ──► Express API ──► PDF Parser ──► Text Chunker
                     │                               │
                     ▼                               ▼
               MongoDB Atlas               Gemini Embeddings
               (chat history)                       │
                     ▲                               ▼
                     └──── Gemini LLM ◄── ChromaDB (vectors)
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker (for ChromaDB locally)
- Free accounts: [Google AI Studio](https://aistudio.google.com) · [MongoDB Atlas](https://www.mongodb.com/atlas)

---

### Step 1 — Clone & Install

```bash
git clone <your-repo-url>
cd personal-ai

# Install backend deps
cd backend && npm install && cd ..

# Install frontend deps
cd frontend && npm install && cd ..
```

---

### Step 2 — Get Free API Keys

| Service | Where | What you get |
|---------|-------|--------------|
| **Gemini API Key** | [aistudio.google.com](https://aistudio.google.com) → "Get API Key" | 1M tokens/day FREE |
| **MongoDB URI** | [mongodb.com/atlas](https://www.mongodb.com/atlas) → Free Cluster | 512 MB FREE |

---

### Step 3 — Configure Environment

```bash
# Backend
cp backend/.env.example backend/.env
# Edit backend/.env and fill in GOOGLE_API_KEY and MONGODB_URI

# Frontend
cp frontend/.env.example frontend/.env
# Default VITE_API_URL=/api works with Vite proxy — no changes needed for local dev
```

---

### Step 4 — Start ChromaDB (vector database)

```bash
# Option A: Docker (recommended)
docker-compose up -d

# Option B: Docker manually
docker run -d -p 8000:8000 chromadb/chroma

# Verify it's running
curl http://localhost:8000/api/v1/heartbeat
```

---

### Step 5 — Run the App

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 🧪 Running Tests

```bash
# Backend tests (Jest)
cd backend && npm test

# Frontend tests (Jest + React Testing Library)
cd frontend && npm test

# With coverage report
npm test -- --coverage
```

---

## 🌐 Deployment (Free)

### Frontend → Vercel

```bash
npm i -g vercel
cd frontend
vercel

# In Vercel dashboard → Settings → Environment Variables:
# VITE_API_URL = https://your-backend.onrender.com/api
```

### Backend + ChromaDB → Render

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New → Blueprint
3. Connect your repo — Render reads `render.yaml` automatically
4. Set environment variables in the Render dashboard:
   - `GOOGLE_API_KEY`
   - `MONGODB_URI`
   - `FRONTEND_URL` (your Vercel URL)

> **Tip:** Use [UptimeRobot](https://uptimerobot.com) (free) to ping your Render backend every 10 min to prevent spin-down.

---

## 📁 Project Structure

```
personal-ai/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express app entry
│   │   ├── routes/
│   │   │   ├── upload.ts         # POST /api/upload
│   │   │   ├── chat.ts           # POST /api/chat
│   │   │   └── docs.ts           # GET/DELETE /api/docs
│   │   ├── services/
│   │   │   ├── ingest.ts         # PDF → chunks pipeline
│   │   │   ├── vectorStore.ts    # ChromaDB integration
│   │   │   └── llm.ts            # Gemini RAG answering
│   │   ├── models/
│   │   │   ├── Document.ts       # MongoDB doc metadata
│   │   │   └── ChatHistory.ts    # MongoDB chat history
│   │   └── __tests__/
│   │       ├── llm.test.ts
│   │       └── ingest.test.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── index.css
│   │   ├── types/index.ts
│   │   ├── services/api.ts       # Axios API calls
│   │   ├── hooks/
│   │   │   ├── useChat.ts        # Chat state & API
│   │   │   └── useDocuments.ts   # Upload & list docs
│   │   ├── components/
│   │   │   ├── App.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── FileUpload.tsx    # Drag & drop uploader
│   │   │   ├── DocumentList.tsx  # Uploaded docs list
│   │   │   ├── ChatWindow.tsx    # Main chat UI
│   │   │   └── MessageBubble.tsx # Individual message
│   │   └── __tests__/
│   │       ├── ChatWindow.test.tsx
│   │       └── MessageBubble.test.tsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
│
├── docker-compose.yml            # Local ChromaDB
├── render.yaml                   # Render deployment
└── README.md
```

---

## 💡 Extending the Project

| Feature | How |
|---------|-----|
| **Streaming responses** | Use `res.write()` (SSE) on backend + `EventSource` on frontend |
| **Switch to Groq** | Replace `ChatGoogleGenerativeAI` with `ChatGroq` from `@langchain/groq` |
| **Multi-collection** | Add `collectionId` to schemas; let users create named workspaces |
| **Voice input** | Use browser `SpeechRecognition` API — zero cost |
| **Next.js migration** | Move frontend to Next.js 14 App Router for SSR + API routes |
| **Auth** | Add Google OAuth with `passport-google-oauth20` |

---

## 🆓 Free Tier Limits

| Service | Free Limit |
|---------|-----------|
| Google Gemini 1.5 Flash | 1,000,000 tokens/day |
| Gemini Embeddings | 100 requests/min |
| MongoDB Atlas | 512 MB storage |
| ChromaDB (self-hosted) | Unlimited |
| Vercel Hobby | 100 GB bandwidth/month |
| Render Free | 750 hours/month (1 service) |

---

## 📄 License

MIT — built for personal learning. Use it, extend it, ship it.

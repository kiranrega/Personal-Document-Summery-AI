import { Chroma } from '@langchain/community/vectorstores/chroma';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Document } from 'langchain/document';

// ── Embeddings model (FREE via Google) ────────────────────────────────────────
const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GOOGLE_API_KEY!,
  modelName: 'embedding-001', // Free Google embedding model
});

const COLLECTION = process.env.CHROMA_COLLECTION || 'personal_ai_docs';
const CHROMA_URL  = process.env.CHROMA_URL || 'http://localhost:8000';

// ── Add documents ─────────────────────────────────────────────────────────────
export async function addDocumentsToVectorStore(docs: Document[]) {
  await Chroma.fromDocuments(docs, embeddings, {
    collectionName: COLLECTION,
    url: CHROMA_URL,
  });
}

// ── Similarity search ─────────────────────────────────────────────────────────
export async function retrieveRelevantChunks(query: string, k = 5): Promise<Document[]> {
  const vectorStore = await Chroma.fromExistingCollection(embeddings, {
    collectionName: COLLECTION,
    url: CHROMA_URL,
  });

  const results = await vectorStore.similaritySearch(query, k);
  return results;
}

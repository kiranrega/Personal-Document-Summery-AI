import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { retrieveRelevantChunks } from './vectorStore';
import ChatHistory from '../models/ChatHistory';

// ── Model (FREE — 1 million tokens/day) ──────────────────────────────────────
const model = new ChatGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY!,
  model: 'gemini-1.5-flash',
  temperature: 0.2,
  maxOutputTokens: 1024,
});

// ── RAG Prompt Builder ────────────────────────────────────────────────────────
function buildPrompt(question: string, context: string): string {
  return `You are a helpful AI assistant that answers questions based strictly on the provided documents.

INSTRUCTIONS:
- Answer ONLY using the context below
- If the answer is not in the context, say: "I don't have that information in your uploaded documents."
- Be concise and accurate
- Cite which document the information came from when possible

CONTEXT FROM YOUR DOCUMENTS:
${context}

USER QUESTION: ${question}

ANSWER:`;
}

// ── Main answer function ──────────────────────────────────────────────────────
export async function answerQuestion(question: string, sessionId: string) {
  // 1. Retrieve top-5 relevant chunks from vector store
  const chunks = await retrieveRelevantChunks(question, 5);

  if (!chunks.length) {
    const noDocsAnswer = "No documents have been uploaded yet. Please upload a PDF or text file first, then ask your question.";
    await ChatHistory.create({ sessionId, question, answer: noDocsAnswer, sources: [] });
    return { answer: noDocsAnswer, sources: [] };
  }

  // 2. Build context from retrieved chunks
  const context = chunks
    .map((c, i) => `[Chunk ${i + 1} from "${c.metadata.fileName}"]\n${c.pageContent}`)
    .join('\n\n---\n\n');

  // 3. Get unique source file names
  const sources = [...new Set(chunks.map((c) => c.metadata.fileName as string))];

  // 4. Call free LLM
  const prompt = buildPrompt(question, context);
  const response = await model.invoke(prompt);
  const answer = response.content as string;

  // 5. Save to MongoDB chat history
  await ChatHistory.create({ sessionId, question, answer, sources });

  return { answer, sources };
}

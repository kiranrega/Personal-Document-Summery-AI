import { answerQuestion } from '../services/llm';
import * as vectorStore from '../services/vectorStore';
import ChatHistory from '../models/ChatHistory';

// ── Mocks ─────────────────────────────────────────────────────────────────────
jest.mock('../services/vectorStore');
jest.mock('../models/ChatHistory', () => ({ create: jest.fn() }));
jest.mock('@langchain/google-genai', () => ({
  ChatGoogleGenerativeAI: jest.fn().mockImplementation(() => ({
    invoke: jest.fn().mockResolvedValue({ content: 'Mocked AI answer' }),
  })),
}));

const mockChunks = [
  { pageContent: 'RAG stands for Retrieval-Augmented Generation.', metadata: { fileName: 'notes.pdf' } },
  { pageContent: 'It combines retrieval and generation steps.', metadata: { fileName: 'notes.pdf' } },
];

// ── Tests ─────────────────────────────────────────────────────────────────────
describe('answerQuestion', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns an answer and sources when chunks exist', async () => {
    (vectorStore.retrieveRelevantChunks as jest.Mock).mockResolvedValue(mockChunks);
    (ChatHistory.create as jest.Mock).mockResolvedValue({});

    const result = await answerQuestion('What is RAG?', 'session-123');

    expect(result.answer).toBe('Mocked AI answer');
    expect(result.sources).toContain('notes.pdf');
    expect(ChatHistory.create).toHaveBeenCalledWith(
      expect.objectContaining({ sessionId: 'session-123', question: 'What is RAG?' })
    );
  });

  it('returns a no-documents message when vector store is empty', async () => {
    (vectorStore.retrieveRelevantChunks as jest.Mock).mockResolvedValue([]);
    (ChatHistory.create as jest.Mock).mockResolvedValue({});

    const result = await answerQuestion('What is RAG?', 'session-456');

    expect(result.answer).toMatch(/No documents have been uploaded/i);
    expect(result.sources).toHaveLength(0);
  });
});

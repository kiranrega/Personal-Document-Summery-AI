import { Router, Request, Response } from 'express';
import { answerQuestion } from '../services/llm';
import ChatHistory from '../models/ChatHistory';

const router = Router();

// ── POST /api/chat ────────────────────────────────────────────────────────────
router.post('/', async (req: Request, res: Response) => {
  const { question, sessionId } = req.body;

  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: '"question" field is required' });
  }
  if (!sessionId || typeof sessionId !== 'string') {
    return res.status(400).json({ error: '"sessionId" field is required' });
  }

  try {
    const result = await answerQuestion(question, sessionId);
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: (err as Error).message });
  }
});

// ── GET /api/chat/history/:sessionId ─────────────────────────────────────────
router.get('/history/:sessionId', async (req: Request, res: Response) => {
  try {
    const history = await ChatHistory.find({ sessionId: req.params.sessionId })
      .sort({ createdAt: 1 })
      .limit(50)
      .lean();
    return res.json(history);
  } catch (err) {
    return res.status(500).json({ error: (err as Error).message });
  }
});

// ── DELETE /api/chat/history/:sessionId ──────────────────────────────────────
router.delete('/history/:sessionId', async (req: Request, res: Response) => {
  try {
    await ChatHistory.deleteMany({ sessionId: req.params.sessionId });
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: (err as Error).message });
  }
});

export default router;

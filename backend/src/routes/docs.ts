import { Router, Request, Response } from 'express';
import DocumentModel from '../models/Document';

const router = Router();

// ── GET /api/docs ─────────────────────────────────────────────────────────────
router.get('/', async (_req: Request, res: Response) => {
  try {
    const docs = await DocumentModel.find().sort({ uploadedAt: -1 }).lean();
    return res.json(docs);
  } catch (err) {
    return res.status(500).json({ error: (err as Error).message });
  }
});

// ── DELETE /api/docs/:docId ───────────────────────────────────────────────────
router.delete('/:docId', async (req: Request, res: Response) => {
  try {
    await DocumentModel.findOneAndDelete({ docId: req.params.docId });
    // Note: Also delete from ChromaDB in production
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: (err as Error).message });
  }
});

export default router;

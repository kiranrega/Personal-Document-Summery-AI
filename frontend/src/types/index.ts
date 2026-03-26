// ── Message ───────────────────────────────────────────────────────────────────
export interface Message {
  id:        string;
  role:      'user' | 'ai';
  content:   string;
  sources?:  string[];
  createdAt: Date;
}

// ── Document ──────────────────────────────────────────────────────────────────
export interface UploadedDoc {
  docId:      string;
  fileName:   string;
  chunks:     number;
  uploadedAt: string;
}

// ── API responses ─────────────────────────────────────────────────────────────
export interface UploadResponse {
  success:  boolean;
  docId:    string;
  fileName: string;
  chunks:   number;
  message:  string;
}

export interface ChatResponse {
  answer:  string;
  sources: string[];
}

export interface HistoryItem {
  _id:       string;
  sessionId: string;
  question:  string;
  answer:    string;
  sources:   string[];
  createdAt: string;
}

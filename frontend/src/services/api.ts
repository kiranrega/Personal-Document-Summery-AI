import axios from 'axios';
import type { UploadResponse, ChatResponse, UploadedDoc, HistoryItem } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 60_000,
});

// ── Interceptor: log errors in dev ────────────────────────────────────────────
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (import.meta.env.DEV) console.error('[API Error]', err.response?.data || err.message);
    return Promise.reject(err);
  }
);

// ── Upload a document ─────────────────────────────────────────────────────────
export const uploadDocument = (
  file: File,
  onProgress?: (percent: number) => void
) => {
  const form = new FormData();
  form.append('file', file);

  return api.post<UploadResponse>('/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (e.total) onProgress?.(Math.round((e.loaded * 100) / e.total));
    },
  });
};

// ── Send a chat message ───────────────────────────────────────────────────────
export const sendMessage = (question: string, sessionId: string) =>
  api.post<ChatResponse>('/chat', { question, sessionId });

// ── Fetch uploaded documents list ─────────────────────────────────────────────
export const fetchDocuments = () =>
  api.get<UploadedDoc[]>('/docs');

// ── Delete a document ─────────────────────────────────────────────────────────
export const deleteDocument = (docId: string) =>
  api.delete(`/docs/${docId}`);

// ── Fetch chat history for a session ─────────────────────────────────────────
export const fetchHistory = (sessionId: string) =>
  api.get<HistoryItem[]>(`/chat/history/${sessionId}`);

// ── Clear chat history for a session ─────────────────────────────────────────
export const clearHistory = (sessionId: string) =>
  api.delete(`/chat/history/${sessionId}`);

// ── Health check ──────────────────────────────────────────────────────────────
export const healthCheck = () =>
  api.get<{ status: string }>('/health');

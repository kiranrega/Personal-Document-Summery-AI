import { useState, useCallback, useRef } from 'react';
import { sendMessage } from '../services/api';
import type { Message } from '../types';

function generateId() {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);

  // Stable session ID for the lifetime of the component
  const sessionId = useRef(crypto.randomUUID()).current;

  const chat = useCallback(async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setError(null);

    // Optimistically add user message
    const userMsg: Message = {
      id: generateId(), role: 'user', content: trimmed, createdAt: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const { data } = await sendMessage(trimmed, sessionId);

      const aiMsg: Message = {
        id:        generateId(),
        role:      'ai',
        content:   data.answer,
        sources:   data.sources,
        createdAt: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string } }; message?: string })
        ?.response?.data?.error || 'Something went wrong. Please try again.';
      setError(msg);
      // Remove the optimistic user message on failure
      setMessages((prev) => prev.filter((m) => m.id !== userMsg.id));
    } finally {
      setLoading(false);
    }
  }, [loading, sessionId]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, loading, error, chat, clearMessages, sessionId };
}

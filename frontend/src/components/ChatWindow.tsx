import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Send, Trash2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import MessageBubble from './MessageBubble';

export default function ChatWindow() {
  const { messages, loading, error, chat, clearMessages } = useChat();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) { el.style.height = 'auto'; el.style.height = `${el.scrollHeight}px`; }
  }, [input]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    chat(input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-500" />
          <h1 className="font-semibold text-slate-800">Ask Your Documents</h1>
        </div>
        {!isEmpty && (
          <button onClick={clearMessages} className="btn-ghost flex items-center gap-1.5">
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {isEmpty ? (
          <div className="h-full flex flex-col items-center justify-center text-center gap-3 text-slate-400">
            <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-indigo-400" />
            </div>
            <div>
              <p className="font-medium text-slate-600">Ready to answer your questions</p>
              <p className="text-sm mt-1">Upload a document on the left, then ask anything about it.</p>
            </div>
            <div className="grid grid-cols-1 gap-2 mt-2 w-full max-w-sm">
              {['Summarise this document', 'What are the key points?', 'Explain the main concepts'].map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); textareaRef.current?.focus(); }}
                  className="text-sm text-left px-4 py-2.5 rounded-xl border border-slate-200
                             hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-all"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)}
            {loading && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                  <Loader2 className="h-4 w-4 text-slate-500 animate-spin" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex gap-1 items-center h-5">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-2 w-2 rounded-full bg-slate-300 animate-bounce"
                           style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {error && (
          <div className="flex items-start gap-2 text-red-600 bg-red-50 border border-red-100
                          rounded-xl px-4 py-3 text-sm animate-fade-in">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-white">
        <div className="flex gap-2 items-end bg-slate-50 border border-slate-200 rounded-xl
                        focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all p-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask something about your documents… (Enter to send, Shift+Enter for newline)"
            rows={1}
            className="flex-1 resize-none bg-transparent text-sm text-slate-800 placeholder:text-slate-400
                       focus:outline-none max-h-32 py-1 px-2"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="btn-primary flex items-center gap-1.5 shrink-0 py-1.5 px-3 text-sm"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
        <p className="text-xs text-slate-400 text-center mt-2">
          Powered by Google Gemini 1.5 Flash · Free tier
        </p>
      </div>
    </div>
  );
}

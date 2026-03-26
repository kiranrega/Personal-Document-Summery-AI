import { FileText, Bot, User } from 'lucide-react';
import type { Message } from '../types';

interface Props { message: Message }

function formatTime(date: Date) {
  return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

export default function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 animate-slide-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center
        ${isUser ? 'bg-indigo-600' : 'bg-slate-200'}`}
      >
        {isUser
          ? <User className="h-4 w-4 text-white" />
          : <Bot className="h-4 w-4 text-slate-600" />
        }
      </div>

      {/* Bubble */}
      <div className={`max-w-[78%] space-y-1 ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
          ${isUser
            ? 'bg-indigo-600 text-white rounded-tr-sm'
            : 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm shadow-sm'
          }`}
        >
          {message.content}
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap gap-1 px-1">
            {message.sources.map((src) => (
              <span
                key={src}
                className="inline-flex items-center gap-1 text-xs bg-indigo-50 text-indigo-600
                           border border-indigo-100 rounded-full px-2 py-0.5"
              >
                <FileText className="h-3 w-3" /> {src}
              </span>
            ))}
          </div>
        )}

        <p className="text-xs text-slate-400 px-1">{formatTime(message.createdAt)}</p>
      </div>
    </div>
  );
}

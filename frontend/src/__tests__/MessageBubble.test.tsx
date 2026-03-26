import { render, screen } from '@testing-library/react';
import MessageBubble from '../components/MessageBubble';
import type { Message } from '../types';

const userMsg: Message = {
  id: 'u1', role: 'user', content: 'What is RAG?', createdAt: new Date(),
};

const aiMsg: Message = {
  id: 'a1', role: 'ai',
  content: 'RAG stands for Retrieval-Augmented Generation.',
  sources: ['notes.pdf', 'chapter2.pdf'],
  createdAt: new Date(),
};

describe('MessageBubble', () => {
  it('renders user message content', () => {
    render(<MessageBubble message={userMsg} />);
    expect(screen.getByText('What is RAG?')).toBeInTheDocument();
  });

  it('renders AI message content', () => {
    render(<MessageBubble message={aiMsg} />);
    expect(screen.getByText('RAG stands for Retrieval-Augmented Generation.')).toBeInTheDocument();
  });

  it('renders source badges for AI messages', () => {
    render(<MessageBubble message={aiMsg} />);
    expect(screen.getByText('notes.pdf')).toBeInTheDocument();
    expect(screen.getByText('chapter2.pdf')).toBeInTheDocument();
  });

  it('does not render sources for user messages', () => {
    render(<MessageBubble message={userMsg} />);
    expect(screen.queryByText('notes.pdf')).not.toBeInTheDocument();
  });
});

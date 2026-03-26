import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ChatWindow from '../components/ChatWindow';
import * as api from '../services/api';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

describe('ChatWindow', () => {
  beforeEach(() => jest.clearAllMocks());

  it('renders the empty state with suggested questions', () => {
    render(<ChatWindow />, { wrapper });
    expect(screen.getByText('Ready to answer your questions')).toBeInTheDocument();
    expect(screen.getByText('Summarise this document')).toBeInTheDocument();
  });

  it('sends a message and displays the AI response', async () => {
    (api.sendMessage as jest.Mock).mockResolvedValue({
      data: { answer: 'RAG stands for Retrieval-Augmented Generation.', sources: ['notes.pdf'] },
    });

    render(<ChatWindow />, { wrapper });

    const textarea = screen.getByPlaceholderText(/ask something/i);
    fireEvent.change(textarea, { target: { value: 'What is RAG?' } });
    fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: false });

    await waitFor(() =>
      expect(screen.getByText('RAG stands for Retrieval-Augmented Generation.')).toBeInTheDocument()
    );
    expect(screen.getByText('notes.pdf')).toBeInTheDocument();
  });

  it('shows an error message when the API call fails', async () => {
    (api.sendMessage as jest.Mock).mockRejectedValue({
      response: { data: { error: 'Vector store unavailable' } },
    });

    render(<ChatWindow />, { wrapper });

    const textarea = screen.getByPlaceholderText(/ask something/i);
    fireEvent.change(textarea, { target: { value: 'What is RAG?' } });
    fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: false });

    await waitFor(() =>
      expect(screen.getByText('Vector store unavailable')).toBeInTheDocument()
    );
  });

  it('clicking a suggestion pre-fills the input', () => {
    render(<ChatWindow />, { wrapper });
    fireEvent.click(screen.getByText('What are the key points?'));
    const textarea = screen.getByPlaceholderText(/ask something/i) as HTMLTextAreaElement;
    expect(textarea.value).toBe('What are the key points?');
  });
});

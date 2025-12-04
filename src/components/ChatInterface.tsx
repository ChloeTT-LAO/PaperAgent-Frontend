// ChatInterface - Main chat component
import { useState, useRef, useEffect } from 'react';
import { Send, TrendingUp } from 'lucide-react';
import MessageDisplay from './MessageDisplay';
import ExampleQueries from './ExampleQueries';
import chatApi from '../services/api';
import type { Message } from '../types';

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showExamples, setShowExamples] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (query?: string) => {
    const messageText = query || input.trim();
    if (!messageText || loading) return;

    // Hide examples after first message
    setShowExamples(false);

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Add loading message
    const loadingMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: 'Analyzing your query...',
      timestamp: new Date(),
      loading: true,
    };
    setMessages((prev) => [...prev, loadingMessage]);
    setLoading(true);

    try {
      // Send query to backend
      const response = await chatApi.sendQuery(messageText);

      // Remove loading message and add response
      setMessages((prev) => {
        const filtered = prev.filter((m) => m.id !== loadingMessage.id);
        const assistantMessage: Message = {
          id: Date.now().toString(),
          role: 'assistant',
          content: response.explanation || 'Here are the results:',
          query_plan: response.query_plan,
          data: response.data,
          visualization: response.visualization,
          explanation: response.explanation,
          timestamp: new Date(),
        };
        return [...filtered, assistantMessage];
      });
    } catch (error: any) {
      console.error('Error sending message:', error);
      
      // Remove loading message and add error
      setMessages((prev) => {
        const filtered = prev.filter((m) => m.id !== loadingMessage.id);
        const errorMessage: Message = {
          id: Date.now().toString(),
          role: 'assistant',
          content: `Error: ${error.response?.data?.error || error.message || 'Failed to process query'}. Please try again.`,
          timestamp: new Date(),
        };
        return [...filtered, errorMessage];
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleExampleClick = (query: string) => {
    setInput(query);
    handleSendMessage(query);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Scientific Data Analysis Assistant
            </h1>
            <p className="text-sm text-gray-500">
              Ask questions about papers, authors, and trends
            </p>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-5xl mx-auto">
          {showExamples && messages.length === 0 ? (
            <div className="mt-8">
              <ExampleQueries onSelectQuery={handleExampleClick} />
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <MessageDisplay key={message.id} message={message} />
              ))}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white px-6 py-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question about the data... (e.g., 'Show me papers by year')"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              disabled={loading}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!input.trim() || loading}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
            >
              <Send className="w-5 h-5" />
              Send
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Press Enter to send
          </p>
        </div>
      </div>
    </div>
  );
}

// MessageDisplay component for chat messages
import { User, Bot, Loader2 } from 'lucide-react';
import VegaChart from './VegaChart';
import type { Message } from '../types';

interface MessageDisplayProps {
  message: Message;
}

export default function MessageDisplay({ message }: MessageDisplayProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
          <Bot className="w-5 h-5 text-indigo-600" />
        </div>
      )}
      
      <div className={`max-w-3xl ${isUser ? 'order-first' : ''}`}>
        <div
          className={`rounded-lg px-4 py-3 ${
            isUser
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-100 text-gray-900'
          }`}
        >
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>

        {message.loading && (
          <div className="flex items-center gap-2 mt-2 text-gray-500">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Analyzing your query...</span>
          </div>
        )}

        {!isUser && message.visualization && (
          <div className="mt-4">
            <VegaChart
              spec={message.visualization.spec}
              description={message.visualization.description}
            />
          </div>
        )}

        {!isUser && message.explanation && (
          <div className="mt-2 text-sm text-gray-600 bg-gray-50 rounded p-3">
            {message.explanation}
          </div>
        )}

        {!isUser && message.query_plan && (
          <details className="mt-2 text-xs text-gray-500">
            <summary className="cursor-pointer hover:text-gray-700">
              View query details
            </summary>
            <pre className="mt-2 bg-gray-800 text-gray-100 p-3 rounded overflow-x-auto">
              {JSON.stringify(message.query_plan, null, 2)}
            </pre>
          </details>
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
          <User className="w-5 h-5 text-gray-600" />
        </div>
      )}
    </div>
  );
}

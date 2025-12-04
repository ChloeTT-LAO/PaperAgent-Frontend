// ExampleQueries component to show example queries
import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import chatApi from '../services/api';
import type { ExampleQuery } from '../types';

interface ExampleQueriesProps {
  onSelectQuery: (query: string) => void;
}

export default function ExampleQueries({ onSelectQuery }: ExampleQueriesProps) {
  const [examples, setExamples] = useState<ExampleQuery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExamples();
  }, []);

  const loadExamples = async () => {
    try {
      const data = await chatApi.getExamples();
      setExamples(data);
    } catch (error) {
      console.error('Error loading examples:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center text-gray-500 py-8">
        Loading examples...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-indigo-600 mb-4">
        <Sparkles className="w-5 h-5" />
        <h3 className="text-lg font-semibold">Try these example queries:</h3>
      </div>

      {examples.map((category, idx) => (
        <div key={idx} className="space-y-2">
          <h4 className="text-sm font-medium text-gray-700">
            {category.category}
          </h4>
          <div className="grid gap-2">
            {category.queries.map((query, qIdx) => (
              <button
                key={qIdx}
                onClick={() => onSelectQuery(query)}
                className="text-left px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-sm"
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

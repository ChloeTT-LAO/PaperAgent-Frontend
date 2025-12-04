// API service for backend communication
import axios from 'axios';
import type { ChatRequest, ChatResponse, DataSummary, ExampleQuery } from '../types';

const API_BASE_URL = 'http://localhost:5001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

export const chatApi = {
  /**
   * Send a query to the AI agent system
   */
  sendQuery: async (query: string): Promise<ChatResponse> => {
    const response = await api.post<ChatResponse>('/api/chat', { query });
    return response.data;
  },

  /**
   * Get data summary
   */
  getDataSummary: async (): Promise<DataSummary> => {
    const response = await api.get<DataSummary>('/api/data/summary');
    return response.data;
  },

  /**
   * Get example queries
   */
  getExamples: async (): Promise<ExampleQuery[]> => {
    const response = await api.get<ExampleQuery[]>('/api/examples');
    return response.data;
  },

  /**
   * Health check
   */
  healthCheck: async (): Promise<any> => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default chatApi;

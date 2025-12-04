// Type definitions for the application

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  query_plan?: QueryPlan;
  data?: any[];
  visualization?: Visualization;
  explanation?: string;
  timestamp: Date;
  loading?: boolean;
}

export interface QueryPlan {
  intent: string;
  entity: string;
  groupby?: string;
  measure?: string;
  aggregation_field?: string;
  filters?: Record<string, any>;
  limit?: number;
  sort?: string;
}

export interface Visualization {
  description: string;
  spec: VegaLiteSpec;
}

export interface VegaLiteSpec {
  $schema: string;
  data: {
    values: any[];
  };
  mark: any;
  encoding: any;
  config?: any;
  width?: number;
  height?: number;
  [key: string]: any;
}

export interface ChatRequest {
  query: string;
}

export interface ChatResponse {
  query: string;
  query_plan: QueryPlan;
  data: any[];
  visualization: Visualization;
  explanation: string;
  success: boolean;
  error?: string;
}

export interface DataSummary {
  papers_count: number;
  authors_count: number;
  year_range: number[] | null;
  available_fields: string[];
}

export interface ExampleQuery {
  category: string;
  queries: string[];
}

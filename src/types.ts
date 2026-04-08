export interface Conversation {
  id: string;
  source: 'chat' | 'email' | 'ticket';
  customerName: string;
  content: string;
  timestamp: string;
  status: 'pending' | 'processing' | 'completed';
}

export interface KBArticle {
  id: string;
  title: string;
  problemDescription: string;
  rootCause: string;
  solution: string;
  category: 'Account' | 'Payment' | 'Technical' | 'General';
  tags: string[];
  status: 'draft' | 'published';
  createdAt: string;
  sourceConversationId?: string;
}

export interface Analytics {
  ticketsProcessed: number;
  articlesGenerated: number;
  trendingIssues: { issue: string; count: number }[];
}

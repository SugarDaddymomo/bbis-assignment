export interface Message {
  id: string;
  customerName: string;
  email: string;
  text: string;
  status: string;
  createdAt: string;
  reviewed: boolean;
}

export interface Analysis {
  summary: string;
  category: string;
  priority: string;
  suggestedReply: string;
  confidence: number;
}
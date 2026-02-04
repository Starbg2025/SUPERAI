
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  thinking?: string;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
  error: string | null;
}

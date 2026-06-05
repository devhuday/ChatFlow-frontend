export const BotStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  ERROR: 'error',
} as const;

export type BotStatus = typeof BotStatus[keyof typeof BotStatus];

export interface Flow {
  id: string;
  trigger: string;
  response: string;
}

export interface Bot {
  id: string;
  name: string;
  aiMode: string | boolean; // Para compatibilidad con datos antiguos
  status: BotStatus;
  apiType: string;
  apiToken: string;
  prompt: string;
  messagesSent: number;
  messagesReceived: number;
  createdAt: string;
  extensionId: string | null;
  flows?: Flow[];
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

export interface Chat {
  id: string;
  botId: string;
  userName: string;
  userPhone: string;
  lastMessage: string;
  lastTimestamp: string;
  messages: Message[];
}

export interface DashboardStats {
  totalMessagesSent: number;
  totalMessagesReceived: number;
  activeBots: number;
  totalConversations: number;
  chartData: { name: string; sent: number; received: number }[];
}


export enum Role {
  USER = 'user',
  BOT = 'bot'
}

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
  imageUrl?: string;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  category: 'segregation' | 'recycling' | 'composting' | 'hazardous' | 'ewaste' | 'municipal';
  content: string;
}

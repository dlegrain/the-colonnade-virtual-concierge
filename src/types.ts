export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatSession {
  id: string;
  startTime: any;
  lastMessage?: string;
}

export interface HotelInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  breakfast: string;
  parking: string;
  pets: string;
  wifi: string;
  attractions: string[];
}

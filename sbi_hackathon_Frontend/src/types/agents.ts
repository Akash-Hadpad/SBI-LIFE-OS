export type AgentStatus = 'idle' | 'processing' | 'active' | 'error';

export interface SubAgent {
  id: string;
  name: string;
  status: AgentStatus;
  lastActive: string;
}

export interface Insight {
  id: string;
  type: 'nba' | 'alert' | 'suggestion';
  title: string;
  reason: string;
  actionLabel?: string;
  isAccepted?: boolean;
  isDismissed?: boolean;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  aiSuggestion?: string;
}

export interface Transaction {
  id: string;
  amount: number;
  merchant: string;
  category: string;
  date: string;
  location?: string;
}

export interface UserProfile {
  name: string;
  age: number;
  occupation: string;
  location: string;
  balance: number;
}

// Mock Data
export const MOCK_USER: UserProfile = {
  name: "Rahul Sharma",
  age: 32,
  occupation: "Sr. Engineer",
  location: "Mumbai",
  balance: 1450000
};

export const MOCK_AGENTS: SubAgent[] = [
  { id: 'life', name: 'Life Event Agent', status: 'active', lastActive: '2 min ago' },
  { id: 'finance', name: 'Finance Agent', status: 'processing', lastActive: '1 hr ago' },
  { id: 'family', name: 'Family Planning', status: 'idle', lastActive: '1 day ago' },
  { id: 'security', name: 'Security Agent', status: 'active', lastActive: 'Just now' },
];

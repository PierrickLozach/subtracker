export type Category = 'streaming' | 'music' | 'productivity' | 'fitness' | 'gaming' | 'cloud' | 'news' | 'other';
export type BillingCycle = 'monthly' | 'yearly' | 'weekly';
export type CancellationDifficulty = 'easy' | 'medium' | 'hard';

export interface Subscription {
  id: string;
  name: string;
  logo?: string;
  price: number;
  currency: string;
  billingCycle: BillingCycle;
  category: Category;
  nextRenewal: string; // ISO date
  startDate: string; // ISO date
  cancellationDifficulty: CancellationDifficulty;
  cancellationUrl?: string;
  cancellationSteps?: string[];
  notes?: string;
  isActive: boolean;
}

export interface PaymentHistory {
  id: string;
  subscriptionId: string;
  amount: number;
  date: string; // ISO date
  status: 'paid' | 'failed' | 'pending';
}

export interface AlertSettings {
  daysBeforeRenewal: number;
  enabled: boolean;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  streaming: '#E50914',
  music: '#1DB954',
  productivity: '#0078D4',
  fitness: '#FF6B35',
  gaming: '#9146FF',
  cloud: '#4285F4',
  news: '#1A1A1A',
  other: '#6B7280',
};

export const CATEGORY_LABELS: Record<Category, string> = {
  streaming: 'Streaming',
  music: 'Musique',
  productivity: 'Productivité',
  fitness: 'Fitness',
  gaming: 'Gaming',
  cloud: 'Cloud',
  news: 'Actualités',
  other: 'Autre',
};

export const DIFFICULTY_LABELS: Record<CancellationDifficulty, { label: string; color: string; emoji: string }> = {
  easy: { label: 'Facile', color: '#22C55E', emoji: '✅' },
  medium: { label: 'Moyen', color: '#F59E0B', emoji: '⚠️' },
  hard: { label: 'Difficile', color: '#EF4444', emoji: '🔴' },
};

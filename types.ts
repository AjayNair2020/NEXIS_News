
export type ContextType = 'Urban' | 'Rural' | 'Regional';

export type RACIRole = 'Responsible' | 'Accountable' | 'Consulted' | 'Informed';

export type SubscriptionTier = 'Basic' | 'Pro' | 'Enterprise';

export interface User {
  id: string;
  name: string;
  email: string;
  role: RACIRole;
  avatar: string;
  subscription?: {
    tier: SubscriptionTier;
    status: 'active' | 'pending';
    paymentMethod?: 'Stripe' | 'PayPal' | 'ApplePay' | 'GooglePay';
  };
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  category: ContextType;
  region: string;
  date: string;
  imageUrl: string;
  author: string;
  readTime: string;
  content?: string;
  isLive?: boolean;
  sourceUrl?: string;
  status?: 'Draft' | 'Review' | 'Published';
  assignedTo?: string; // User ID
  publishedAt?: number; // Timestamp for sorting
}

export interface DevelopmentMetric {
  year: number;
  value: number;
  label: string;
}

export interface RegionData {
  name: string;
  urbanizationRate: number;
  infrastructureScore: number;
  sustainabilityIndex: number;
}

export interface Filters {
  context: ContextType | 'All';
  region: string | 'All';
  searchQuery: string;
}

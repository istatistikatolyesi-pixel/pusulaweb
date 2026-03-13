// Veritabanı tip tanımlamaları

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: UserProfile;
        Insert: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<UserProfile, 'id' | 'created_at'>>;
        Relationships: [];
      };
      test_results: {
        Row: TestResult;
        Insert: Omit<TestResult, 'id' | 'created_at'>;
        Update: Partial<Omit<TestResult, 'id' | 'created_at'>>;
        Relationships: [];
      };
      payments: {
        Row: Payment;
        Insert: Omit<Payment, 'id' | 'created_at'>;
        Update: Partial<Omit<Payment, 'id' | 'created_at'>>;
        Relationships: [];
      };
      user_badges: {
        Row: UserBadge;
        Insert: Omit<UserBadge, 'id' | 'created_at' | 'earned_at'>;
        Update: Partial<Omit<UserBadge, 'id' | 'created_at'>>;
        Relationships: [];
      };
      user_streaks: {
        Row: UserStreak;
        Insert: Omit<UserStreak, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<UserStreak, 'id' | 'created_at' | 'updated_at'>>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
}

export interface UserProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  is_premium: boolean;
  premium_purchased_at: string | null;
  premium_expires_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface TestResult {
  id: string;
  user_id: string;
  category_id: string;
  scale_id: string;
  total_score: number;
  result_category: 'high' | 'medium' | 'low';
  result_title: string;
  result_content: string;
  is_pusula_kids: boolean;
  completed_at: string;
  created_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  stripe_payment_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}

export interface UserBadge {
  id: string;
  user_id: string;
  badge_id: string;
  earned_at: string;
  progress: number;
  completed: boolean;
  created_at: string;
}

export interface UserStreak {
  id: string;
  user_id: string;
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
  streak_freeze_count: number;
  created_at: string;
  updated_at: string;
}

export interface TestProgress {
  categoryId: string;
  categoryTitle: string;
  completedTests: number;
  totalTests: number;
  tests: Array<{
    scaleId: string;
    scaleTitle: string;
    completed: boolean;
    completedAt?: string;
    score?: number;
  }>;
}

// Veritabanı tip tanımlamaları

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: UserProfile;
        Insert: Omit<UserProfile, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<UserProfile, 'id' | 'created_at'>>;
      };
      test_results: {
        Row: TestResult;
        Insert: Omit<TestResult, 'id' | 'created_at'>;
        Update: Partial<Omit<TestResult, 'id' | 'created_at'>>;
      };
      payments: {
        Row: Payment;
        Insert: Omit<Payment, 'id' | 'created_at'>;
        Update: Partial<Omit<Payment, 'id' | 'created_at'>>;
      };
    };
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

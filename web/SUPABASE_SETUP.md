# Supabase Veritabanı Kurulum Rehberi

## 🗄️ Veritabanı Tabloları

### 1. `user_profiles` Tablosu

```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL UNIQUE, -- Clerk user ID
  full_name TEXT,
  is_premium BOOLEAN DEFAULT false,
  premium_purchased_at TIMESTAMP WITH TIME ZONE,
  premium_expires_at TIMESTAMP WITH TIME ZONE, -- NULL = lifetime access
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index
CREATE INDEX idx_user_profiles_user_id ON user_profiles(user_id);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### 2. `test_results` Tablosu

```sql
CREATE TABLE test_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL, -- Clerk user ID
  category_id TEXT NOT NULL,
  scale_id TEXT NOT NULL,
  total_score INTEGER NOT NULL,
  result_category TEXT NOT NULL CHECK (result_category IN ('high', 'medium', 'low')),
  result_title TEXT NOT NULL,
  result_content TEXT NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_test_results_user_id ON test_results(user_id);
CREATE INDEX idx_test_results_category ON test_results(category_id);
CREATE INDEX idx_test_results_completed_at ON test_results(completed_at DESC);
CREATE UNIQUE INDEX idx_test_results_unique ON test_results(user_id, category_id, scale_id);
```

### 3. `payments` Tablosu

```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  stripe_payment_id TEXT NOT NULL UNIQUE,
  amount INTEGER NOT NULL, -- kuruş cinsinden
  currency TEXT NOT NULL DEFAULT 'try',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_stripe_id ON payments(stripe_payment_id);
CREATE INDEX idx_payments_status ON payments(status);
```

### 4. `user_badges` Tablosu (Rozet Sistemi)

```sql
CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  badge_id TEXT NOT NULL,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  progress INTEGER DEFAULT 0, -- Rozet için ilerleme yüzdesi
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- Indexes
CREATE INDEX idx_user_badges_user_id ON user_badges(user_id);
CREATE INDEX idx_user_badges_badge_id ON user_badges(badge_id);
CREATE INDEX idx_user_badges_earned_at ON user_badges(earned_at DESC);
```

### 5. `user_streaks` Tablosu (Streak Sistemi)

```sql
CREATE TABLE user_streaks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL UNIQUE,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  last_activity_date DATE,
  streak_freeze_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index
CREATE INDEX idx_user_streaks_user_id ON user_streaks(user_id);

-- Updated_at trigger
CREATE TRIGGER update_user_streaks_updated_at BEFORE UPDATE ON user_streaks
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

## 🔐 Row Level Security (RLS) Politikaları

### user_profiles RLS

```sql
-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Users can only see their own profile
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.jwt() ->> 'sub' = user_id::text);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.jwt() ->> 'sub' = user_id::text);
```

### test_results RLS

```sql
-- Enable RLS
ALTER TABLE test_results ENABLE ROW LEVEL SECURITY;

-- Users can only see their own results
CREATE POLICY "Users can view own results"
  ON test_results FOR SELECT
  USING (auth.jwt() ->> 'sub' = user_id::text);

-- Users can insert their own results
CREATE POLICY "Users can insert own results"
  ON test_results FOR INSERT
  WITH CHECK (auth.jwt() ->> 'sub' = user_id::text);
```

### payments RLS

```sql
-- Enable RLS
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Users can only see their own payments
CREATE POLICY "Users can view own payments"
  ON payments FOR SELECT
  USING (auth.jwt() ->> 'sub' = user_id::text);
```

## 📝 Notlar

**ÖNEMLİ:** Clerk kullanıyoruz, bu yüzden Supabase Auth kullanmıyoruz. RLS politikaları Clerk JWT token'ları ile çalışmayabilir. Alternatif olarak:

1. **Seçenek 1:** RLS'i kapatıp API seviyesinde kontrol yap (önerilen)
2. **Seçenek 2:** Clerk JWT'yi Supabase'e aktar (daha karmaşık)

**Şimdilik RLS'i kapatıp API seviyesinde kontrol yapıyoruz çünkü:**
- Daha basit
- Clerk ile entegrasyon kolay
- API route'larımız zaten güvenlik kontrolü yapıyor

## 🚀 Kurulum Adımları

1. Supabase projesi oluştur (https://supabase.com)
2. SQL Editor'de yukarıdaki SQL komutlarını çalıştır
3. `.env.local` dosyasına Supabase bilgilerini ekle
4. Test et!


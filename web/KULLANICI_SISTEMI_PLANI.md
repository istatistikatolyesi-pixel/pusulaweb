# Kullanıcı Sistemi - Teknik Plan

## 🎯 Seçilen Teknolojiler

### 1. Kimlik Doğrulama: Clerk
- ✅ Next.js ile mükemmel entegrasyon
- ✅ 10 dakikada kurulur
- ✅ Sosyal medya girişi hazır (Google, Facebook)
- ✅ Ücretsiz: 10,000 kullanıcı
- ✅ Email/şifre girişi
- ✅ Şifre sıfırlama otomatik

### 2. Veritabanı: Supabase
- ✅ PostgreSQL (güçlü ve güvenilir)
- ✅ Ücretsiz tier: 500MB veritabanı, 2GB bant genişliği
- ✅ Gerçek zamanlı özellikler
- ✅ Kolay API entegrasyonu
- ✅ Next.js ile uyumlu

### 3. Ödeme: Stripe
- ✅ Tek seferlik ödemeler için mükemmel
- ✅ Türkiye'de çalışır
- ✅ Güvenli ve güvenilir
- ✅ Kolay entegrasyon

---

## 📊 Veritabanı Yapısı

### Tablolar:

#### 1. users (Supabase Auth ile otomatik)
- id (UUID)
- email
- created_at

#### 2. user_profiles
- id (UUID, primary key)
- user_id (UUID, foreign key → auth.users)
- full_name (text)
- is_premium (boolean)
- premium_purchased_at (timestamp)
- premium_expires_at (timestamp, NULL = lifetime)
- created_at (timestamp)
- updated_at (timestamp)

#### 3. test_results
- id (UUID, primary key)
- user_id (UUID, foreign key → user_profiles)
- category_id (text) - 'ask-hayati', 'kariyer-basari', vb.
- scale_id (text) - 'baglanma-stili', vb.
- total_score (integer)
- result_category (text) - 'high', 'medium', 'low'
- result_title (text)
- result_content (text)
- completed_at (timestamp)
- created_at (timestamp)

#### 4. payments
- id (UUID, primary key)
- user_id (UUID, foreign key → user_profiles)
- stripe_payment_id (text)
- amount (integer) - kuruş cinsinden
- currency (text) - 'try'
- status (text) - 'pending', 'completed', 'failed'
- created_at (timestamp)

---

## 🎨 Oluşturulacak Sayfalar

### 1. Giriş/Kayıt Sayfaları
- `/sign-in` - Giriş sayfası
- `/sign-up` - Kayıt sayfası
- Clerk otomatik sağlar, özelleştirebiliriz

### 2. Dashboard (Ana Kullanıcı Paneli)
- `/dashboard` - Ana sayfa
  - Hoş geldin mesajı
  - İstatistikler (kaç test çözdü, premium durumu)
  - Hızlı erişim butonları

### 3. Profil Sayfası
- `/dashboard/profile`
  - İsim, email
  - Premium durumu
  - Premium satın alma butonu (değilse)

### 4. Çözdüğüm Testler
- `/dashboard/my-tests`
  - Çözülen testlerin listesi
  - Sonuç önizlemesi
  - Tekrar görüntüleme linki

### 5. Çözmediğim Testler
- `/dashboard/available-tests`
  - Çözülmemiş testlerin listesi
  - Premium gerektiren testler işaretli
  - Hızlı başlama butonları

### 6. Geçmiş Sonuçlarım
- `/dashboard/results`
  - Tüm sonuçların listesi
  - Filtreleme (kategori, tarih)
  - Detaylı görüntüleme

### 7. Ödeme Sayfası
- `/checkout` veya `/purchase`
  - Premium satın alma
  - Fiyat gösterimi
  - Stripe Checkout entegrasyonu

---

## 🚀 Ek Özellikler (İnisiyatif)

### 1. İstatistikler Dashboard
- Toplam çözülen test sayısı
- Ortalama puan
- En çok çözülen kategori
- İlerleme çubuğu

### 2. Sonuç Karşılaştırma
- Farklı testlerin sonuçlarını karşılaştırma
- Zaman içindeki değişim grafiği

### 3. Favoriler
- Testleri favorilere ekleme
- Hızlı erişim

### 4. Bildirimler (Gelecek)
- Yeni test duyuruları
- Sonuç hatırlatmaları

### 5. Sosyal Özellikler
- Sonuç paylaşımı iyileştirmeleri
- Başarı rozetleri

---

## 💰 Tek Seferlik Ödeme Modeli

### Fiyatlandırma:
- **Premium: ₺299-499** (tek seferlik)
- **Ömür boyu erişim**
- **Tüm testler** (Pusula + Pusula Kids)
- **Sınırsız kullanım**

### Ödeme Akışı:
1. Kullanıcı "Premium'a Geç" butonuna tıklar
2. Ödeme sayfasına yönlendirilir
3. Stripe Checkout ile ödeme yapar
4. Başarılı ödeme sonrası premium aktif olur
5. Tüm testlere erişim açılır

---

## 📝 Uygulama Sırası

1. Clerk kurulumu ve yapılandırma
2. Supabase kurulumu ve veritabanı tabloları
3. Giriş/kayıt sayfaları
4. Dashboard sayfası
5. Test geçmişi kaydetme sistemi
6. Premium kontrolü
7. Çözdüğüm/Çözmediğim testler sayfaları
8. Geçmiş sonuçlar sayfası
9. Stripe ödeme entegrasyonu
10. İstatistikler ve ek özellikler


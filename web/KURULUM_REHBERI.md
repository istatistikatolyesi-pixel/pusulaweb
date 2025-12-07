# Pusula - Kullanıcı Sistemi Kurulum Rehberi

## 🎯 Tamamlanan Özellikler

✅ **Kullanıcı Girişi (Clerk)**
✅ **Veritabanı Yapısı (Supabase)**
✅ **Dashboard Sayfası**
✅ **Çözdüğüm Testler Sayfası**
✅ **Kalan Testler Sayfası**
✅ **Geçmiş Sonuçlar Sayfası**
✅ **Test Sonuçlarını Kaydetme**
✅ **Premium Kontrolü**

---

## 📦 Kurulum Adımları

### 1. Clerk Hesabı Oluşturma

1. https://clerk.com adresine gidin
2. Ücretsiz hesap oluşturun
3. Yeni bir application oluşturun
4. **Settings > API Keys** bölümünden:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - değerlerini kopyalayın

### 2. Supabase Hesabı Oluşturma

1. https://supabase.com adresine gidin
2. Ücretsiz hesap oluşturun
3. Yeni bir project oluşturun
4. **Settings > API** bölümünden:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (Settings > API > service_role key)
   - değerlerini kopyalayın

5. **SQL Editor**'de `SUPABASE_SETUP.md` dosyasındaki SQL komutlarını çalıştırın

### 3. Stripe Hesabı Oluşturma (Ödeme için)

1. https://stripe.com adresine gidin
2. Hesap oluşturun (test modu ile başlayabilirsiniz)
3. **Developers > API keys** bölümünden:
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_SECRET_KEY`
   - değerlerini kopyalayın

4. **Developers > Webhooks** bölümünden webhook ekleyin:
   - Endpoint URL: `https://yourdomain.com/api/webhooks/stripe`
   - Events: `checkout.session.completed`, `payment_intent.succeeded`

### 4. Environment Variables (.env.local)

Proje kök dizininde `.env.local` dosyası oluşturun:

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Premium Fiyat (kuruş cinsinden - 299 TL = 29900)
PREMIUM_PRICE_TR=29900
```

### 5. Paketleri Yükleme

```bash
cd web
npm install
```

---

## 🗄️ Veritabanı Kurulumu

`SUPABASE_SETUP.md` dosyasındaki SQL komutlarını Supabase SQL Editor'de çalıştırın.

**Önemli:** Clerk kullandığımız için Supabase Auth kullanmıyoruz. RLS (Row Level Security) politikalarını şimdilik kapatıyoruz ve güvenliği API seviyesinde sağlıyoruz.

---

## 🚀 Çalıştırma

```bash
npm run dev
```

Uygulama http://localhost:3000 adresinde çalışacaktır.

---

## 📝 Özellikler

### Kullanıcı Sistemi
- ✅ Clerk ile kimlik doğrulama
- ✅ Email/şifre ile kayıt/giriş
- ✅ Sosyal medya girişi (Google, Facebook) - Clerk panelinden açılabilir
- ✅ Profil yönetimi

### Dashboard
- ✅ İstatistikler (çözülen test sayısı, ilerleme)
- ✅ Son çözülen testler
- ✅ Hızlı erişim butonları

### Test Yönetimi
- ✅ Çözülen testlerin listesi
- ✅ Kalan testlerin listesi
- ✅ Premium kontrolü
- ✅ Test sonuçlarını otomatik kaydetme

### Sonuçlar
- ✅ Tüm sonuçları görüntüleme
- ✅ Kategoriye göre filtreleme
- ✅ Tarihe/puana göre sıralama
- ✅ Sonuç detaylarını görüntüleme

---

## 💰 Premium Sistemi

### Tek Seferlik Ödeme Modeli
- **Fiyat:** ₺299 (varsayılan, `.env.local`'den değiştirilebilir)
- **Ömür boyu erişim**
- **Tüm testlere sınırsız erişim**

### Premium Özellikleri
- Kategori başına ilk test ücretsiz
- Diğer tüm testler premium gerektirir
- Premium satın alındığında tüm testlere erişim açılır

---

## 🔧 Yapılacaklar

### Ödeme Sistemi (Hazırlanıyor)
- [ ] Stripe Checkout sayfası
- [ ] Webhook handler
- [ ] Ödeme sonrası premium aktivasyonu

### Premium Kontrolü (Hazırlanıyor)
- [ ] Quiz sayfalarında premium kontrolü
- [ ] Premium gerektiren testlerde uyarı

### Ek Özellikler
- [ ] Favoriler sistemi
- [ ] Sonuç karşılaştırma
- [ ] İlerleme grafikleri
- [ ] Başarı rozetleri

---

## 📞 Destek

Sorunuz olursa lütfen iletişime geçin.


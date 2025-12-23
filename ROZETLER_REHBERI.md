# 🏆 ROZETLER SİSTEMİ - DETAYLI REHBER

## 📋 NE YAPILACAK?

Her test için bir rozet olacak. Kullanıcı bir testi tamamladığında, o teste özel rozet aktif olacak. Çözmediği testlerin rozetleri pasif (gri) görünecek.

## 🎯 ROZET SİSTEMİNİN ÇALIŞMA ŞEKLİ

### 1. Test Tamamlandığında:
- Kullanıcı testi çözdüğünde sonuç sayfasında rozet otomatik kazanılır
- Veritabanına kaydedilir
- "Yeni Rozet Kazandın!" modalı gösterilir

### 2. Rozetler Sayfasında:
- Tüm testler için rozetler gösterilir
- **Aktif Rozetler**: Tamamlanan testler için (renkli, parlak)
- **Pasif Rozetler**: Çözülmemiş testler için (gri, opak)

### 3. Rozet Detayları:
- Her rozetin bir ismi, ikonu ve açıklaması var
- Kategori bazında gruplandırılmış
- Pusula ve Pusula Kids ayrı gösterilir

---

## 🔧 SİZİN YAPMANIZ GEREKENLER

### ADIM 1: Supabase Veritabanında Tablo Oluşturma

1. **Supabase Dashboard'a gidin**: https://supabase.com/dashboard
2. **SQL Editor**'ü açın
3. **Aşağıdaki SQL kodunu çalıştırın**:

```sql
-- Rozetler tablosu (eğer yoksa)
CREATE TABLE IF NOT EXISTS user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  badge_id TEXT NOT NULL,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  progress INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- Index ekleme (performans için)
CREATE INDEX IF NOT EXISTS idx_user_badges_user_id ON user_badges(user_id);
CREATE INDEX IF NOT EXISTS idx_user_badges_badge_id ON user_badges(badge_id);

-- Test sonuçları tablosu (eğer yoksa)
CREATE TABLE IF NOT EXISTS test_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  category_id TEXT NOT NULL,
  scale_id TEXT NOT NULL,
  total_score INTEGER NOT NULL,
  result_category TEXT NOT NULL CHECK (result_category IN ('high', 'medium', 'low')),
  result_title TEXT NOT NULL,
  result_content TEXT NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, category_id, scale_id)
);

-- Index ekleme
CREATE INDEX IF NOT EXISTS idx_test_results_user_id ON test_results(user_id);
CREATE INDEX IF NOT EXISTS idx_test_results_category_scale ON test_results(category_id, scale_id);
```

**✅ Bu işlem sadece bir kez yapılacak!**

---

### ADIM 2: Rozet ID Formatı

Her test için rozet ID'si şu formatta olacak:
- **Format**: `{categoryId}-{scaleId}`
- **Örnek**: `ask-hayati-baglanma-stili`, `kariyer-basari-liderlik-potansiyeli`

Bu ID, test tamamlandığında otomatik olarak veritabanına kaydedilecek.

---

### ADIM 3: Test Etme

1. Bir test çözün
2. Sonuç sayfasında rozet kazanma modalı görünmeli
3. `/rozetler` sayfasına gidin
4. Tamamladığınız testin rozeti **aktif** görünmeli
5. Çözmediğiniz testlerin rozetleri **pasif** görünmeli

---

## 📍 ROZETLER SAYFASI LOKASYONU

Rozetler sayfası şu adreste olacak:
- **URL**: `/rozetler` veya `/badges`
- **Dosya**: `web/app/rozetler/page.tsx`

---

## 🎨 GÖRÜNÜM FARKI

### Aktif Rozet (Test Tamamlandı):
- ✅ Renkli (test özelinde renk)
- ✅ Parlak ve görünür
- ✅ "Tamamlandı" etiketi
- ✅ Tıklanabilir (test sonuçlarına gider)

### Pasif Rozet (Test Çözülmedi):
- ⭕ Gri tonlarda
- ⭕ Opak (opacity: 0.5)
- ⭕ "Çözülmedi" etiketi
- ⭕ Tıklanabilir (teste yönlendirir)

---

## 🔍 NASIL ÇALIŞIR?

1. **Test Çözme** → Sonuç kaydedilir (`test_results` tablosuna)
2. **Rozet Kontrolü** → API, kullanıcının hangi testleri çözdüğünü kontrol eder
3. **Rozet Kazanma** → Test tamamlandıysa ilgili rozet `user_badges` tablosuna eklenir
4. **Rozet Gösterimi** → `/rozetler` sayfası tüm rozetleri listeler, aktif/pasif durumlarına göre gösterir

---

## ❓ SORUN GİDERME

### Rozet görünmüyor?
- Veritabanında `user_badges` tablosu var mı kontrol edin
- Test sonucu kaydedildi mi kontrol edin
- Browser console'da hata var mı kontrol edin

### Rozet aktif görünmüyor?
- Kullanıcı giriş yapmış mı kontrol edin
- API endpoint'leri çalışıyor mu kontrol edin
- Veritabanında kayıt var mı kontrol edin

---

## 📝 NOTLAR

- Her test için otomatik olarak bir rozet oluşturulur
- Rozet isimleri ve ikonları test içeriğine göre özel olarak belirlenir
- Kullanıcı birden fazla kez aynı testi çözse bile rozet sadece bir kez kazanılır
- Rozetler kategorilere göre gruplandırılmış şekilde gösterilir

---

**Tüm teknik işlemler kod tarafında tamamlandı. Sadece Supabase'de tabloları oluşturmanız yeterli!** ✅


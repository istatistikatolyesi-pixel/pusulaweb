# Tasarım Notları ve Kurallar

## 🚫 Kullanılmayacak Terimler
- ❌ **"Ölçek"** - Asla kullanılmayacak!

## ✅ Kullanılacak Alternatifler
- ✅ "Test"
- ✅ "Değerlendirme"
- ✅ "Keşif Aracı"
- ✅ "Değerlendirme Aracı"
- ✅ Direkt kategori/test ismi (örn: "Aşk Haritanız", "Bağlanma Stili")

## 📝 Dil Yapısı Kuralları

### Bilimsel ama Anlaşılır
- Karmaşık istatistik terimleri kullanma
- Psikoloji terimlerini basitleştir
- Örneklerle açıkla
- Görsel metaforlar kullan

### Örnekler:
❌ "Bu ölçek, bağlanma stillerini ölçer"
✅ "Bu değerlendirme, ilişkilerdeki bağlanma şeklini keşfetmenize yardımcı olur"

❌ "Yüksek puan alanlar..."
✅ "Bu alanda güçlü olanlar..."

## 🎨 Glassmorphism Kullanımı

### Özellikler:
- `backdrop-blur-lg` veya `backdrop-blur-xl`
- Şeffaf arka plan: `bg-white/10` veya `bg-white/20`
- Hafif border: `border border-white/20`
- Gölge: `shadow-xl`

### Kullanılacak Yerler:
- ✅ Kartlar
- ✅ Modal'lar
- ✅ Navigation
- ✅ Sonuç sayfası öğeleri
- ✅ Soru kartları

## 📱 Sonuç Sayfası Gereksinimleri

### Görsel Zenginlik:
- İkonlar (her bölüm için)
- Gradientler
- Animasyonlar
- İllüstrasyonlar (mümkünse)
- Renk kodlaması

### Özellikler:
1. **Paylaş Butonu**
   - Sosyal medya paylaşımı
   - URL kopyalama
   - WhatsApp paylaşımı

2. **İndirme Butonu**
   - PNG/JPEG formatında
   - html2canvas kütüphanesi
   - Yüksek çözünürlük
   - Tüm sayfayı kapsamalı

### Tasarım Öğeleri:
- Başlık (büyük, vurgulu)
- Puan göstergesi (dairesel veya çubuk)
- İkonlu listeler
- Renkli bölümler
- Gradient arka planlar

## 🎮 Oyunlaştırma Elementleri

### Kullanılacaklar:
- Badge'ler
- İlerleme çubukları
- Seviye göstergeleri
- Başarı animasyonları
- İnteraktif hover efektleri

### Akış:
- Her adım net olmalı
- Geri dönüş mümkün olmalı
- Başarı hissi yaratılmalı
- Motivasyon verici metinler

## 🔄 Akıcılık Kuralları

1. **Sayfa Geçişleri**
   - Smooth animasyonlar
   - Loading durumları
   - Beklenmedik hata yok

2. **Kullanıcı Geri Bildirimi**
   - Her aksiyona görsel tepki
   - Hover efektleri
   - Loading durumları
   - Başarı mesajları

3. **Hata Yönetimi**
   - Anlaşılır hata mesajları
   - Geri dönüş yolları
   - Tekrar deneme seçenekleri

## 📐 Responsive Kuralları

- **Mobile-First**: Önce mobil, sonra desktop
- **Breakpoints**: 
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Touch-Friendly**: Minimum 44x44px butonlar
- **Okunabilirlik**: Mobilde en az 16px font

## 🎯 Performans

- Görseller optimize edilmeli
- Lazy loading kullanılmalı
- Animasyonlar smooth olmalı (60fps)
- Sayfa yükleme hızlı olmalı


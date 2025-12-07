# Pusula & Pusula Kids - Site Planı

## 🎯 Genel Yapı

### Ana Sayfa (`/`)
- **Karşılama Metni**: Profesyonel ama mizahi, oyunlaştırılmış ton
  - Başlık: "Hayatının Kullanım Kılavuzunu Keşfet! 📖"
  - Açıklama: Mizahi ama bilgilendirici metin
  - Oyunlaştırılmış dil kullanımı
- **2 Ana Kutu**:
  1. **Pusula** - "Kendini Değerlendir" 
     - Badge: "YETİŞKİNLER İÇİN"
     - İkon: 🧭 (animasyonlu)
     - Açıklama: İlişkiler, kariyer, kişilik
  2. **Pusula Kids** - "Çocuğunu Değerlendir"
     - Badge: "ÇOCUKLAR İÇİN"
     - İkon: 👶🧭 (animasyonlu)
     - Açıklama: Çocuk gelişimi ve ebeveyn rehberliği
- **Tasarım Özellikleri**:
  - Gradient arka plan (mor-indigo)
  - Hover efektleri
  - Animasyonlu ikonlar
  - CTA butonları (ok animasyonlu)

### Pusula Yolu (`/pusula`)
1. **Kategori Seçimi** (`/pusula`)
   - 6 kategori kartı
   - Animasyonlu, interaktif
   
2. **Test/Değerlendirme Seçimi** (`/pusula/[categoryId]`)
   - ⚠️ **ÖNEMLİ**: "Ölçek" ifadesi KULLANILMAYACAK
   - Seçilen kategoriye ait testler/değerlendirmeler listesi
   - Her test için bilimsel ama anlaşılır açıklama
   - Glassmorphism kartlar
   
3. **Quiz Sayfası** (`/pusula/[categoryId]/[scaleId]`)
   - Soru gösterimi (1/10, 2/10...)
   - İlerleme çubuğu
   - 3 seçenek (A, B, C)
   - Akıcı animasyonlar (soru değişimi)
   - Geri/İleri butonları
   
4. **Sonuç Hazırlanıyor** (`/pusula/[categoryId]/[scaleId]/loading`)
   - 2-3 saniye yüklenme animasyonu
   - Eğlenceli metinler ("Pusulanız kalibre ediliyor...")
   
5. **Sonuç Sayfası** (`/pusula/[categoryId]/[scaleId]/result`)
   - **Tasarım**: Güçlü, zengin, görsel materyal ve imgeler içeren
   - Kategori başlığı (örn: "Güvenli Liman Kaptanı")
   - Puan göstergesi (görsel, animasyonlu)
   - Genel değerlendirme (zengin tipografi)
   - Gizli Süper Güçleriniz (liste + ikonlar)
   - Gelişim Alanları & Pratik Tavsiyeler (liste + ikonlar)
   - **Paylaş Butonu**: Sosyal medya paylaşımı
   - **İndirme Butonu**: PNG/JPEG olarak sonuç sayfasını indirme
   - Görsel materyaller (ikonlar, illüstrasyonlar, gradientler)
   - Glassmorphism efektleri

### Pusula Kids Yolu (`/pusula-kids`)
1. **Kategori Seçimi** (`/pusula-kids`)
   - 5 kategori kartı (çocuklara yönelik)
   - Pusula Kids tasarım dili (daha oyuncu, renkli)
   
2. **Test/Değerlendirme Seçimi** (`/pusula-kids/[categoryId]`)
   - ⚠️ "Ölçek" ifadesi YOK
   - Çocuğa yönelik testler/değerlendirmeler
   
3. **Quiz Sayfası** (`/pusula-kids/[categoryId]/[scaleId]`)
   - Ebeveyn çocuğu için cevaplıyor
   - Sorular çocuk davranışlarına odaklı
   
4. **Sonuç Sayfası** (`/pusula-kids/[categoryId]/[scaleId]/result`)
   - Çocuğun özellikleri
   - Ebeveynlere yönelik tavsiyeler

## 🎨 Tasarım Prensipleri

### Dil Tonu
- **Bilimsel ama anlaşılır**: İstatistik bilmeyen biri de anlayabilmeli
- **"Ölçek" ifadesi YOK**: Daha genel terimler kullanılacak
- **Profesyonel ama mizahi**: Ciddi konuları eğlenceli dille anlat
- **Oyunlaştırılmış**: Badge'ler, seviyeler, ilerleme göstergeleri
- **Kullanıcı dostu**: Açık, anlaşılır, samimi

### Tasarım Trendleri
- **Glassmorphism (Saydam Cam Görünümü)**: 
  - Backdrop blur efektleri
  - Şeffaf arka planlar
  - Hafif border ve shadow
  - Uygun yerlerde kullanılacak

### Renk Paleti

#### Pusula (Ana Marka)
- Ana Renk: Mor (#8B5CF6 veya #7C3AED)
- Vurgu Rengi: Sarı/Amber (#F59E0B)
- Destek Renkler: Mavi tonları

#### Pusula Kids
- Ana Renk: Canlı Lapis Mavisi (#4F46E5)
- Vurgu Rengi: Mango Sarısı (#F59E0B)
- Destek Rengi: Nane Yeşili (#10B981)

### Animasyonlar
- Framer Motion ile smooth geçişler
- Hover efektleri
- Sayfa geçişleri
- İlerleme animasyonları
- Başarı animasyonları (sonuç sayfasında)

## 📱 Responsive Tasarım
- **Mobile-First**: Önce mobil, sonra desktop
- Tüm sayfalar mobil uyumlu
- Dokunmatik dostu butonlar

## 🗂️ Dosya Yapısı

```
web/
├── app/
│   ├── page.tsx                    # Ana sayfa
│   ├── pusula/
│   │   ├── page.tsx                # Kategori listesi
│   │   ├── [categoryId]/
│   │   │   ├── page.tsx            # Test/Değerlendirme listesi
│   │   │   └── [scaleId]/
│   │   │       ├── page.tsx        # Quiz sayfası
│   │   │       ├── loading/
│   │   │       │   └── page.tsx    # Yüklenme ekranı
│   │   │       └── result/
│   │   │           └── page.tsx    # Sonuç sayfası
│   └── pusula-kids/
│       └── (aynı yapı)
├── components/
│   ├── CompassIcon.tsx
│   ├── CategoryCard.tsx
│   ├── ScaleCard.tsx
│   ├── QuestionCard.tsx
│   ├── ProgressBar.tsx
│   ├── ResultCard.tsx
│   └── LoadingAnimation.tsx
├── data/
│   ├── pusula/
│   │   ├── index.ts
│   │   └── data-*.js
│   └── pusula-kids/
│       └── (henüz eklenmedi)
└── types/
    └── quiz.ts
```

## 🎯 Kullanıcı Akışı

```
Ana Sayfa
    ↓
[Kendini Değerlendir] → Pusula Kategori Listesi
    ↓                          ↓
[Çocuğunu Değerlendir] → Pusula Kids Kategori Listesi
    ↓
Kategori Seçimi
    ↓
Test/Değerlendirme Seçimi
    ↓
Quiz (10 Soru)
    ↓
Yüklenme Ekranı (2-3 sn)
    ↓
Sonuç Sayfası
```

## 📝 İçerik Notları

### Ana Sayfa Metinleri
- Başlık: Oyunlaştırılmış, merak uyandırıcı
- Alt başlık: Ne olduğunu açıkça anlat
- Buton metinleri: Aksiyona yönlendirici

### Quiz Sayfası
- Sorular: Net, anlaşılır
- Seçenekler: 3 seçenek (A, B, C)
- İlerleme: Görsel feedback

### Sonuç Sayfası
- Başlık: Yaratıcı, akılda kalıcı
- İçerik: Empatik, harekete geçirici
- Tavsiyeler: Somut, uygulanabilir

## ✅ Uygulama Sırası

1. ✅ Veri entegrasyonu (tamamlandı)
2. ✅ Ana sayfa tasarımı (tamamlandı)
3. ⏭️ Pusula kategori listesi (glassmorphism ile)
4. ⏭️ Test/Değerlendirme listesi sayfası (ölçek kelimesi YOK)
5. ⏭️ Quiz sayfası (akıcı animasyonlar)
6. ⏭️ Yüklenme ekranı
7. ⏭️ Sonuç sayfası (zengin görsel, paylaş/indir özelliği)
8. ⏭️ Pusula Kids entegrasyonu
9. ⏭️ Glassmorphism efektleri (tüm sayfalara)
10. ⏭️ Responsive optimizasyon
11. ✅ PNG/JPEG indirme özelliği (html2canvas - kuruldu)


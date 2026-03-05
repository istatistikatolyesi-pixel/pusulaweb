# Profesyonel Dağ Tırmanışı Yolculuk Haritası - Yeniden Tasarım Planı

## Hedef
Pusula ve Pusula Kids sayfalarına doğrudan entegre edilmiş, AAA kalitesinde, emoji-free, profesyonel bir dağ tırmanışı ilerleme görselleştirmesi oluşturmak.

---

## 1. Yeni Dosya: `web/hooks/useJourneyProgress.ts` (Custom Hook)
MountainMap.tsx'teki veri çekme/hesaplama mantığını ayrıştır, paylaşılabilir hook yap.
- `useJourneyProgress(variant)` → `{ camps, stats, loading, user }`
- Döndürdüğü veriler: camps[], overallProgress, completedScales, totalScales, completedCategoryCount, allComplete, totalXP, level, streak, isPremium, loading
- API çağrıları: `/api/user/results`, `/api/user/streak`, `/api/user/profile`
- Clerk `useUser()` ile auth kontrol

## 2. Yeni Dosya: `web/components/journey/JourneyHeroMap.tsx` (Ana Bileşen)
Pusula/Kids sayfalarına gömülen kompakt dağ panoraması (hero section).

### Görsel Tasarım (420px desktop, 300px mobil):
```
┌─────────────────────────────────────────────────────────────────┐
│  Koyu gradyan gökyüzü + SVG yıldız/bulut katmanları            │
│                                                                 │
│     SVG dağ silüetleri (3 katman - derinlik efekti)             │
│                                                                 │
│  ●─────●─────●─────◉─ ─ ─ ●─ ─ ─ ●─ ─ ─ 🏁                   │
│  Aşk   Kariyer Kişisel [SEN]  Zihin  Sosyal  ZİRVE             │
│  ✓      ✓       ✓    BURADASIN                                  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Sv.3 Kaşif │ ████████████░░░░░░ 45% │ 12/26 Test       │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Bileşen Yapısı:
- **Arka plan:** Koyu gradient (Pusula: indigo-navy, Kids: sky-cyan)
- **Dağ katmanları:** 3 SVG path layer (arka: %20 opacity, orta: %35, ön: %50) - derinlik hissi
- **Rota yolu:** Dağın eteğinden zirveye doğru kıvrılan SVG path
  - Tamamlanan kısım: Gradient stroke + glow efekti (pathLength animasyon)
  - Tamamlanmamış kısım: Kesikli, soluk stroke
- **Kategori düğümleri:** Yol üzerindeki daire noktalar
  - Tamamlanmış: Yeşil çember + CheckCircle Lucide icon
  - Aktif (mevcut): Nabız efekti + kategori accent rengi + MapPin Lucide icon
  - Kilitli: Soluk çember + Lock icon
  - Her düğümün altında kategori adı (küçük, zarif tipografi)
  - Mini progress ring (SVG circle, completedScales/totalScales)
- **Mevcut konum:** MapPin Lucide icon, pulsating glow, "Buradasın" etiketi
- **Zirve:** Flag Lucide icon (ulaşılmadı) veya Trophy (ulaşıldı), radial glow
- **İstatistik çubuğu:** Glassmorphism bar (alt kısım)
  - Seviye + unvan (Lucide icon ile, emoji yerine)
  - Progress bar (% ile)
  - Tamamlanan test sayısı
- **Giriş yapılmamışsa:** Tüm görsel blur efekti + overlay:
  - "Yolculuğunu takip et" başlık
  - "Giriş Yap" butonu (Clerk signIn)

### Responsive Davranış:
- Desktop: Tam panorama, yatay düzende dağ + rota
- Mobil: Daha kompakt (300px), yatay rota noktaları küçültülmüş

## 3. Dosya Güncelleme: `web/lib/xp.ts`
Level emoji'lerini Lucide ikon isimlerine çevir:
```
🌱 → 'Sprout'    🔍 → 'Search'     🗺️ → 'Map'      🧭 → 'Compass'
⭐ → 'Star'      🌊 → 'Waves'      🔮 → 'Eye'       👑 → 'Crown'
```
`icon: string` alanı `iconName: string` olarak değişir.

## 4. Dosya Güncelleme: `web/lib/categoryTheme.ts`
- `emoji: string` alanı kaldırılır (CampNode'da artık Lucide icon kullanılacak)
- Zaten `iconName` alanı var, bu kullanılacak
- Lucide icon referansı: `categoryIconMap` ile eşlenir

## 5. Dosya Güncelleme: `web/components/journey/ClimberIcon.tsx`
Emoji kaldır, Lucide ile değiştir:
- 🧗 → `<Mountain />` veya `<User />` Lucide ikonu (gradient circle içinde)
- 🧒 → `<Baby />` Lucide ikonu
- 🏔️ → `<Trophy />` Lucide ikonu (summit)
- ✦ konfeti → CSS gradient nokta animasyonları (div + border-radius)

## 6. Dosya Güncelleme: `web/components/journey/MountainSummit.tsx`
- 🏆 → `<Trophy />` Lucide ikonu
- ⛰️/🏔️ → `<Flag />` Lucide ikonu
- ✦★✧◆ konfeti → Küçük animasyonlu CSS gradient daireeler/kareler

## 7. Dosya Güncelleme: `web/components/journey/MountainBackground.tsx`
- 🦋 kelebekler kaldırılır → Küçük parlak SVG parçacıklar (Lucide Sparkles gibi)
- Dağ silüetleri geliştirilir (daha detaylı SVG path)
- Gökyüzü gradyanı zenginleştirilir

## 8. Dosya Güncelleme: `web/components/journey/CampNode.tsx`
- `{theme.emoji}` → Lucide icon component (`categoryIconMap[categoryId]`)
- Daha profesyonel kart tasarımı

## 9. Dosya Güncelleme: `web/components/journey/XPLevelBadge.tsx`
- `{level.icon}` (emoji) → Lucide icon component (level.iconName referansı ile)

## 10. Dosya Güncelleme: `web/components/journey/MountainMap.tsx`
- `useJourneyProgress` hook'unu kullan (veri çekme mantığı hook'a taşındı)
- `level.icon` emoji kullanımı kaldır → Lucide ikonu

## 11. Dosya Güncelleme: `web/app/pusula/page.tsx`
- JourneyHeroMap bileşenini import et
- Header ile kategori kartları arasına yerleştir
- `<JourneyHeroMap variant="pusula" />` ekle
- Giriş yapılmamışsa da gösterilir (bulanık/kilitli hali)

## 12. Dosya Güncelleme: `web/app/pusula-kids/page.tsx`
- Aynı entegrasyon: `<JourneyHeroMap variant="kids" />`

---

## Emoji → Lucide İkon Dönüşüm Tablosu

| Konum | Eski (Emoji) | Yeni (Lucide) |
|-------|-------------|---------------|
| ClimberIcon | 🧗 | Mountain (icon in gradient circle) |
| ClimberIcon | 🧒 | Baby |
| ClimberIcon | 🏔️ (summit) | Trophy |
| ClimberIcon | ✦ (stars) | CSS gradient dots |
| MountainSummit | 🏆 | Trophy |
| MountainSummit | ⛰️/🏔️ | Flag |
| MountainSummit | ✦★✧◆ | CSS animated shapes |
| MountainBackground | 🦋 | Sparkle SVG particles |
| CampNode | theme.emoji | Lucide icon via categoryIconMap |
| XPLevelBadge | level.icon | Lucide icon via iconName |
| xp.ts levels | 🌱🔍🗺️🧭⭐🌊🔮👑 | Sprout, Search, Map, Compass, Star, Waves, Eye, Crown |

---

## Tasarım Prensipler

1. **Renk Derinliği:** Çok katmanlı gradyanlar, düz renkler yerine
2. **Gölge Sistemi:** Gerçekçi derinlik (multi-layer box-shadow, inner glow)
3. **Tipografi:** letter-spacing, font-weight varyasyonu, text-shadow
4. **Animasyon:** Doğal easing (ease-out, yüksek damping spring), orkestre edilmiş zamanlama
5. **Tutarlılık:** Tek tasarım dili, profesyonel arayüz
6. **Boşluk:** Nefes alanı, sıkışık olmayan yerleşim
7. **Mikro-etkileşimler:** Hover, focus, transition durumları

## Uygulama Sırası
1. `useJourneyProgress` hook oluştur
2. `xp.ts` emoji → iconName güncellemesi
3. `categoryTheme.ts` emoji alanı kaldırma
4. `JourneyHeroMap.tsx` yeni bileşen oluştur
5. Mevcut bileşenleri güncelle (ClimberIcon, MountainSummit, MountainBackground, CampNode, XPLevelBadge, MountainMap)
6. Pusula ve Kids sayfalarına JourneyHeroMap entegre et
7. TypeScript kontrolü

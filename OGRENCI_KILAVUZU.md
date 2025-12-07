# PUSULA PROJESİ - SIFIRDAN ÖĞRENME KILAVUZU

**Merhaba!** 👋

Kodlama konusunda sıfır bilginiz olduğunu belirttiğiniz için, her adımı size açıklayarak ilerleyeceğiz. Bu kılavuz, geliştirme süreci boyunca size rehberlik edecek.

---

## 🎓 BÖLÜM 1: TEMEL KAVRAMLAR (Başlangıç Seviyesi)

### 1.1. Web Sitesi Nasıl Çalışır?

**Basit Açıklama:**
- Bir web sitesi, bilgisayarınızdaki dosyalar gibi çalışır
- Ancak bu dosyalar internette bir sunucuda (server) saklanır
- Kullanıcılar tarayıcılarıyla (Chrome, Safari) bu dosyalara erişir
- Tarayıcı, dosyaları okur ve görsel bir sayfa olarak gösterir

**Örnek:**
- Google'a gittiğinizde, aslında Google'ın sunucularındaki dosyaları görüyorsunuz
- Aynı şekilde Pusula sitesine gidildiğinde, bizim hazırladığımız dosyaları görecekler

### 1.2. Kod Nedir?

**Basit Açıklama:**
- Kod, bilgisayara ne yapması gerektiğini söyleyen talimatlardır
- İnsanlar için yazılmış gibi görünür ama aslında bilgisayarın anlayabileceği bir dildir
- Örneğin: "Buraya bir buton koy, tıklandığında bir sonraki sayfaya git"

**Analoji:**
- Yemek tarifi gibi düşünebilirsiniz
- Her adım kodlarda bir satır gibidir
- Tarifi takip ederek, istediğiniz yemeği elde edersiniz

### 1.3. Programlama Dilleri

**Pusula Projesi İçin:**
- **JavaScript:** Sayfanın davranışlarını kontrol eder (butona tıklama, sayfa değiştirme)
- **HTML:** Sayfanın iskeletini oluşturur (başlıklar, paragraflar, butonlar)
- **CSS:** Sayfanın görünümünü belirler (renkler, fontlar, yerleşim)

**Not:** Sizin bu dilleri öğrenmenize gerek yok. Ben yazacağım, size açıklayacağım.

---

## 🛠️ BÖLÜM 2: KULLANACAĞIMIZ ARAÇLAR

### 2.1. Geliştirme Ortamı

**VS Code (Visual Studio Code):**
- Kod yazmak için kullanacağımız program
- Ücretsiz ve yaygın kullanılan bir editör
- Windows, Mac, Linux'ta çalışır

**Sizin Yapmanız Gereken:**
- İndirmek ve kurmak (ben yardımcı olacağım)

### 2.2. Node.js ve npm

**Node.js Nedir?**
- JavaScript'i bilgisayarınızda çalıştıran bir program
- Web sitesi geliştirmek için gereklidir

**npm Nedir?**
- Hazır kod paketlerini (kütüphaneleri) yüklemek için kullanılan araç
- Örnek: "Tailwind CSS" paketini npm ile yükleriz

**Sizin Yapmanız Gereken:**
- İndirmek ve kurmak (ben yardımcı olacağım)
- Terminal'de komutlar çalıştırmak (komutları size vereceğim)

### 2.3. Git (Opsiyonel ama Önerilen)

**Git Nedir?**
- Kodlarınızın versiyonlarını takip eden sistem
- Bir şeyler bozulursa geri dönebilirsiniz
- Kodlarınızı internet üzerinde saklamak için GitHub kullanılır

**Sizin Yapmanız Gereken:**
- İndirmek ve kurmak (ben yardımcı olacağım)

---

## 📁 BÖLÜM 3: PROJE YAPISI (Basit Açıklama)

### 3.1. Klasör Yapısı

Proje klasörünüz şöyle görünecek:

```
Pusula/                    (Ana klasör)
├── public/                (Herkesin görebileceği dosyalar: resimler, logolar)
├── src/                   (Asıl kodlar burada)
│   ├── pages/            (Sayfalar: ana sayfa, test sayfası, vb.)
│   ├── components/       (Tekrar kullanılan parçalar: butonlar, kartlar)
│   ├── data/             (İçerikler: sorular, sonuçlar - JSON dosyaları)
│   └── styles/           (Stiller: renkler, fontlar)
├── package.json          (Proje ayarları ve bağımlılıklar)
└── README.md             (Proje açıklaması)
```

**Analoji:**
- Bir ev düşünün
- `public/` = Bahçe (herkes görebilir)
- `src/` = Evin içi (kodlar burada)
- `pages/` = Odalar (her oda bir sayfa)
- `components/` = Mobilyalar (her odada kullanılabilir)

### 3.2. Dosya Türleri

**`.js` veya `.jsx`:** JavaScript kodları
**`.css`:** Stil dosyaları
**`.json`:** Veri dosyaları (sorular, sonuçlar)
**`.md`:** Dokümantasyon (açıklama dosyaları)

---

## 🔄 BÖLÜM 4: GELİŞTİRME SÜRECİ (Adım Adım)

### Adım 1: Kurulum (İlk Gün)
**Ne Yapacağız:**
1. Node.js kurulumu
2. Proje klasörü oluşturma
3. Next.js kurulumu (komut ile)
4. Tailwind CSS kurulumu (komut ile)

**Size Açıklayacağım:**
- Her komutu ne işe yaradığını
- Neden gerekli olduğunu
- Sonuçlarını

**Sizin Yapmanız Gereken:**
- Komutları çalıştırmak (kopyala-yapıştır)
- Sonuçları bana bildirmek

### Adım 2: Dosya Yapısı Oluşturma
**Ne Yapacağız:**
1. Klasörleri oluşturma
2. Temel dosyaları ekleme
3. İçeriği organize etme

**Size Göstereceğim:**
- Her klasörün ne işe yaradığını
- Dosyalar arası ilişkileri

### Adım 3: İçerik Hazırlama
**Ne Yapacağız:**
1. Kategorileri JSON'a çevirme
2. Soruları JSON'a çevirme
3. Sonuçları JSON'a çevirme

**Size Açıklayacağım:**
- JSON formatının ne olduğunu
- Neden bu formatta sakladığımızı
- Nasıl düzenleyebileceğinizi

**Örnek JSON:**
```json
{
  "kategori": "Aşk Hayatı",
  "testler": [
    {
      "id": 1,
      "baslik": "Bağlanma Stiliniz",
      "sorular": [...]
    }
  ]
}
```

### Adım 4: Sayfaları Oluşturma
**Ne Yapacağız:**
1. Ana sayfa (Landing Page)
2. Kategori seçim sayfası
3. Test çözme sayfası
4. Sonuç sayfası

**Size Göstereceğim:**
- Her sayfanın kodunu
- Neden böyle yazdığımızı
- Nasıl çalıştığını

**Test Ederken:**
- Tarayıcıda açıp göreceksiniz
- Hata varsa birlikte düzelteceğiz

### Adım 5: Mantık Ekleme
**Ne Yapacağız:**
1. Puanlama algoritması
2. Sonuç hesaplama
3. Sayfa geçişleri

**Size Açıklayacağım:**
- Mantığın nasıl çalıştığını
- Örneklerle göstereceğim

**Örnek:**
- Kullanıcı sorulara cevap verir
- Her cevap puana çevrilir (A=10, B=5, C=1)
- Toplam puan hesaplanır
- Puana göre kategori belirlenir (10-40: Düşük, vb.)
- İlgili sonuç metni gösterilir

### Adım 6: Tasarım ve Stil
**Ne Yapacağız:**
1. Renkleri uygulama
2. Fontları ekleme
3. Mobil uyumlu yapma
4. Animasyonlar ekleme

**Size Göstereceğim:**
- Tailwind CSS ile nasıl stil verildiğini
- Responsive tasarımın ne olduğunu
- Mobil ve masaüstü farklarını

### Adım 7: Test ve Düzeltmeler
**Ne Yapacağız:**
1. Her özelliği test etme
2. Hataları bulma ve düzeltme
3. Farklı cihazlarda test etme

**Size Öğreteceğim:**
- Nasıl test edileceğini
- Ne aradığınızı
- Hata bildirimini nasıl yapacağınızı

### Adım 8: Yayına Alma (Deployment)
**Ne Yapacağız:**
1. Vercel'e yükleme
2. Domain bağlama
3. Son kontroller

**Size Açıklayacağım:**
- Deployment'un ne olduğunu
- Vercel'in nasıl çalıştığını
- Domain bağlamanın nasıl yapıldığını

---

## 💡 BÖLÜM 5: ÖĞRENME İPUÇLARI

### 5.1. Soru Sormaktan Çekinmeyin
- Anlamadığınız bir şey varsa sorun
- Teknik terimler için açıklama isteyin
- Her adımı anladığınızdan emin olun

### 5.2. Adım Adım İlerleyin
- Bir seferde çok şey öğrenmeye çalışmayın
- Her adımı anladıktan sonra bir sonrakine geçin
- Not almak isterseniz alın

### 5.3. Deneme Yapın
- Kodları kendiniz değiştirmeyi deneyin
- Sonuçları görün
- Hata yapmaktan korkmayın (ben düzeltirim)

### 5.4. Tekrar Edin
- Aynı kavramlar tekrar tekrar gelecek
- Her tekrarda daha iyi anlayacaksınız
- Sabırlı olun

---

## 🎯 BÖLÜM 6: BEKLENTİLER

### 6.1. Sizden Beklenenler
✅ **İletişim:** Sorularınızı ve geri bildirimlerinizi paylaşın
✅ **İçerik:** Sorular, sonuçlar gibi içerikleri sağlayın
✅ **Kararlar:** Tasarım ve içerik kararlarında aktif olun
✅ **Test:** Siteyi test edip geri bildirim verin

### 6.2. Benden Beklenenler
✅ **Kod Yazma:** Tüm kodları ben yazacağım
✅ **Açıklama:** Her adımı açıklayacağım
✅ **Rehberlik:** Size öğretmeye çalışacağım
✅ **Sorun Çözme:** Herhangi bir sorun olursa çözeceğim

---

## 📚 BÖLÜM 7: SIKÇA SORULAN SORULAR (Başlangıç İçin)

### S: "Terminal nedir?"
**C:** Terminal, bilgisayarınıza komut vermek için kullandığınız bir penceredir. Kod yazmadan, metin komutlarıyla işlem yaparsınız.

**Nasıl Açılır:**
- **Mac:** Spotlight'ta "Terminal" yazın
- **Windows:** Başlat menüsünde "Command Prompt" veya "PowerShell"

### S: "npm install ne demek?"
**C:** "npm install", hazır kod paketlerini indirip projenize eklemek için kullanılan komuttur. Örneğin, "npm install tailwindcss" dediğimizde, Tailwind CSS paketini indiriyoruz.

### S: "Build ne demek?"
**C:** Build, kodlarınızı web sitesinde çalışabilir hale getirme işlemidir. Kullanıcıların göreceği son halini oluşturur.

### S: "Deploy ne demek?"
**C:** Deploy, web sitenizi internete yükleme, herkesin erişebileceği hale getirme işlemidir.

### S: "Component ne demek?"
**C:** Component, tekrar kullanılabilen kod parçasıdır. Örneğin, bir buton komponenti yaparsak, her yerde aynı butonu kullanabiliriz.

---

## 🚀 BÖLÜM 8: İLK ADIMLAR

### Şimdi Ne Yapmalıyız?

1. **Kurulum Öncesi Bilgi Formunu Doldurun**
   - `KURULUM_ONCESI_BILGILER.md` dosyasını açın
   - Mümkün olduğunca doldurun
   - Hazır olmayan kısımları belirtin

2. **İçerik Hazırlığı**
   - En azından kategorileri belirleyin
   - Sorular ve sonuçlar için bir plan yapın

3. **Teknik Hazırlık**
   - VS Code'u indirin (opsiyonel, ben de yapabilirim)
   - Terminal'in nerede olduğunu öğrenin

4. **Bana Geri Bildirim Verin**
   - Formu doldurduktan sonra haber verin
   - Sorularınız varsa sorun
   - Hazır olduğunuzda kuruluma başlayalım

---

## 📞 DESTEK

**Herhangi bir sorunuz olursa:**
- Bu dosyayı referans olarak kullanabilirsiniz
- Teknik terimler için bana sorabilirsiniz
- Adımları tekrar açıklayabilirim

**Unutmayın:**
- Herkes bir yerden başlar
- Kodlama öğrenmek zaman alır
- Bu proje, öğrenmek için harika bir fırsat
- Ben size rehberlik edeceğim

---

**Hazırsanız, ilk adıma geçelim! 🎉**


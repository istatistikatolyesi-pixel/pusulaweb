# GitHub'a Yükleme Rehberi

Bu rehber, Pusula projenizi GitHub'a yüklemeniz için adım adım talimatlar içerir.

## 📋 Ön Gereksinimler

1. **GitHub hesabı** (yoksa https://github.com/signup adresinden oluşturun)
2. **Git kurulumu** (genellikle zaten yüklüdür)

---

## 🚀 Adım 1: Git Kurulumunu Kontrol Etme

Terminal'de şu komutu çalıştırın:

```bash
git --version
```

Eğer Git yüklü değilse:
- **macOS**: `brew install git` veya [git-scm.com](https://git-scm.com/download/mac) adresinden indirin
- **Windows**: [git-scm.com](https://git-scm.com/download/win) adresinden indirin

---

## 📝 Adım 2: Git Yapılandırması (İlk Kez Kullanıyorsanız)

Terminal'de şu komutları çalıştırın (kendi bilgilerinizle değiştirin):

```bash
git config --global user.name "Adınız Soyadınız"
git config --global user.email "email@example.com"
```

---

## 🔐 Adım 3: GitHub'da Repository Oluşturma

1. GitHub'a giriş yapın: https://github.com
2. Sağ üst köşede **"+"** butonuna tıklayın
3. **"New repository"** seçeneğini seçin
4. Repository bilgilerini doldurun:
   - **Repository name**: `pusula` (veya istediğiniz isim)
   - **Description**: "Pusula - Kendini Keşfetme Yolculuğu"
   - **Public** veya **Private** seçin (önerilen: Private)
   - **Initialize this repository with a README** ✅ (İŞARETLEMEYİN - proje zaten var)
5. **"Create repository"** butonuna tıklayın

---

## 💻 Adım 4: Projeyi Git ile Başlatma

Terminal'de proje klasörüne gidin ve şu komutları çalıştırın:

```bash
cd /Users/oguzhancicek/Desktop/Pusula

# Git repository'sini başlat
git init

# Tüm dosyaları ekle
git add .

# İlk commit'i yap
git commit -m "İlk commit: Pusula projesi başlangıcı"

# Ana branch'i main olarak ayarla
git branch -M main
```

---

## 🔗 Adım 5: GitHub Repository'sini Bağlama

GitHub'da oluşturduğunuz repository sayfasına gidin. Şu komutları çalıştırın (URL'yi kendi repository URL'nizle değiştirin):

```bash
# GitHub repository'sini remote olarak ekle
git remote add origin https://github.com/KULLANICIADI/REPOSITORYADI.git

# VEYA SSH kullanıyorsanız:
# git remote add origin git@github.com:KULLANICIADI/REPOSITORYADI.git

# Dosyaları GitHub'a yükle
git push -u origin main
```

**Not**: KULLANICIADI ve REPOSITORYADI'yi kendi bilgilerinizle değiştirin.

---

## 🔑 Adım 6: Kimlik Doğrulama

İlk push yaparken GitHub kimlik doğrulaması isteyebilir:

### Yöntem 1: Personal Access Token (Önerilen)

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. **"Generate new token"** butonuna tıklayın
3. **repo** yetkisini seçin
4. Token'ı kopyalayın
5. Push yaparken şifre yerine bu token'ı kullanın

### Yöntem 2: GitHub CLI

```bash
# GitHub CLI'yı yükleyin (macOS)
brew install gh

# GitHub'a giriş yapın
gh auth login
```

---

## ✅ Adım 7: Kontrol Etme

GitHub repository sayfanızı yenileyin. Tüm dosyaların yüklendiğini görmelisiniz!

---

## 📤 Sonraki Güncellemeler İçin

Projede değişiklik yaptıktan sonra şu komutlarla güncelleyin:

```bash
cd /Users/oguzhancicek/Desktop/Pusula

# Değişiklikleri kontrol et
git status

# Değişen dosyaları ekle
git add .

# Commit yap
git commit -m "Açıklayıcı mesaj (örn: Yeni özellik eklendi)"

# GitHub'a yükle
git push
```

---

## 🛠️ Hata Çözümleri

### "remote origin already exists" hatası
```bash
git remote remove origin
git remote add origin https://github.com/KULLANICIADI/REPOSITORYADI.git
```

### "Permission denied" hatası
- Personal Access Token kullanmayı deneyin
- SSH key'leri kontrol edin

### "Large files" uyarısı
`.gitignore` dosyasında büyük dosyaları ekleyin (zaten ekledik).

---

## 📚 Ek Bilgiler

### .gitignore Dosyası
Proje kök dizininde `.gitignore` dosyası var. Bu dosya, GitHub'a yüklenmemesi gereken dosyaları (node_modules, .env.local vb.) listeler.

### Branch Kullanımı
Ana branch `main` olarak ayarlanmıştır. Yeni özellikler için branch oluşturabilirsiniz:

```bash
# Yeni branch oluştur
git checkout -b yeni-ozellik

# Değişiklikleri commit et
git add .
git commit -m "Yeni özellik eklendi"

# Branch'i GitHub'a yükle
git push -u origin yeni-ozellik
```

---

## 🎉 Tamamlandı!

Artık projeniz GitHub'da! 🚀

Sorularınız için GitHub Docs'a bakabilirsiniz: https://docs.github.com


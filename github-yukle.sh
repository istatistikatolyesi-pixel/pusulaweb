#!/bin/bash

# GitHub'a Yükleme Scripti
# Bu scripti çalıştırmadan önce:
# 1. GitHub'da repository oluşturun
# 2. Repository URL'ini alın
# 3. Aşağıdaki REPOSITORY_URL değişkenini düzenleyin

echo "🚀 Pusula Projesi GitHub'a Yükleniyor..."
echo ""

# ⚠️ ÖNEMLİ: Bu URL'yi kendi repository URL'nizle değiştirin!
# GitHub'da repository oluşturduktan sonra URL'yi buraya yapıştırın
REPOSITORY_URL="https://github.com/KULLANICIADI/pusula.git"

# Git kurulumunu kontrol et
if ! command -v git &> /dev/null; then
    echo "❌ Git yüklü değil! Lütfen önce Git'i yükleyin."
    exit 1
fi

echo "✅ Git kurulu"
echo ""

# Mevcut dizini kontrol et
if [ ! -f "package.json" ] && [ ! -f "web/package.json" ]; then
    echo "❌ Hata: Proje dizininde değilsiniz!"
    echo "Lütfen şu komutu çalıştırın: cd /Users/oguzhancicek/Desktop/Pusula"
    exit 1
fi

# Repository URL kontrolü
if [[ "$REPOSITORY_URL" == "https://github.com/KULLANICIADI/pusula.git" ]]; then
    echo "⚠️  UYARI: Repository URL'ini düzenlemediniz!"
    echo ""
    echo "Lütfen bu dosyayı düzenleyin ve REPOSITORY_URL değişkenini"
    echo "kendi GitHub repository URL'nizle değiştirin."
    echo ""
    echo "Veya manuel olarak şu komutları çalıştırabilirsiniz:"
    echo ""
    echo "  git init"
    echo "  git add ."
    echo "  git commit -m 'İlk commit: Pusula projesi'"
    echo "  git branch -M main"
    echo "  git remote add origin YOUR_REPO_URL"
    echo "  git push -u origin main"
    echo ""
    exit 1
fi

# Git repository'sini başlat
if [ ! -d ".git" ]; then
    echo "📦 Git repository başlatılıyor..."
    git init
else
    echo "✅ Git repository zaten başlatılmış"
fi

# Dosyaları ekle
echo "📝 Dosyalar ekleniyor..."
git add .

# Commit yap
echo "💾 Commit yapılıyor..."
git commit -m "İlk commit: Pusula projesi - Tam fonksiyonel web uygulaması" || {
    echo "⚠️  Commit yapılamadı. Değişiklik yoksa bu normaldir."
}

# Branch'i main olarak ayarla
git branch -M main

# Remote ekle (varsa sil, yenisini ekle)
if git remote | grep -q "origin"; then
    echo "🔄 Mevcut remote kaldırılıyor..."
    git remote remove origin
fi

echo "🔗 GitHub repository'si bağlanıyor..."
git remote add origin "$REPOSITORY_URL"

echo ""
echo "📤 GitHub'a yükleniyor..."
echo "⚠️  Not: Eğer kimlik doğrulama isterse:"
echo "   - Kullanıcı adı: GitHub kullanıcı adınız"
echo "   - Şifre: Personal Access Token (Settings > Developer settings > Personal access tokens)"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Başarılı! Proje GitHub'a yüklendi!"
    echo "🌐 Repository URL'niz: $REPOSITORY_URL"
else
    echo ""
    echo "❌ Hata oluştu. Lütfen şunları kontrol edin:"
    echo "   1. Repository URL'si doğru mu?"
    echo "   2. GitHub kimlik doğrulaması yapıldı mı?"
    echo "   3. Personal Access Token kullandınız mı?"
fi


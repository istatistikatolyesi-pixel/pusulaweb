'use client';

import { motion } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { useUser } from '@clerk/nextjs';
import { getCategory, getScale } from '@/data/pusula';
import type { Scale, ScaleResult } from '@/types/quiz';
import html2canvas from 'html2canvas';

export default function ResultPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { user, isLoaded } = useUser();
  const categoryId = params?.categoryId as string;
  const scaleId = params?.scaleId as string;
  const scoreParam = searchParams?.get('score');
  const categoryParam = searchParams?.get('category');

  const [scale, setScale] = useState<Scale | null>(null);
  const [result, setResult] = useState<ScaleResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);
  const [newBadges, setNewBadges] = useState<Badge[]>([]);
  const [currentBadgeIndex, setCurrentBadgeIndex] = useState(0);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const resultCardRef = useRef<HTMLDivElement>(null);
  const shareCardRef = useRef<HTMLDivElement>(null);

  const totalScore = scoreParam ? parseInt(scoreParam, 10) : 0;
  const resultCategory = (categoryParam as 'high' | 'medium' | 'low') || 'low';

  useEffect(() => {
    if (categoryId && scaleId) {
      const scaleData = getScale(categoryId, scaleId);
      if (scaleData) {
        setScale(scaleData);
        setResult(scaleData.results[resultCategory]);
      } else {
        router.push(`/pusula/${categoryId}`);
      }
      setLoading(false);
    }
  }, [categoryId, scaleId, resultCategory, router]);

  // Kullanıcı giriş yaptıysa sonucu kaydet ve rozet kontrolü yap
  useEffect(() => {
    if (isLoaded && user && scale && result && !resultSaved) {
      saveResultToDatabase();
    }
  }, [isLoaded, user, scale, result, resultSaved]);

  // Sonuç kaydedildikten sonra rozet kontrolü yap
  useEffect(() => {
    if (resultSaved && user && scale && categoryId) {
      checkBadges();
    }
  }, [resultSaved, user, scale, categoryId]);

  // Rozet kontrolü
  const checkBadges = async () => {
    if (!user || !scale || !categoryId) return;

    try {
      // 1. Test-spesifik rozeti kontrol et ve kazan
      const testBadge = getTestBadge(categoryId, scaleId);
      if (testBadge) {
        // Bu test için rozet var mı kontrol et
        const badgeCheckResponse = await fetch(`/api/user/badges?userId=${user.id}`);
        const badgeCheckData = await badgeCheckResponse.json();
        const hasTestBadge = badgeCheckData.success && badgeCheckData.badges?.some(
          (b: any) => b.badge_id === testBadge.id
        );

        if (!hasTestBadge) {
          // Test rozetini kaydet
          await fetch('/api/user/badges', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ badgeId: testBadge.id }),
          });

          // Rozet modalını göster
          setNewBadges([{
            id: testBadge.id,
            name: testBadge.name,
            description: testBadge.description,
            icon: testBadge.icon,
            category: 'discovery' as const,
            requirement: { type: 'special' as const, value: 'test_complete' },
            rarity: 'common' as const,
            color: testBadge.color,
            gradient: testBadge.gradient,
          }]);
          setCurrentBadgeIndex(0);
          setShowBadgeModal(true);
          setShowConfetti(true);
          return; // Test rozeti gösterildi, diğer kontrolleri atla
        }
      }

      // 2. Genel rozetleri kontrol et (test sayısı, kategori tamamlama vb.)
      const response = await fetch(`/api/user/test-count?userId=${user.id}`);
      const data = await response.json();
      const testCount = data.count || 0;

      const categoriesResponse = await fetch(`/api/user/completed-categories?userId=${user.id}`);
      const categoriesData = await categoriesResponse.json();
      const completedCategories = categoriesData.categories || [];

      const badges = await checkAndAwardBadges({
        userId: user.id,
        testCount: testCount + 1,
        completedCategories,
        currentStreak: 0,
        allTestsCompleted: false,
        categoryId,
      });

      if (badges.length > 0) {
        setNewBadges(badges);
        setCurrentBadgeIndex(0);
        setShowBadgeModal(true);
        setShowConfetti(true);
        
        await fetch('/api/user/badges', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ badgeId: badges[0].id }),
        });
      }
    } catch (error) {
      console.error('Rozet kontrolü hatası:', error);
    }
  };

  // Bir sonraki rozeti göster
  const handleNextBadge = async () => {
    if (currentBadgeIndex < newBadges.length - 1) {
      setCurrentBadgeIndex(prev => prev + 1);
      
      // Yeni rozeti kaydet
      const nextBadge = newBadges[currentBadgeIndex + 1];
      await fetch('/api/user/badges', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ badgeId: nextBadge.id }),
      });
    } else {
      setShowBadgeModal(false);
      setShowConfetti(false);
    }
  };

  const saveResultToDatabase = async () => {
    if (!user || !scale || !result) return;

    try {
      const response = await fetch('/api/test/save-result', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          categoryId,
          scaleId,
          totalScore,
          resultCategory,
          resultTitle: result.title,
          resultContent: result.content,
        }),
      });

      if (response.ok) {
        setResultSaved(true);
      }
    } catch (error) {
      console.error('Error saving result:', error);
    }
  };

  const handleShare = async () => {
    if (!result || !scale || !shareCardRef.current) return;

    try {
      // Instagram Story formatında (1080x1920) görsel oluştur
      const canvas = await html2canvas(shareCardRef.current, {
        backgroundColor: '#6366F1',
        scale: 3,
        width: 1080,
        height: 1920,
        useCORS: true,
      });

      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((blob) => resolve(blob!), 'image/png');
      });

      const file = new File([blob], 'pusula-sonuc.png', { type: 'image/png' });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: 'Pusula Sonucum',
            text: `Pusula Sonucum: ${result.title}`,
            files: [file],
          });
        } catch (err: any) {
          if (err.name !== 'AbortError') {
            // Fallback: Görseli indir
            await handleDownloadImage(canvas);
          }
        }
      } else {
        // Fallback: Görseli indir
        await handleDownloadImage(canvas);
      }
    } catch (error) {
      console.error('Paylaşım hatası:', error);
      // Basit metin paylaşımı
      const shareUrl = window.location.href;
      await navigator.clipboard.writeText(shareUrl);
      alert('Sonuç linki kopyalandı!');
    }
  };

  const handleDownload = async () => {
    if (!resultCardRef.current || isDownloading) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(resultCardRef.current, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
      });

      const link = document.createElement('a');
      link.download = `pusula-sonuc-${scale?.title.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      setIsDownloading(false);
    } catch (error) {
      console.error('İndirme hatası:', error);
      setIsDownloading(false);
    }
  };

  const handleDownloadImage = async (canvas: HTMLCanvasElement) => {
    const link = document.createElement('a');
    link.download = `pusula-sonuc-story-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const shareCardRef = useRef<HTMLDivElement>(null);

  // Puan yüzdesini hesapla (maksimum puan: 10 soru x 3 puan = 30)
  const maxScore = scale ? scale.questions.length * 3 : 30;
  const scorePercentage = (totalScore / maxScore) * 100;

  if (loading || !scale || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 relative overflow-hidden py-8 md:py-12 px-4">
      {/* Konfeti ve Rozet Modal */}
      <ConfettiEffect active={showConfetti} recycle={false} duration={5000} />
      {showBadgeModal && newBadges[currentBadgeIndex] && (
        <BadgeModal
          badge={newBadges[currentBadgeIndex]}
          onClose={handleNextBadge}
        />
      )}

      {/* Arka Plan Dekoratif Elementler */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 container mx-auto max-w-4xl">
        {/* Header - Glassmorphism */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-0 z-50 mb-6 p-4 md:p-6 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl"
        >
          <div className="flex justify-between items-center">
            <button
              onClick={() => router.push(`/pusula/${categoryId}`)}
              className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
            >
              <span>←</span>
              <span>Kategoriler</span>
            </button>
            <div className="text-white/70 text-xs md:text-sm">
              {scale.title}
            </div>
          </div>
        </motion.header>

        {/* Instagram Story Paylaşım Kartı - Gizli */}
        <div className="fixed -left-[9999px] top-0 pointer-events-none">
          <div
            ref={shareCardRef}
            className="w-[1080px] h-[1920px] bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex flex-col items-center justify-center p-16 text-white relative overflow-hidden"
          >
            {/* Dekoratif Elementler */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-40 left-40 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
              <div className="absolute bottom-40 right-40 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center">
              {/* Logo/İkon */}
              <div className="text-9xl mb-12">🧭</div>

              {/* Badge */}
              <div className="inline-block bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 text-2xl font-bold px-8 py-3 rounded-full mb-12">
                PUSULA SONUCU
              </div>

              {/* Başlık */}
              <h1 className="text-7xl font-extrabold mb-16 leading-tight">
                {result?.title}
              </h1>

              {/* Test Adı */}
              <p className="text-3xl text-purple-200 mb-12">
                {scale?.title}
              </p>

              {/* Puan */}
              <div className="mb-16">
                <div className="text-9xl font-bold mb-4">
                  {totalScore}
                </div>
                <div className="text-4xl text-purple-200">
                  / {maxScore}
                </div>
              </div>

              {/* Alt Logo */}
              <div className="mt-16 text-2xl text-purple-200">
                pusula.app
              </div>
            </div>
          </div>
        </div>

        {/* Sonuç Kartı - İndirilebilir */}
        <motion.div
          ref={resultCardRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl mb-6 relative overflow-hidden"
        >
          {/* Dekoratif Gradient Arka Plan */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-indigo-500/20 to-blue-500/20 rounded-3xl" />

          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-block bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 text-xs font-bold px-4 py-2 rounded-full mb-6">
              PUSULA SONUCU
            </div>

            {/* Başlık */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
            >
              {result.title}
            </motion.h1>

            {/* Puan Göstergesi - Dairesel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="flex flex-col items-center mb-8"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4">
                <svg className="transform -rotate-90 w-full h-full">
                  {/* Arka Daire */}
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                  />
                  {/* İlerleme Dairesi */}
                  <motion.circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - scorePercentage / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FCD34D" />
                      <stop offset="100%" stopColor="#F59E0B" />
                    </linearGradient>
                  </defs>
                </svg>
                {/* Ortadaki Puan */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white">
                      {totalScore}
                    </div>
                    <div className="text-xs md:text-sm text-white/70">
                      / {maxScore}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm md:text-base text-purple-100/80">
                Puan: {totalScore} / {maxScore}
              </p>
            </motion.div>

            {/* Genel Değerlendirme */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
                Genel Değerlendirme
              </h2>
              <div className="backdrop-blur-lg bg-white/5 rounded-2xl p-5 md:p-6 border border-white/10">
                <p className="text-base md:text-lg text-purple-100 leading-relaxed whitespace-pre-line">
                  {result.content}
                </p>
              </div>
            </motion.div>

            {/* Paylaş ve İndir Butonları */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl text-sm md:text-base flex items-center gap-2 justify-center"
              >
                <span>📱</span>
                <span>Instagram Story Olarak Paylaş</span>
              </motion.button>
              <motion.button
                onClick={handleDownload}
                disabled={isDownloading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 md:px-8 py-3 md:py-4 font-bold rounded-full shadow-xl hover:shadow-2xl text-sm md:text-base ${
                  isDownloading
                    ? 'bg-white/10 text-white/50 cursor-not-allowed'
                    : 'backdrop-blur-xl bg-white/10 border border-white/20 text-white hover:bg-white/15'
                }`}
              >
                {isDownloading ? 'İndiriliyor...' : '📥 Görseli İndir'}
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Alt Bilgi */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-purple-200/70 text-xs md:text-sm"
        >
          <p>© {new Date().getFullYear()} Pusula by İstatistik Atölyesi. Tüm Hakları Saklıdır.</p>
        </motion.footer>
      </div>
    </div>
  );
}


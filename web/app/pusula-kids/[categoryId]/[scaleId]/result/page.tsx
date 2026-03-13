'use client';

import { motion } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { getScale, categories } from '@/data/pusula-kids';
import type { Scale, ScaleResult } from '@/types/quiz';
import type { Badge } from '@/types/badges';
import html2canvas from 'html2canvas';
import { BadgeModal } from '@/components/BadgeModal';
import { ConfettiEffect } from '@/components/Confetti';
import JourneyProgressCard from '@/components/journey/JourneyProgressCard';
import CategoryCelebrationOverlay from '@/components/journey/CategoryCelebrationOverlay';
import JourneyCompletionScreen from '@/components/journey/JourneyCompletionScreen';
import { useUser } from '@clerk/nextjs';
import { checkPremiumStatus } from '@/lib/premium';
import {
  ArrowLeft,
  Download,
  Share2,
  Trophy,
  Sparkles,
  Lightbulb,
  TrendingUp,
  Rocket,
  Star,
  Zap,
  ArrowRight,
  Lock,
} from 'lucide-react';

export default function PusulaKidsResultPage() {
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
  const [showConfetti, setShowConfetti] = useState(false);
  const [pendingBadges, setPendingBadges] = useState<Badge[]>([]);
  const [currentBadgeIndex, setCurrentBadgeIndex] = useState(0);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const [nextScale, setNextScale] = useState<{ id: string; title: string } | null>(null);
  const [showCategoryCelebration, setShowCategoryCelebration] = useState(false);
  const [showJourneyCompletion, setShowJourneyCompletion] = useState(false);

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
        router.push(`/pusula-kids/${categoryId}`);
      }
      setLoading(false);

      // Sonraki testi bul
      const cat = categories.find((c) => c.id === categoryId);
      if (cat && cat.scales) {
        const currentIdx = cat.scales.findIndex((s) => s.id === scaleId);
        if (currentIdx >= 0 && currentIdx < cat.scales.length - 1) {
          setNextScale({ id: cat.scales[currentIdx + 1].id, title: cat.scales[currentIdx + 1].title });
        }
      }
    }
  }, [categoryId, scaleId, resultCategory, router]);

  // Bekleyen rozetleri ve konfeti
  useEffect(() => {
    setShowConfetti(true);
    const stored = localStorage.getItem('pendingBadges');
    if (stored) {
      try {
        const badges: Badge[] = JSON.parse(stored);
        if (badges.length > 0) {
          setPendingBadges(badges);
          setTimeout(() => setShowBadgeModal(true), 1200);
        }
        localStorage.removeItem('pendingBadges');
      } catch (error) {
        console.error('Error parsing pending badges:', error);
        localStorage.removeItem('pendingBadges');
      }
    }

    // Kategori tamamlama kutlaması
    const completedCat = localStorage.getItem('categoryCompleted');
    if (completedCat === categoryId) {
      localStorage.removeItem('categoryCompleted');
      setTimeout(() => setShowCategoryCelebration(true), stored ? 3000 : 1500);
    }

    // Tüm yolculuk tamamlama kutlaması
    const journeyDone = localStorage.getItem('journeyCompleted');
    if (journeyDone === 'kids') {
      localStorage.removeItem('journeyCompleted');
      setTimeout(() => setShowJourneyCompletion(true), completedCat ? 8000 : stored ? 4000 : 2000);
    }
  }, [categoryId]);

  // Premium durumu
  useEffect(() => {
    if (!isLoaded) return;
    if (!user) { setIsPremium(false); return; }
    checkPremiumStatus(user.id).then(setIsPremium);
  }, [isLoaded, user]);

  const handleCloseBadge = () => {
    const nextIndex = currentBadgeIndex + 1;
    if (nextIndex < pendingBadges.length) setCurrentBadgeIndex(nextIndex);
    else setShowBadgeModal(false);
  };

  const handleShare = async () => {
    if (!result || !scale || !shareCardRef.current) return;

    try {
      const canvas = await html2canvas(shareCardRef.current, {
        backgroundColor: '#F59E0B',
        scale: 3,
        width: 1080,
        height: 1920,
        useCORS: true,
      });

      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((blob) => resolve(blob!), 'image/png');
      });

      const file = new File([blob], 'pusula-kids-sonuc.png', { type: 'image/png' });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: 'Pusula Kids Sonucum',
            text: `Pusula Kids Sonucum: ${result.title}`,
            files: [file],
          });
        } catch (err: unknown) {
          if ((err as Error).name !== 'AbortError') {
            await handleDownloadImage(canvas);
          }
        }
      } else {
        await handleDownloadImage(canvas);
      }
    } catch (error) {
      console.error('Share error, falling back to clipboard:', error);
      const shareUrl = window.location.href;
      await navigator.clipboard.writeText(shareUrl);
    }
  };

  const handleDownloadImage = async (canvas: HTMLCanvasElement) => {
    const link = document.createElement('a');
    link.download = `pusula-kids-sonuc-story-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleDownload = async () => {
    if (!resultCardRef.current || isDownloading) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(resultCardRef.current, {
        backgroundColor: '#FFFBEB',
        scale: 2,
        useCORS: true,
      });

      const link = document.createElement('a');
      link.download = `pusula-kids-sonuc-${scale?.title.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      setIsDownloading(false);
    } catch (error) {
      console.error('İndirme hatası:', error);
      setIsDownloading(false);
    }
  };

  const maxScore = scale ? scale.questions.length * 3 : 30;
  const scorePercentage = (totalScore / maxScore) * 100;

  if (loading || !scale || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)` }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-gray-200 border-t-amber-500 rounded-full"
        />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden py-8 md:py-12 px-4"
      style={{
        background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)`,
      }}
    >
      {/* Konfeti */}
      <ConfettiEffect active={showConfetti} recycle={false} duration={3000} />

      {/* Rozet Modalı */}
      {showBadgeModal && pendingBadges[currentBadgeIndex] && (
        <BadgeModal badge={pendingBadges[currentBadgeIndex]} onClose={handleCloseBadge} />
      )}

      {/* Kategori Tamamlama Kutlaması */}
      {showCategoryCelebration && (
        <CategoryCelebrationOverlay
          categoryName={categories.find(c => c.id === categoryId)?.title || categoryId}
          categoryIcon={
            { 'mizac-duygu-dunyasi': '🎭', 'sosyal-oyun-becerileri': '🎮', 'ogrenme-zeka-gelisim': '📚', 'baglanma-ebeveynlik': '🤗', 'davranis-duzenleme': '🎯' }[categoryId] || '🧭'
          }
          variant="kids"
          onClose={() => setShowCategoryCelebration(false)}
        />
      )}

      {/* Tüm Yolculuk Tamamlama Ekranı */}
      {showJourneyCompletion && (
        <JourneyCompletionScreen
          variant="kids"
          onClose={() => setShowJourneyCompletion(false)}
        />
      )}

      {/* Instagram Story Paylaşım Kartı - Gizli */}
      <div className="fixed -left-[9999px] top-0 pointer-events-none">
        <div
          ref={shareCardRef}
          className="w-[1080px] h-[1920px] bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 flex flex-col items-center justify-center p-16 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />
          <div className="relative z-10 text-center">
            <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-12 shadow-xl">
              <Star className="w-16 h-16 text-white" />
            </div>
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white text-2xl font-bold px-8 py-3 rounded-full mb-12 border border-white/30">
              PUSULA KIDS SONUCU
            </div>
            <h1 className="text-7xl font-extrabold mb-16 leading-tight drop-shadow-lg">
              {result?.title}
            </h1>
            <p className="text-3xl text-white/80 mb-12">{scale?.title}</p>
            <div className="mb-16">
              <div className="text-9xl font-bold mb-4">{totalScore}</div>
              <div className="text-4xl text-white/70">/ {maxScore}</div>
            </div>
            <div className="mt-16 text-2xl text-white/60">pusula.app</div>
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto max-w-4xl">
        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-0 z-50 mb-6 p-4 md:p-5 backdrop-blur-xl bg-white/70 rounded-2xl border border-gray-200/50"
        >
          <div className="flex justify-between items-center">
            <motion.button
              onClick={() => router.push(`/pusula-kids/${categoryId}`)}
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.98 }}
              className="text-gray-600 hover:text-amber-600 transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kategoriler</span>
            </motion.button>
            <div className="text-gray-400 text-xs md:text-sm font-medium">
              {scale.title}
            </div>
          </div>
        </motion.header>

        {/* Sonuç Kartı */}
        <motion.div
          ref={resultCardRef}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl shadow-amber-500/10 mb-8 relative overflow-hidden border border-gray-100"
        >
          <div className="relative z-10">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-full mb-8 shadow-lg shadow-amber-500/30"
            >
              <Trophy className="w-4 h-4" />
              <span>KİŞİLİK KARTI</span>
            </motion.div>

            {/* Başlık */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-10"
            >
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent mb-3 leading-tight tracking-tight">
                {result.title}
              </h1>
              {scale && (
                <p className="text-base md:text-lg text-gray-500 font-medium">
                  {scale.title}
                </p>
              )}
            </motion.div>

            {/* Puan Göstergesi */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="flex flex-col items-center mb-12"
            >
              <div className="relative w-36 h-36 md:w-44 md:h-44 mb-4">
                <svg className="transform -rotate-90 w-full h-full">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke="url(#kidsScoreGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - scorePercentage / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="kidsScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.8, type: "spring" }}
                      className="text-4xl md:text-5xl font-bold text-gray-800"
                    >
                      {totalScore}
                    </motion.div>
                    <div className="text-sm md:text-base text-gray-400 font-medium">
                      / {maxScore}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-sm text-gray-500 font-medium">
                %{Math.round(scorePercentage)} Başarı
              </div>
            </motion.div>

            {/* Genel Değerlendirme - Sarı Kutu */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-10"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                  Genel Değerlendirme
                </h2>
              </div>
              <div className="bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 rounded-2xl p-5 md:p-7 shadow-xl shadow-amber-500/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/10" />
                <p className="text-base md:text-lg text-white leading-relaxed whitespace-pre-line relative z-10">
                  {result.detailedContent || result.content}
                </p>
              </div>
            </motion.div>

            {/* Süper Güçler - Pembe Kutu */}
            {result.superPowers && result.superPowers.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/30">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                    {resultCategory === 'high' ? 'Süper Güçler' : 'Gizli Süper Güçler'}
                  </h2>
                </div>
                <div className="bg-gradient-to-br from-pink-400 via-rose-400 to-pink-500 rounded-2xl p-5 md:p-7 shadow-xl shadow-pink-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/10" />
                  <ul className="space-y-4 relative z-10">
                    {result.superPowers.map((power, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-6 h-6 bg-white/25 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Sparkles className="w-3.5 h-3.5 text-white" />
                        </div>
                        <p className="text-base md:text-lg text-white leading-relaxed flex-1">
                          {power}
                        </p>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Gelişim Alanları - Mavi Kutu */}
            {result.developmentAreas && result.developmentAreas.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                    Gelişim Alanları
                  </h2>
                </div>
                <div className="bg-gradient-to-br from-cyan-400 via-blue-400 to-cyan-500 rounded-2xl p-5 md:p-7 shadow-xl shadow-cyan-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/10" />
                  <ul className="space-y-4 relative z-10">
                    {result.developmentAreas.map((area, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-6 h-6 bg-white/25 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Lightbulb className="w-3.5 h-3.5 text-white" />
                        </div>
                        <p className="text-base md:text-lg text-white leading-relaxed flex-1">
                          {area}
                        </p>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Sonraki Önerilen Test */}
            {nextScale && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">Sıradaki Test</h2>
                </div>
                {isPremium ? (
                  <motion.button
                    onClick={() => router.push(`/pusula-kids/${categoryId}/${nextScale.id}`)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-5 md:p-6 shadow-xl shadow-amber-500/20 relative overflow-hidden text-left group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />
                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <p className="text-white/70 text-xs font-semibold uppercase tracking-wider mb-1">Devam Et</p>
                        <p className="text-white font-bold text-base md:text-lg leading-tight">{nextScale.title}</p>
                      </div>
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </motion.button>
                ) : (
                  <motion.button
                    onClick={() => router.push('/checkout')}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-dashed border-amber-300 rounded-2xl p-5 md:p-6 relative overflow-hidden text-left"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <div>
                        <p className="text-amber-500 text-xs font-semibold uppercase tracking-wider mb-1">Premium İçerik</p>
                        <p className="text-gray-600 font-bold text-base md:text-lg leading-tight">{nextScale.title}</p>
                        <p className="text-amber-600 text-sm mt-1 font-medium">Erişmek için Premium'a geç →</p>
                      </div>
                      <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                        <Lock className="w-5 h-5 text-amber-500" />
                      </div>
                    </div>
                  </motion.button>
                )}
              </motion.div>
            )}

            {/* Harekete Geçirici Adım - Yeşil Kutu */}
            {result.actionStep && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-800">İlk Adım</h2>
                </div>
                <div className="bg-gradient-to-br from-emerald-400 via-teal-400 to-emerald-500 rounded-2xl p-5 md:p-7 shadow-xl shadow-emerald-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/10" />
                  <p className="text-base md:text-lg text-white leading-relaxed whitespace-pre-line font-medium relative z-10">
                    {result.actionStep}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Butonlar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold px-6 py-3.5 rounded-xl shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all text-sm md:text-base"
              >
                <Share2 className="w-4 h-4" />
                <span>Paylaş</span>
              </motion.button>
              <motion.button
                onClick={handleDownload}
                disabled={isDownloading}
                whileHover={{ scale: isDownloading ? 1 : 1.02 }}
                whileTap={{ scale: isDownloading ? 1 : 0.98 }}
                className={`inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-xl text-sm md:text-base transition-all ${
                  isDownloading
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-amber-600 border-2 border-amber-200 hover:border-amber-300 shadow-lg hover:shadow-xl'
                }`}
              >
                <Download className="w-4 h-4" />
                <span>{isDownloading ? 'İndiriliyor...' : 'İndir'}</span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Yolculuk İlerleme Kartı */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mb-8"
        >
          <JourneyProgressCard
            categoryId={categoryId}
            scaleId={scaleId}
            scaleName={scale.title}
            variant="kids"
          />
        </motion.div>

        {/* Premium Teşvik */}
        {!isPremium && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mb-8"
          >
            <motion.button
              onClick={() => router.push('/checkout')}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-5 text-center relative overflow-hidden shadow-xl shadow-amber-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />
              <div className="relative z-10">
                <p className="text-white font-extrabold text-base md:text-lg mb-1">
                  🧭 30+ Test · Rozetler · Ömür Boyu Erişim
                </p>
                <p className="text-white/70 text-sm">
                  Tek seferlik ₺299 ile tüm Pusula içeriğini aç →
                </p>
              </div>
            </motion.button>
          </motion.div>
        )}

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="text-center text-gray-400 text-xs md:text-sm"
        >
          <p>© {new Date().getFullYear()} Pusula Kids by İstatistik Atölyesi</p>
        </motion.footer>
      </div>
    </div>
  );
}

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { Compass } from 'lucide-react';
import { playLoadingSound, playResultReadySound } from '@/lib/animations';
import { useUser } from '@clerk/nextjs';
import { getScale } from '@/data/pusula';
import { badges } from '@/types/badges';

const loadingMessages = [
  { text: 'Pusulanız kalibre ediliyor...', delay: 0 },
  { text: 'İç dünyanızın haritası çiziliyor...', delay: 800 },
  { text: 'Sonuçlarınız hazırlanıyor...', delay: 1600 },
];

const CATEGORY_SCALE_COUNTS: Record<string, number> = {
  'ask-hayati': 5,
  'kariyer-basari': 5,
  'kisisel-gelisim': 5,
  'zihinsel-saglik': 5,
  'sosyal-hayat': 5,
  'ebeveynlik': 5,
};

export default function LoadingPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { user, isLoaded } = useUser();

  const categoryId = params?.categoryId as string;
  const scaleId = params?.scaleId as string;
  const score = searchParams?.get('score');
  const category = searchParams?.get('category');

  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const soundPlayedRef = useRef(false);
  const saveCalledRef = useRef(false);

  // Sonucu kaydet, rozet ver, streak güncelle
  async function saveResultAndAwardBadges(userId: string) {
    try {
      const scaleData = getScale(categoryId, scaleId);
      if (!scaleData || !score) return;

      const numericScore = parseInt(score, 10);
      // category URL parametresi: 'high' | 'medium' | 'low'
      const resultCategoryKey = (category as 'high' | 'medium' | 'low') || 'low';
      const resultData = scaleData.results[resultCategoryKey];

      // 1. Test sonucunu kaydet
      await fetch('/api/test/save-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          scaleId,
          categoryId,
          score: numericScore,
          resultTitle: resultData?.title ?? '',
          resultContent: resultData?.content ?? '',
          resultCategory: resultCategoryKey,
          isPusulaKids: false,
        }),
      }).catch(() => null); // sessizce devam et

      // 2. Streak güncelle ve güncel streak değerini al
      let currentStreak = 0;
      try {
        const streakRes = await fetch('/api/user/streak', { method: 'POST' });
        if (streakRes.ok) {
          const streakData = await streakRes.json();
          currentStreak = streakData.current_streak || 0;
        }
      } catch {
        // sessizce devam et
      }

      // 3. Mevcut rozetleri, test sayısını ve sonuçları paralel getir
      const [badgesRes, testCountRes, resultsRes] = await Promise.allSettled([
        fetch('/api/user/badges'),
        fetch('/api/user/test-count'),
        fetch('/api/user/results'),
      ]);

      const existingBadgeIds: string[] = [];
      if (badgesRes.status === 'fulfilled' && badgesRes.value.ok) {
        const data = await badgesRes.value.json().catch(() => ({}));
        if (data.badges) {
          existingBadgeIds.push(...data.badges.map((b: { badge_id: string }) => b.badge_id));
        }
      }

      let testCount = 1;
      if (testCountRes.status === 'fulfilled' && testCountRes.value.ok) {
        const data = await testCountRes.value.json().catch(() => ({}));
        if (data.count) testCount = data.count;
      }

      // Tamamlanan kategorileri hesapla (tüm test sayısından)
      const completedCategories: string[] = [];
      if (resultsRes.status === 'fulfilled' && resultsRes.value.ok) {
        const data = await resultsRes.value.json().catch(() => ({}));
        if (data.results) {
          const resultsByCat: Record<string, Set<string>> = {};
          for (const r of data.results) {
            if (!resultsByCat[r.category_id]) resultsByCat[r.category_id] = new Set();
            resultsByCat[r.category_id].add(r.scale_id);
          }
          for (const [catId, scaleSet] of Object.entries(resultsByCat)) {
            const required = CATEGORY_SCALE_COUNTS[catId] ?? 5;
            if (scaleSet.size >= required) completedCategories.push(catId);
          }
        }
      }

      // Tüm kategorilerden en az 1 test yapıldı mı?
      const allCategoriesHaveOne =
        resultsRes.status === 'fulfilled' && resultsRes.value.ok
          ? await resultsRes.value
              .clone()
              .json()
              .then((d: { results?: { category_id: string }[] }) => {
                if (!d.results) return false;
                const catSet = new Set(d.results.map((r: { category_id: string }) => r.category_id));
                return Object.keys(CATEGORY_SCALE_COUNTS).every((c) => catSet.has(c));
              })
              .catch(() => false)
          : false;

      const allTestsCompleted = testCount >= 30;

      // 4. Kazanılabilecek rozetleri filtrele
      const newBadges = badges.filter((badge) => {
        if (existingBadgeIds.includes(badge.id)) return false;

        switch (badge.requirement.type) {
          case 'test_count':
            return typeof badge.requirement.value === 'number' && testCount >= badge.requirement.value;
          case 'category_complete':
            return completedCategories.includes(badge.requirement.value as string);
          case 'streak':
            return typeof badge.requirement.value === 'number' && currentStreak >= badge.requirement.value;
          case 'special':
            if (badge.requirement.value === 'all_tests') return allTestsCompleted;
            if (badge.requirement.value === 'all_categories_one') return allCategoriesHaveOne;
            return false;
          default:
            return false;
        }
      });

      // 5. Yeni rozetleri ver
      const awardedBadges: typeof badges = [];
      for (const badge of newBadges) {
        const res = await fetch('/api/user/badges', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ badgeId: badge.id }),
        }).catch(() => null);
        if (res?.ok) awardedBadges.push(badge);
      }

      // 6. Kazanılan rozetleri result page için localStorage'a yaz
      if (awardedBadges.length > 0) {
        localStorage.setItem('pendingBadges', JSON.stringify(awardedBadges));
      }

      // 7. Kategori tamamlama flag'i (result page'de kutlama göstermek için)
      if (completedCategories.includes(categoryId)) {
        localStorage.setItem('categoryCompleted', categoryId);
      }

      // 8. Tüm yolculuk tamamlama flag'i
      if (allTestsCompleted) {
        localStorage.setItem('journeyCompleted', 'pusula');
      }
    } catch (error) {
      console.error('Error saving test result:', error);
      // Hata olsa bile kullanıcıyı engelleme
    }
  }

  useEffect(() => {
    if (!soundPlayedRef.current) {
      soundPlayedRef.current = true;
      playLoadingSound();
    }

    const messageTimers = loadingMessages.map((msg, index) =>
      setTimeout(() => setCurrentMessageIndex(index), msg.delay)
    );

    const completeTimer = setTimeout(() => {
      setIsComplete(true);
      playResultReadySound();
      setTimeout(() => {
        router.push(`/pusula/${categoryId}/${scaleId}/result?score=${score}&category=${category}`);
      }, 500);
    }, 2800);

    return () => {
      messageTimers.forEach(clearTimeout);
      clearTimeout(completeTimer);
    };
  }, [router, categoryId, scaleId, score, category]);

  // Kullanıcı yüklendi ve giriş yapmışsa kaydet
  useEffect(() => {
    if (isLoaded && user && !saveCalledRef.current) {
      saveCalledRef.current = true;
      saveResultAndAwardBadges(user.id);
    }
  }, [isLoaded, user, categoryId, scaleId, score]);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)`,
      }}
    >
      {/* Yüklenme Kartı - 3D Mor Kutu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gradient-to-br from-purple-500 via-violet-500 to-purple-600 rounded-3xl p-8 md:p-12 shadow-2xl shadow-purple-500/30 max-w-md w-full text-center relative z-10 overflow-hidden"
      >
        {/* Saydam overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/10 rounded-3xl" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        <div className="relative z-10">
          {/* Pusula İkonu - Animasyonlu */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="flex justify-center mb-8"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl">
              <Compass className="w-10 h-10 md:w-12 md:h-12 text-white" />
            </div>
          </motion.div>

          {/* Mesajlar */}
          <AnimatePresence mode="wait">
            {loadingMessages.map(
              (msg, index) =>
                currentMessageIndex === index && (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="text-base md:text-lg text-white font-medium mb-8 drop-shadow-md"
                  >
                    {msg.text}
                  </motion.p>
                )
            )}
          </AnimatePresence>

          {/* Loading Spinner */}
          <div className="flex justify-center mb-6">
            <motion.div className="relative w-14 h-14 md:w-16 md:h-16">
              <motion.div className="absolute inset-0 border-4 border-white/30 rounded-full" />
              <motion.div
                className="absolute inset-0 border-4 border-transparent border-t-white rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </div>

          {/* İlerleme Çubuğu */}
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: isComplete ? '100%' : '75%' }}
              transition={{ duration: 2.8, ease: 'easeInOut' }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

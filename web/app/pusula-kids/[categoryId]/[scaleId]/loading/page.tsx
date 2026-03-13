'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { playLoadingSoundKids, playResultReadySound } from '@/lib/animations';
import { useUser } from '@clerk/nextjs';
import { getScale } from '@/data/pusula-kids';
import { badges } from '@/types/badges';

const loadingMessages = [
  { text: 'Çocuğunuzun pusulası kalibre ediliyor...', delay: 0 },
  { text: 'İç dünyasının haritası çiziliyor...', delay: 800 },
  { text: 'Sonuçlarınız hazırlanıyor...', delay: 1600 },
];

const KIDS_CATEGORY_SCALE_COUNTS: Record<string, number> = {
  'mizac-duygu-dunyasi': 5,
  'sosyal-oyun-becerileri': 5,
  'ogrenme-zeka-gelisim': 5,
  'baglanma-ebeveynlik': 5,
  'davranis-duzenleme': 5,
};

export default function PusulaKidsLoadingPage() {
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

  async function saveResultAndAwardBadges(userId: string) {
    try {
      const scaleData = getScale(categoryId, scaleId);
      if (!scaleData || !score) return;

      const numericScore = parseInt(score, 10);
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
          isPusulaKids: true,
        }),
      }).catch(() => null);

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

      // 3. Paralel veri çek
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

      const completedCategories: string[] = [];
      let allCategoriesHaveOne = false;
      if (resultsRes.status === 'fulfilled' && resultsRes.value.ok) {
        const data = await resultsRes.value.json().catch(() => ({}));
        if (data.results) {
          const resultsByCat: Record<string, Set<string>> = {};
          for (const r of data.results) {
            if (!resultsByCat[r.category_id]) resultsByCat[r.category_id] = new Set();
            resultsByCat[r.category_id].add(r.scale_id);
          }
          // Pusula kategorileri
          const pusulaCategories = ['ask-hayati', 'kariyer-basari', 'kisisel-gelisim', 'zihinsel-saglik', 'sosyal-hayat', 'ebeveynlik'];
          for (const [catId, scaleSet] of Object.entries(resultsByCat)) {
            const required = KIDS_CATEGORY_SCALE_COUNTS[catId] ?? 5;
            if (scaleSet.size >= required) completedCategories.push(catId);
          }
          const catSet = new Set(data.results.map((r: { category_id: string }) => r.category_id));
          allCategoriesHaveOne = pusulaCategories.every((c) => catSet.has(c));
        }
      }

      const allTestsCompleted = testCount >= 55; // 30 pusula + 25 kids

      // Kids-specific rozet
      const kidsParentBadge = badges.find(b => b.id === 'parent-explorer');
      const hasKidsResult = !!categoryId;

      // 4. Kazanılabilecek rozetleri filtrele
      const newBadges = badges.filter((badge) => {
        if (existingBadgeIds.includes(badge.id)) return false;

        switch (badge.requirement.type) {
          case 'test_count':
            return typeof badge.requirement.value === 'number' && testCount >= badge.requirement.value;
          case 'category_complete':
            if (badge.id === 'parent-explorer') return hasKidsResult && kidsParentBadge !== undefined;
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

      // 5. Rozetleri ver
      const awardedBadges: typeof badges = [];
      for (const badge of newBadges) {
        const res = await fetch('/api/user/badges', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ badgeId: badge.id }),
        }).catch(() => null);
        if (res?.ok) awardedBadges.push(badge);
      }

      if (awardedBadges.length > 0) {
        localStorage.setItem('pendingBadges', JSON.stringify(awardedBadges));
      }

      // 7. Kategori tamamlama flag'i (result page'de kutlama göstermek için)
      if (completedCategories.includes(categoryId)) {
        localStorage.setItem('categoryCompleted', categoryId);
      }

      // 8. Kids yolculuk tamamlama flag'i
      // Kids ölçeklerini say
      if (resultsRes.status === 'fulfilled' && resultsRes.value.ok) {
        const allData = await resultsRes.value.clone().json().catch(() => ({}));
        if (allData.results) {
          const kidsScales = new Set<string>();
          for (const r of allData.results) {
            if (r.is_pusula_kids === true) {
              kidsScales.add(`${r.category_id}_${r.scale_id}`);
            }
          }
          if (kidsScales.size >= 25) {
            localStorage.setItem('journeyCompleted', 'kids');
          }
        }
      }
    } catch (error) {
      console.error('Error saving kids test result:', error);
    }
  }

  useEffect(() => {
    if (!soundPlayedRef.current) {
      soundPlayedRef.current = true;
      playLoadingSoundKids();
    }

    const messageTimers = loadingMessages.map((msg, index) =>
      setTimeout(() => setCurrentMessageIndex(index), msg.delay)
    );

    const completeTimer = setTimeout(() => {
      setIsComplete(true);
      playResultReadySound();
      setTimeout(() => {
        router.push(`/pusula-kids/${categoryId}/${scaleId}/result?score=${score}&category=${category}`);
      }, 500);
    }, 2800);

    return () => {
      messageTimers.forEach(clearTimeout);
      clearTimeout(completeTimer);
    };
  }, [router, categoryId, scaleId, score, category]);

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
        background: `radial-gradient(120% 120% at 20% 20%, #ffffff 0%, #f8f8f8 35%, #f0f0f0 70%, #e8e8e8 100%)`,
      }}
    >
      {/* Yüklenme Kartı - 3D Sarı Kutu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 rounded-3xl p-8 md:p-12 shadow-2xl shadow-amber-500/30 max-w-md w-full text-center relative z-10 overflow-hidden"
      >
        {/* Saydam overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 rounded-3xl" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        <div className="relative z-10">
          {/* Logo Animasyonlu */}
          <motion.div className="mb-8 flex justify-center">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: { duration: 3, repeat: Infinity, ease: 'linear' },
                scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="bg-white/25 backdrop-blur-sm p-4 rounded-2xl shadow-lg"
            >
              <Image
                src="/pusula-logo.png"
                alt="Pusula Logo"
                width={100}
                height={100}
                className="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-lg"
                priority
              />
            </motion.div>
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
          <div className="bg-white/25 rounded-full h-2 overflow-hidden">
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

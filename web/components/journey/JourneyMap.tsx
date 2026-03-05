'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as kidsCategories } from '@/data/pusula-kids';
import { checkPremiumStatus } from '@/lib/premium';
import { calculateXP } from '@/lib/xp';
import XPLevelBadge from './XPLevelBadge';
import JourneyStation from './JourneyStation';
import { Trophy } from 'lucide-react';

interface JourneyMapProps {
  variant?: 'pusula' | 'kids';
}

// Kategori ikonları — Lucide icon names
const PUSULA_CATEGORY_ICONS: Record<string, string> = {
  'ask-hayati': 'Heart',
  'kariyer-basari': 'Briefcase',
  'kisisel-gelisim': 'Sparkles',
  'zihinsel-saglik': 'Brain',
  'sosyal-hayat': 'Users',
  'ebeveynlik': 'Baby',
};

const KIDS_CATEGORY_ICONS: Record<string, string> = {
  'mizac-duygu-dunyasi': 'Moon',
  'sosyal-oyun-becerileri': 'Gamepad2',
  'ogrenme-zeka-gelisim': 'BookOpen',
  'baglanma-ebeveynlik': 'HeartHandshake',
  'davranis-duzenleme': 'Target',
};

interface TestResultData {
  category_id: string;
  scale_id: string;
  is_pusula_kids?: boolean;
}

export default function JourneyMap({ variant = 'pusula' }: JourneyMapProps) {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [results, setResults] = useState<TestResultData[]>([]);
  const [isPremium, setIsPremium] = useState(false);
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);

  const isKids = variant === 'kids';
  const allCategories = isKids ? kidsCategories : pusulaCategories;
  const categoryIcons = isKids ? KIDS_CATEGORY_ICONS : PUSULA_CATEGORY_ICONS;
  const totalTests = isKids ? 25 : 30;

  useEffect(() => {
    if (!isLoaded || !user) return;

    async function fetchData() {
      try {
        const [resultsRes, streakRes] = await Promise.allSettled([
          fetch('/api/user/results').then((r) => r.json()),
          fetch('/api/user/streak').then((r) => r.json()),
        ]);

        if (resultsRes.status === 'fulfilled' && resultsRes.value.results) {
          setResults(resultsRes.value.results);
        }
        if (streakRes.status === 'fulfilled') {
          setStreak(streakRes.value.longest_streak ?? 0);
        }

        const premium = await checkPremiumStatus(user!.id);
        setIsPremium(premium);
      } catch {
        // sessizce devam
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [isLoaded, user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full"
        />
      </div>
    );
  }

  // Filtrelenmiş sonuçlar (Pusula veya Kids)
  const filteredResults = results.filter((r) =>
    isKids ? r.is_pusula_kids === true : r.is_pusula_kids !== true
  );

  // Tamamlanan ölçekler seti
  const completedScales = new Set(
    filteredResults.map((r) => `${r.category_id}_${r.scale_id}`)
  );

  // Tamamlanan kategoriler
  const completedCategories: string[] = [];
  const categoryScaleCounts: Record<string, Set<string>> = {};
  for (const r of filteredResults) {
    if (!categoryScaleCounts[r.category_id]) categoryScaleCounts[r.category_id] = new Set();
    categoryScaleCounts[r.category_id].add(r.scale_id);
  }
  for (const cat of allCategories) {
    const done = categoryScaleCounts[cat.id]?.size ?? 0;
    if (done >= (cat.scales?.length ?? 5)) completedCategories.push(cat.id);
  }

  // XP hesaplama
  const totalCompleted = completedScales.size;
  const totalXP = calculateXP(totalCompleted, completedCategories.length, streak);
  const overallPercentage = Math.round((totalCompleted / totalTests) * 100);
  const allComplete = totalCompleted >= totalTests;

  // SVG yol hesabı
  const circleRadius = 52;
  const circumference = 2 * Math.PI * circleRadius;

  return (
    <div className="space-y-6">
      {/* Üst Bölüm: Genel İlerleme + XP */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 md:p-7"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Büyük Dairesel İlerleme */}
          <div className="relative w-28 h-28 md:w-32 md:h-32 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r={circleRadius}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
              />
              <motion.circle
                cx="60"
                cy="60"
                r={circleRadius}
                fill="none"
                stroke={isKids ? '#F59E0B' : '#A78BFA'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: circumference * (1 - overallPercentage / 100) }}
                transition={{ duration: 2, ease: 'easeOut' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="text-white font-extrabold text-2xl md:text-3xl"
              >
                %{overallPercentage}
              </motion.span>
              <span className="text-white/50 text-xs">Keşfedildi</span>
            </div>
          </div>

          {/* Bilgi + XP Badge */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-white font-extrabold text-xl md:text-2xl mb-1">
              {isKids ? 'Pusula Kids Yolculuğu' : 'Keşif Yolculuğun'}
            </h2>
            <p className="text-white/60 text-sm mb-4">
              {totalCompleted}/{totalTests} test tamamlandı
              {completedCategories.length > 0 && ` · ${completedCategories.length} kategori bitti`}
            </p>
            <XPLevelBadge totalXP={totalXP} variant={variant} />
          </div>
        </div>
      </motion.div>

      {/* Yolculuk Haritası (İstasyonlar) */}
      <div className="relative">
        {/* Dikey bağlantı çizgisi */}
        <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-white/20 via-white/10 to-white/5 z-0" />

        {/* Animasyonlu dolma overlay */}
        <motion.div
          className="absolute left-1/2 transform -translate-x-1/2 top-0 w-0.5 z-[1]"
          style={{
            background: isKids
              ? 'linear-gradient(to bottom, #F59E0B, #F97316)'
              : 'linear-gradient(to bottom, #A78BFA, #7C3AED)',
          }}
          initial={{ height: 0 }}
          animate={{ height: `${overallPercentage}%` }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.5 }}
        />

        {/* Duraklar */}
        <div className="relative z-10 space-y-6 py-4">
          {allCategories.map((cat, index) => {
            const scaleStatuses = (cat.scales || []).map((scale) => ({
              scaleId: scale.id,
              scaleName: scale.title,
              completed: completedScales.has(`${cat.id}_${scale.id}`),
            }));

            return (
              <JourneyStation
                key={cat.id}
                categoryId={cat.id}
                categoryName={cat.title}
                categoryIcon={categoryIcons[cat.id] || 'FileText'}
                scales={scaleStatuses}
                index={index}
                variant={variant}
                isPremium={isPremium}
              />
            );
          })}
        </div>

        {/* Yolculuk Sonu Hedef */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: 'spring' }}
          className="relative z-10 flex justify-center mt-4"
        >
          <div
            className={`backdrop-blur-xl border rounded-2xl p-5 text-center ${
              allComplete
                ? 'bg-gradient-to-br from-yellow-400/20 to-amber-500/20 border-yellow-400/40 shadow-xl shadow-yellow-400/20'
                : 'bg-white/5 border-white/10'
            }`}
          >
            <motion.div
              animate={allComplete ? { scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center mb-2"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{
                background: allComplete
                  ? 'linear-gradient(135deg, #FCD34D, #F59E0B)'
                  : 'rgba(255,255,255,0.1)',
              }}>
                {allComplete ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="M2 12h4"/><path d="m4.93 19.07 2.83-2.83"/><path d="M12 22v-4"/><path d="m19.07 19.07-2.83-2.83"/><path d="M22 12h-4"/><path d="m19.07 4.93-2.83 2.83"/></svg>
                )}
              </div>
            </motion.div>
            <p className={`font-bold text-sm ${allComplete ? 'text-yellow-300' : 'text-white/40'}`}>
              {allComplete ? 'Yolculuk Tamamlandı!' : 'Yolculuğu Tamamla'}
            </p>
            {!allComplete && (
              <p className="text-white/30 text-xs mt-1">
                {totalTests - totalCompleted} test kaldı
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

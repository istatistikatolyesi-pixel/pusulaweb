'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { CheckCircle2, Map, ChevronRight, Trophy, Flame, Star, Sprout } from 'lucide-react';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as kidsCategories } from '@/data/pusula-kids';

interface JourneyProgressCardProps {
  categoryId: string;
  scaleId: string;
  scaleName: string;
  variant?: 'pusula' | 'kids';
}

interface CategoryProgress {
  categoryId: string;
  categoryName: string;
  completed: number;
  total: number;
}

// Pusula kategori isimleri
const PUSULA_CATEGORY_NAMES: Record<string, string> = {
  'ask-hayati': 'Aşk Hayatı',
  'kariyer-basari': 'Kariyer & Başarı',
  'kisisel-gelisim': 'Kişisel Gelişim',
  'zihinsel-saglik': 'Zihinsel Sağlık',
  'sosyal-hayat': 'Sosyal Hayat',
  'ebeveynlik': 'Ebeveynlik',
};

// Kids kategori isimleri
const KIDS_CATEGORY_NAMES: Record<string, string> = {
  'mizac-duygu-dunyasi': 'Mizaç & Duygu Dünyası',
  'sosyal-oyun-becerileri': 'Sosyal & Oyun Becerileri',
  'ogrenme-zeka-gelisim': 'Öğrenme & Zeka Gelişimi',
  'baglanma-ebeveynlik': 'Bağlanma & Ebeveynlik',
  'davranis-duzenleme': 'Davranış Düzenleme',
};

// Kilometre taşları
function getMilestone(percentage: number): { icon: React.ReactNode; text: string } | null {
  if (percentage >= 100) return { icon: <Trophy size={20} className="text-yellow-400" />, text: 'Yolculuk Tamamlandı!' };
  if (percentage >= 75) return { icon: <Flame size={20} className="text-orange-400" />, text: 'Neredeyse Tamam!' };
  if (percentage >= 50) return { icon: <Star size={20} className="text-amber-400" />, text: 'Yarı Yoldasın!' };
  if (percentage >= 25) return { icon: <Sprout size={20} className="text-green-400" />, text: 'Yolculuk Başlıyor!' };
  return null;
}

export default function JourneyProgressCard({
  categoryId,
  scaleName,
  variant = 'pusula',
}: JourneyProgressCardProps) {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const [categoryProgress, setCategoryProgress] = useState<CategoryProgress | null>(null);
  const [overallProgress, setOverallProgress] = useState({ completed: 0, total: 30 });
  const [loaded, setLoaded] = useState(false);

  const isKids = variant === 'kids';
  const categoryNames = isKids ? KIDS_CATEGORY_NAMES : PUSULA_CATEGORY_NAMES;
  const allCategories = isKids ? kidsCategories : pusulaCategories;
  const totalTests = isKids ? 25 : 30;
  const basePath = isKids ? '/pusula-kids' : '/pusula';

  // Tema renkleri
  const gradientFrom = isKids ? 'from-amber-500' : 'from-purple-500';
  const gradientTo = isKids ? 'to-orange-600' : 'to-violet-600';
  const barFrom = isKids ? 'from-amber-400' : 'from-violet-400';
  const barTo = isKids ? 'to-orange-400' : 'to-purple-400';
  const accentText = isKids ? 'text-amber-600' : 'text-purple-600';
  const accentBg = isKids ? 'bg-amber-500' : 'bg-purple-500';
  const lightBg = isKids ? 'bg-amber-50' : 'bg-purple-50';
  const borderColor = isKids ? 'border-amber-200' : 'border-purple-200';
  const ringColor = isKids ? 'text-amber-500' : 'text-purple-500';

  useEffect(() => {
    if (!isLoaded || !user) return;

    async function fetchProgress() {
      try {
        const res = await fetch('/api/user/results');
        if (!res.ok) return;

        const data = await res.json();
        const results = data.results || [];

        // Kategori ilerlemesini hesapla
        const categoryScales = new Set<string>();
        let totalCompleted = 0;

        // Tüm sonuçlarda sadece bu variant'a ait olanları filtrele
        const filteredResults = results.filter((r: { is_pusula_kids?: boolean }) =>
          isKids ? r.is_pusula_kids === true : r.is_pusula_kids !== true
        );

        // Bu kategorideki tamamlanan ölçekleri say
        for (const r of filteredResults) {
          if (r.category_id === categoryId) {
            categoryScales.add(r.scale_id);
          }
        }

        // Genel tamamlanma
        const allScales = new Set<string>();
        for (const r of filteredResults) {
          allScales.add(`${r.category_id}_${r.scale_id}`);
        }
        totalCompleted = allScales.size;

        // Kategori bilgisi
        const cat = allCategories.find(c => c.id === categoryId);
        const categoryTotal = cat?.scales?.length || 5;

        setCategoryProgress({
          categoryId,
          categoryName: categoryNames[categoryId] || categoryId,
          completed: categoryScales.size,
          total: categoryTotal,
        });

        setOverallProgress({
          completed: totalCompleted,
          total: totalTests,
        });

        setLoaded(true);
      } catch {
        setLoaded(true);
      }
    }

    fetchProgress();
  }, [isLoaded, user, categoryId, isKids, totalTests, allCategories, categoryNames]);

  if (!loaded) return null;

  const overallPercentage = Math.round((overallProgress.completed / overallProgress.total) * 100);
  const categoryPercentage = categoryProgress
    ? Math.round((categoryProgress.completed / categoryProgress.total) * 100)
    : 0;
  const milestone = getMilestone(overallPercentage);

  // SVG dairesel ilerleme hesabı
  const circleRadius = 38;
  const circumference = 2 * Math.PI * circleRadius;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.7, type: 'spring', stiffness: 100 }}
      className={`bg-gradient-to-br ${gradientFrom} ${gradientTo} rounded-3xl p-5 md:p-7 shadow-2xl relative overflow-hidden`}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />

      <div className="relative z-10">
        {/* 1. Ölçek Tamamlandı */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.4 }}
          className="flex items-center gap-3 mb-5"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.5, type: 'spring', stiffness: 300 }}
          >
            <CheckCircle2 className="w-6 h-6 text-white" />
          </motion.div>
          <div>
            <p className="text-white font-bold text-sm md:text-base">
              {scaleName} Tamamlandı!
            </p>
            <p className="text-white/60 text-xs">Harika gidiyorsun!</p>
          </div>
        </motion.div>

        {/* 2. Kategori İlerleme Çubuğu */}
        {categoryProgress && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
            className="mb-5"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-white/90 text-xs md:text-sm font-semibold">
                {categoryProgress.categoryName}
              </span>
              <span className="text-white/70 text-xs font-bold">
                {categoryProgress.completed}/{categoryProgress.total}
              </span>
            </div>
            <div className="h-2.5 bg-white/15 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${barFrom} ${barTo} rounded-full relative`}
                initial={{ width: 0 }}
                animate={{ width: `${categoryPercentage}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 1.7 }}
              >
                {/* Shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
                />
              </motion.div>
            </div>
            {categoryProgress.completed >= categoryProgress.total && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.0 }}
                className="text-white/80 text-xs mt-1.5 font-medium"
              >
                Kategori tamamlandı!
              </motion.p>
            )}
          </motion.div>
        )}

        {/* 3. Genel Yolculuk İlerlemesi */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9 }}
          className="flex items-center gap-4 mb-5 bg-white/10 backdrop-blur-sm rounded-2xl p-4"
        >
          {/* Mini Dairesel Grafik */}
          <div className="relative w-16 h-16 flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 84 84">
              <circle
                cx="42"
                cy="42"
                r={circleRadius}
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="6"
              />
              <motion.circle
                cx="42"
                cy="42"
                r={circleRadius}
                fill="none"
                stroke="white"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: circumference * (1 - overallPercentage / 100) }}
                transition={{ duration: 1.5, ease: 'easeOut', delay: 2.0 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2.2, type: 'spring' }}
                className="text-white font-extrabold text-sm"
              >
                %{overallPercentage}
              </motion.span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm md:text-base">
              Keşif Yolculuğun
            </p>
            <p className="text-white/70 text-xs md:text-sm">
              {overallProgress.completed}/{overallProgress.total} Test Tamamlandı
            </p>
          </div>
        </motion.div>

        {/* 4. Kilometre Taşı Banner */}
        {milestone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.2, type: 'spring', stiffness: 200 }}
            className="mb-5 bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl p-3 text-center"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex mr-2"
            >
              {milestone.icon}
            </motion.span>
            <span className="text-white font-bold text-sm md:text-base">
              {milestone.text}
            </span>
          </motion.div>
        )}

        {/* 5. Yolculuk Haritası Butonu */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
          onClick={() => router.push('/dashboard/journey')}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-white/20 backdrop-blur-sm border border-white/25 rounded-xl p-3.5 flex items-center justify-between group hover:bg-white/30 transition-all"
        >
          <div className="flex items-center gap-3">
            <Map className="w-5 h-5 text-white" />
            <span className="text-white font-bold text-sm">Yolculuk Haritamı Gör</span>
          </div>
          <ChevronRight className="w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" />
        </motion.button>
      </div>
    </motion.div>
  );
}

'use client';

import { useUser, UserButton } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as pusulaKidsCategories } from '@/data/pusula-kids';
import type { TestResult } from '@/types/database';
import type { Badge } from '@/types/badges';
import { badges as allBadges } from '@/types/badges';
import { Trophy, Flame, BarChart3, ArrowRight, Star, Map, ClipboardCheck, TrendingUp, Mountain, CheckSquare, ScrollText, Heart, Briefcase, Sparkles, Brain, Users, Baby } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { categoryIconMap } from '@/lib/icons';
import XPLevelBadge from '@/components/journey/XPLevelBadge';
import { calculateXP } from '@/lib/xp';
import { getCategoryTheme } from '@/lib/categoryTheme';

interface UserProfile {
  id: string;
  full_name?: string;
  is_premium?: boolean;
}

const CATEGORY_SCALE_COUNTS: Record<string, number> = {
  'ask-hayati': 5,
  'kariyer-basari': 5,
  'kisisel-gelisim': 5,
  'zihinsel-saglik': 5,
  'sosyal-hayat': 5,
  'ebeveynlik': 5,
};

const CATEGORY_LABELS: Record<string, string> = {
  'ask-hayati': 'Aşk Hayatı',
  'kariyer-basari': 'Kariyer & Başarı',
  'kisisel-gelisim': 'Kişisel Gelişim',
  'zihinsel-saglik': 'Zihinsel Sağlık',
  'sosyal-hayat': 'Sosyal Hayat',
  'ebeveynlik': 'Ebeveynlik',
};

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [earnedBadges, setEarnedBadges] = useState<Badge[]>([]);
  const [streak, setStreak] = useState<{ current_streak: number; longest_streak: number }>({
    current_streak: 0,
    longest_streak: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && user) loadUserData();
  }, [isLoaded, user]);

  const loadUserData = async () => {
    if (!user) return;
    try {
      const [profileRes, resultsRes, badgesRes, streakRes] = await Promise.allSettled([
        fetch(`/api/user/profile?userId=${user.id}`).then((r) => r.json()),
        fetch(`/api/user/results?userId=${user.id}`).then((r) => r.json()),
        fetch('/api/user/badges').then((r) => r.json()),
        fetch('/api/user/streak').then((r) => r.json()),
      ]);

      if (profileRes.status === 'fulfilled' && profileRes.value.success) {
        setProfile(profileRes.value.profile);
      }
      if (resultsRes.status === 'fulfilled' && resultsRes.value.success) {
        setTestResults(resultsRes.value.results || []);
      }
      if (badgesRes.status === 'fulfilled' && badgesRes.value.badges) {
        const earned = badgesRes.value.badges
          .map((ub: { badge_id: string }) => allBadges.find((b) => b.id === ub.badge_id))
          .filter(Boolean) as Badge[];
        setEarnedBadges(earned);
      }
      if (streakRes.status === 'fulfilled') {
        setStreak({
          current_streak: streakRes.value.current_streak ?? 0,
          longest_streak: streakRes.value.longest_streak ?? 0,
        });
      }
    } catch (error) {
      console.error('Dashboard data fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    router.push('/sign-in');
    return null;
  }

  const totalTests =
    pusulaCategories.reduce((sum, cat) => sum + (cat.scales?.length || 0), 0) +
    pusulaKidsCategories.reduce((sum, cat) => sum + (cat.scales?.length || 0), 0);
  const completedCount = testResults.length;
  const remainingCount = totalTests - completedCount;
  const completionRate = totalTests > 0 ? Math.round((completedCount / totalTests) * 100) : 0;

  // Kategori bazlı ilerleme
  const categoryProgress = Object.entries(CATEGORY_SCALE_COUNTS).map(([catId, total]) => {
    const done = new Set(testResults.filter((r) => r.category_id === catId).map((r) => r.scale_id)).size;
    return { catId, label: CATEGORY_LABELS[catId] ?? catId, done, total };
  });

  const recentTests = testResults.slice(0, 5);
  const recentBadges = earnedBadges.slice(-3).reverse();

  // Tamamlanan kategorileri say (XP hesabı için)
  const completedCategoryCount = categoryProgress.filter(cp => cp.done >= cp.total).length;

  // XP hesapla
  const totalXP = calculateXP(completedCount, completedCategoryCount, streak.longest_streak);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20"
      >
        <div className="container mx-auto max-w-7xl flex justify-between items-center">
          <Link
            href="/"
            className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
          >
            <span>←</span>
            <span>Ana Sayfa</span>
          </Link>
          <div className="flex items-center gap-4">
            {profile?.is_premium ? (
              <span className="bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                ⭐ PREMIUM
              </span>
            ) : (
              <Link
                href="/checkout"
                className="bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 text-xs font-bold px-4 py-2 rounded-full hover:from-yellow-500 hover:to-amber-500 transition-all shadow-lg"
              >
                Premium'a Geç ✨
              </Link>
            )}
            <div className="text-white/70 text-xs md:text-sm hidden md:block">
              {user.emailAddresses[0]?.emailAddress}
            </div>
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: 'w-8 h-8 ring-2 ring-white/30 ring-offset-2 ring-offset-purple-700',
                },
              }}
            />
          </div>
        </div>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-10 max-w-7xl">
        {/* Karşılama */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2">
            Hoş Geldin{profile?.full_name ? `, ${profile.full_name}` : ''}! 👋
          </h1>
          <p className="text-base md:text-lg text-purple-100 mb-4">Keşif yolculuğuna devam edelim.</p>
          <XPLevelBadge totalXP={totalXP} variant="pusula" />
        </motion.div>

        {/* Üst İstatistikler */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 md:p-5 text-center"
          >
            <ClipboardCheck className="w-7 h-7 text-blue-300 mx-auto mb-1" />
            <div className="text-2xl md:text-3xl font-bold text-white">{completedCount}</div>
            <div className="text-xs md:text-sm text-purple-100 mt-0.5">Çözülen Test</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 md:p-5 text-center"
          >
            <Flame className="w-7 h-7 text-orange-300 mx-auto mb-1" />
            <div className="text-2xl md:text-3xl font-bold text-white">{streak.current_streak}</div>
            <div className="text-xs md:text-sm text-purple-100 mt-0.5">Günlük Seri</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 md:p-5 text-center"
          >
            <Trophy className="w-7 h-7 text-yellow-300 mx-auto mb-1" />
            <div className="text-2xl md:text-3xl font-bold text-white">{earnedBadges.length}</div>
            <div className="text-xs md:text-sm text-purple-100 mt-0.5">Rozet</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 md:p-5 text-center"
          >
            <TrendingUp className="w-7 h-7 text-green-300 mx-auto mb-1" />
            <div className="text-2xl md:text-3xl font-bold text-white">%{completionRate}</div>
            <div className="text-xs md:text-sm text-purple-100 mt-0.5">Tamamlanma</div>
          </motion.div>
        </div>

        {/* Kategori İlerlemesi */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 md:p-6 mb-6"
        >
          <div className="flex items-center gap-2 mb-5">
            <BarChart3 className="w-5 h-5 text-purple-200" />
            <h2 className="text-lg md:text-xl font-bold text-white">Kategori İlerlemesi</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {categoryProgress.map(({ catId, label, done, total }) => {
              const pct = Math.round((done / total) * 100);
              const catTheme = getCategoryTheme(catId, 'pusula');
              return (
                <Link key={catId} href={`/pusula/${catId}`} className="group">
                  <div className="bg-white/5 hover:bg-white/10 rounded-xl p-4 transition-all">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        {(() => {
                          const iconName = categoryIconMap[catId] as keyof typeof LucideIcons;
                          const IconComp = iconName ? (LucideIcons[iconName] as React.ComponentType<{ size: number; color: string; strokeWidth: number }>) : null;
                          return IconComp ? <IconComp size={16} color={catTheme.accent} strokeWidth={2} /> : <Sparkles size={16} color={catTheme.accent} strokeWidth={2} />;
                        })()}
                        <span className="text-white/90 text-sm font-semibold group-hover:text-white transition-colors">
                          {label}
                        </span>
                      </div>
                      <span className="text-xs font-bold" style={{ color: `${catTheme.accent}CC` }}>{done}/{total}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{
                          background: pct === 100
                            ? 'linear-gradient(to right, #4ADE80, #22C55E)'
                            : `linear-gradient(to right, ${catTheme.accent}, ${catTheme.accentLight})`,
                        }}
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>

        {/* Son Rozetler */}
        {recentBadges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 md:p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-300" />
                <h2 className="text-lg md:text-xl font-bold text-white">Son Rozetlerim</h2>
              </div>
              <Link
                href="/dashboard/badges"
                className="text-purple-200 hover:text-white text-sm font-medium flex items-center gap-1 transition-colors"
              >
                <span>Tümü</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {recentBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="bg-white/5 rounded-xl p-3 text-center flex flex-col items-center gap-1.5"
                >
                  <span className="text-3xl">{badge.icon}</span>
                  <span className="text-white/90 text-xs font-semibold leading-tight">{badge.name}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                      badge.rarity === 'legendary'
                        ? 'bg-yellow-500/30 text-yellow-300'
                        : badge.rarity === 'epic'
                        ? 'bg-purple-500/30 text-purple-200'
                        : badge.rarity === 'rare'
                        ? 'bg-blue-500/30 text-blue-200'
                        : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {badge.rarity === 'legendary'
                      ? 'Efsanevi'
                      : badge.rarity === 'epic'
                      ? 'Epik'
                      : badge.rarity === 'rare'
                      ? 'Nadir'
                      : 'Yaygın'}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Hızlı Erişim */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          <Link href="/dashboard/journey">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="backdrop-blur-xl bg-gradient-to-br from-purple-500/30 to-violet-600/30 border border-purple-400/30 rounded-2xl p-5 cursor-pointer hover:from-purple-500/40 hover:to-violet-600/40 transition-all shadow-lg shadow-purple-500/10"
            >
              <Mountain className="w-8 h-8 text-purple-300 mb-3" />
              <h3 className="text-base md:text-lg font-bold text-white mb-1">Keşif Yolculuğum</h3>
              <p className="text-sm text-purple-100">%{completionRate} keşfedildi</p>
            </motion.div>
          </Link>
          <Link href="/dashboard/my-tests">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 cursor-pointer hover:bg-white/15 transition-all"
            >
              <CheckSquare className="w-8 h-8 text-emerald-300 mb-3" />
              <h3 className="text-base md:text-lg font-bold text-white mb-1">Çözdüğüm Testler</h3>
              <p className="text-sm text-purple-100">{completedCount} test tamamlandı</p>
            </motion.div>
          </Link>
          <Link href="/dashboard/badges">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 cursor-pointer hover:bg-white/15 transition-all"
            >
              <Trophy className="w-8 h-8 text-yellow-300 mb-3" />
              <h3 className="text-base md:text-lg font-bold text-white mb-1">Rozetlerim</h3>
              <p className="text-sm text-purple-100">{earnedBadges.length} rozet kazanıldı</p>
            </motion.div>
          </Link>
          <Link href="/dashboard/results">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 cursor-pointer hover:bg-white/15 transition-all"
            >
              <ScrollText className="w-8 h-8 text-blue-300 mb-3" />
              <h3 className="text-base md:text-lg font-bold text-white mb-1">Geçmiş Sonuçlarım</h3>
              <p className="text-sm text-purple-100">Tüm sonuçlarını görüntüle</p>
            </motion.div>
          </Link>
        </motion.div>

        {/* Son Testler */}
        {recentTests.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 md:p-6 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-yellow-300" />
              <h2 className="text-lg md:text-xl font-bold text-white">Son Çözülen Testler</h2>
            </div>
            <div className="space-y-3">
              {recentTests.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + index * 0.07 }}
                  className="flex justify-between items-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
                >
                  <div>
                    <h3 className="text-white font-semibold text-sm">{result.result_title}</h3>
                    <p className="text-xs text-purple-100/70 mt-0.5">
                      {new Date(result.completed_at).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-yellow-300 font-bold text-sm">{result.total_score} Puan</div>
                    <Link
                      href={`/${result.category_id.includes('kids') ? 'pusula-kids' : 'pusula'}/${result.category_id}/${result.scale_id}/result?score=${result.total_score}&category=${result.result_category}`}
                      className="text-xs text-purple-200 hover:text-white transition-colors"
                    >
                      Görüntüle →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Genel İlerleme */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 md:p-6"
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-white font-semibold">Genel İlerleme</span>
            <span className="text-purple-100 text-sm">{completedCount} / {totalTests} test</span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionRate}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full"
            />
          </div>
          <p className="text-purple-100/70 text-xs mt-2 text-right">%{completionRate} tamamlandı</p>
        </motion.div>
      </div>
    </div>
  );
}

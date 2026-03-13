'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useUser, SignInButton } from '@clerk/nextjs';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as pusulaKidsCategories } from '@/data/pusula-kids';
import { getBadgesByCategory, allTestBadges, type TestBadge } from '@/lib/test-badges';
import { getCategory } from '@/data/pusula';
import { getCategory as getKidsCategory } from '@/data/pusula-kids';

interface UserBadge {
  badge_id: string;
  earned_at: string;
}

export default function RozetlerPage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();
  const [userBadges, setUserBadges] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Kullanıcının kazandığı rozetleri çek
  useEffect(() => {
    if (isLoaded && user) {
      fetchUserBadges();
    } else if (isLoaded && !user) {
      setLoading(false);
    }
  }, [isLoaded, user]);

  const fetchUserBadges = async () => {
    try {
      const response = await fetch(`/api/user/badges?userId=${user?.id}`);
      const data = await response.json();
      if (data.success && data.badges) {
        const badgeIds = data.badges.map((b: UserBadge) => b.badge_id);
        setUserBadges(badgeIds);
      }
    } catch (error) {
      console.error('Rozet yükleme hatası:', error);
    } finally {
      setLoading(false);
    }
  };

  const isBadgeEarned = (badgeId: string): boolean => {
    return userBadges.includes(badgeId);
  };

  const handleBadgeClick = (badge: TestBadge) => {
    if (isBadgeEarned(badge.id)) {
      // Rozet kazanıldıysa test sonuçlarına git (eğer varsa)
      // Şimdilik kategori sayfasına yönlendir
      if (badge.categoryId.startsWith('mizac') || badge.categoryId.startsWith('sosyal') || 
          badge.categoryId.startsWith('ogrenme') || badge.categoryId.startsWith('baglanma') || 
          badge.categoryId.startsWith('davranis')) {
        router.push(`/pusula-kids/${badge.categoryId}`);
      } else {
        router.push(`/pusula/${badge.categoryId}`);
      }
    } else {
      // Rozet kazanılmadıysa teste yönlendir
      if (badge.categoryId.startsWith('mizac') || badge.categoryId.startsWith('sosyal') || 
          badge.categoryId.startsWith('ogrenme') || badge.categoryId.startsWith('baglanma') || 
          badge.categoryId.startsWith('davranis')) {
        router.push(`/pusula-kids/${badge.categoryId}`);
      } else {
        router.push(`/pusula/${badge.categoryId}/${badge.testId}`);
      }
    }
  };

  if (loading) {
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

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20 mb-6"
      >
        <div className="container mx-auto max-w-7xl flex justify-between items-center">
          <button
            onClick={() => router.push('/')}
            className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
          >
            <span>←</span>
            <span>Ana Sayfa</span>
          </button>
          <h1 className="text-xl md:text-2xl font-bold text-white">🏆 Rozetlerim</h1>
          <div className="w-20"></div> {/* Spacer */}
        </div>
      </motion.header>

      <div className="relative z-10 container mx-auto max-w-7xl">
        {/* Başlık */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            Keşif Rozetlerin
          </h1>
          <p className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto leading-relaxed">
            Her test, kendini keşfetme yolculuğunda bir adım. Tamamladığın testlerin rozetleri burada!
            <span className="block mt-2 text-yellow-300 font-semibold">
              Aktif rozetler: {userBadges.length} / {Object.keys(allTestBadges).length}
            </span>
          </p>
        </motion.div>

        {/* Pusula Rozetleri */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl md:text-3xl font-bold text-white mb-6 px-4"
          >
            🧭 Pusula Rozetleri
          </motion.h2>

          {pusulaCategories.map((category, catIndex) => {
            const categoryBadges = getBadgesByCategory(category.id);
            if (categoryBadges.length === 0) return null;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: catIndex * 0.1 }}
                className="mb-8"
              >
                <h3 className="text-xl md:text-2xl font-semibold text-purple-200 mb-4 px-4">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-4">
                  {categoryBadges.map((badge, index) => {
                    const isEarned = isBadgeEarned(badge.id);
                    return (
                      <motion.button
                        key={badge.id}
                        onClick={() => handleBadgeClick(badge)}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative backdrop-blur-xl border-2 rounded-2xl p-4 md:p-6 text-center transition-all ${
                          isEarned
                            ? 'bg-white/15 border-white/30 shadow-xl hover:shadow-2xl'
                            : 'bg-white/5 border-white/10 opacity-50 hover:opacity-70'
                        }`}
                      >
                        {/* Rozet İkonu */}
                        <div className={`text-4xl md:text-5xl mb-2 ${isEarned ? '' : 'grayscale'}`}>
                          {badge.icon}
                        </div>

                        {/* Rozet Adı */}
                        <h4 className={`text-sm md:text-base font-bold mb-1 ${
                          isEarned ? 'text-white' : 'text-white/60'
                        }`}>
                          {badge.name}
                        </h4>

                        {/* Durum Badge */}
                        <div className={`mt-2 text-xs font-semibold px-2 py-1 rounded-full ${
                          isEarned
                            ? `bg-gradient-to-r ${badge.gradient} text-white`
                            : 'bg-white/10 text-white/50'
                        }`}>
                          {isEarned ? '✅ Tamamlandı' : '⏳ Çözülmedi'}
                        </div>

                        {/* Parlama efekti (aktif rozetler için) */}
                        {isEarned && (
                          <motion.div
                            animate={{
                              opacity: [0.5, 1, 0.5],
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className={`absolute inset-0 bg-gradient-to-br ${badge.gradient} opacity-20 blur-xl rounded-2xl -z-10`}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pusula Kids Rozetleri */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl md:text-3xl font-bold text-white mb-6 px-4"
          >
            👶🧭 Pusula Kids Rozetleri
          </motion.h2>

          {pusulaKidsCategories.map((category, catIndex) => {
            const categoryBadges = getBadgesByCategory(category.id);
            if (categoryBadges.length === 0) return null;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: catIndex * 0.1 }}
                className="mb-8"
              >
                <h3 className="text-xl md:text-2xl font-semibold text-blue-200 mb-4 px-4">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-4">
                  {categoryBadges.map((badge, index) => {
                    const isEarned = isBadgeEarned(badge.id);
                    return (
                      <motion.button
                        key={badge.id}
                        onClick={() => handleBadgeClick(badge)}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                        className={`relative backdrop-blur-xl border-2 rounded-2xl p-4 md:p-6 text-center transition-all ${
                          isEarned
                            ? 'bg-white/15 border-white/30 shadow-xl hover:shadow-2xl'
                            : 'bg-white/5 border-white/10 opacity-50 hover:opacity-70'
                        }`}
                      >
                        <div className={`text-4xl md:text-5xl mb-2 ${isEarned ? '' : 'grayscale'}`}>
                          {badge.icon}
                        </div>
                        <h4 className={`text-sm md:text-base font-bold mb-1 ${
                          isEarned ? 'text-white' : 'text-white/60'
                        }`}>
                          {badge.name}
                        </h4>
                        <div className={`mt-2 text-xs font-semibold px-2 py-1 rounded-full ${
                          isEarned
                            ? `bg-gradient-to-r ${badge.gradient} text-white`
                            : 'bg-white/10 text-white/50'
                        }`}>
                          {isEarned ? '✅ Tamamlandı' : '⏳ Çözülmedi'}
                        </div>
                        {isEarned && (
                          <motion.div
                            animate={{
                              opacity: [0.5, 1, 0.5],
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className={`absolute inset-0 bg-gradient-to-br ${badge.gradient} opacity-20 blur-xl rounded-2xl -z-10`}
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Giriş Yapma Uyarısı */}
        {!user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 text-center mb-8"
          >
            <p className="text-white text-lg mb-4">
              Rozetlerini görmek için giriş yapman gerekiyor!
            </p>
            <SignInButton mode="modal">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 font-bold rounded-full"
              >
                Giriş Yap
              </motion.button>
            </SignInButton>
          </motion.div>
        )}
      </div>
    </div>
  );
}


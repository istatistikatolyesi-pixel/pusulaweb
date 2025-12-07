'use client';

import { useUser } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUserProfile, getUserTestResults } from '@/lib/supabase/queries';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as pusulaKidsCategories } from '@/data/pusula-kids';
import type { UserProfile, TestResult } from '@/types/database';

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded && user) {
      loadUserData();
    }
  }, [isLoaded, user]);

  const loadUserData = async () => {
    if (!user) return;

    try {
      // Kullanıcı profili ve test sonuçlarını yükle
      const [profileData, resultsData] = await Promise.all([
        fetch(`/api/user/profile?userId=${user.id}`).then(r => r.json()),
        fetch(`/api/user/results?userId=${user.id}`).then(r => r.json()),
      ]);

      if (profileData.success) setProfile(profileData.profile);
      if (resultsData.success) setTestResults(resultsData.results || []);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded || loading) {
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

  if (!user) {
    router.push('/sign-in');
    return null;
  }

  // İstatistikler
  const totalTests = pusulaCategories.reduce((sum, cat) => sum + (cat.scales?.length || 0), 0) +
                     pusulaKidsCategories.reduce((sum, cat) => sum + (cat.scales?.length || 0), 0);
  const completedCount = testResults.length;
  const remainingCount = totalTests - completedCount;
  const completionRate = totalTests > 0 ? Math.round((completedCount / totalTests) * 100) : 0;

  // Son çözülen testler (son 5)
  const recentTests = testResults.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 relative overflow-hidden">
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

      {/* Header - Glassmorphism */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20"
      >
        <div className="container mx-auto max-w-7xl flex justify-between items-center">
          <Link href="/" className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium">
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
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-4 py-2 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all"
              >
                Premium'a Geç
              </Link>
            )}
            <div className="text-white/70 text-xs md:text-sm">
              {user.emailAddresses[0]?.emailAddress}
            </div>
          </div>
        </div>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-12 max-w-7xl">
        {/* Hoş Geldin Bölümü */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-12"
        >
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
            Hoş Geldin{profile?.full_name ? `, ${profile.full_name}` : ''}! 👋
          </h1>
          <p className="text-base md:text-lg text-purple-100">
            Keşif yolculuğuna devam edelim. İşte senin pusulanın durumu:
          </p>
        </motion.div>

        {/* İstatistikler Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          {/* Toplam Test */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-2">📊</div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">
              {completedCount}
            </div>
            <div className="text-sm md:text-base text-purple-100">
              Çözülen Test
            </div>
          </motion.div>

          {/* Kalan Test */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-2">🎯</div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">
              {remainingCount}
            </div>
            <div className="text-sm md:text-base text-purple-100">
              Kalan Test
            </div>
          </motion.div>

          {/* İlerleme */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-2">📈</div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">
              %{completionRate}
            </div>
            <div className="text-sm md:text-base text-purple-100">
              Tamamlanma
            </div>
          </motion.div>
        </div>

        {/* Hızlı Erişim Butonları */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8"
        >
          <Link href="/dashboard/my-tests">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 cursor-pointer hover:bg-white/15 transition-all"
            >
              <div className="text-3xl mb-3">✅</div>
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                Çözdüğüm Testler
              </h3>
              <p className="text-sm text-purple-100">
                {completedCount} test tamamlandı
              </p>
            </motion.div>
          </Link>

          <Link href="/dashboard/available-tests">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 cursor-pointer hover:bg-white/15 transition-all"
            >
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                Kalan Testler
              </h3>
              <p className="text-sm text-purple-100">
                {remainingCount} test keşfedilmeyi bekliyor
              </p>
            </motion.div>
          </Link>

          <Link href="/dashboard/results">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 cursor-pointer hover:bg-white/15 transition-all"
            >
              <div className="text-3xl mb-3">📋</div>
              <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                Geçmiş Sonuçlarım
              </h3>
              <p className="text-sm text-purple-100">
                Tüm sonuçlarını görüntüle
              </p>
            </motion.div>
          </Link>
        </motion.div>

        {/* Son Çözülen Testler */}
        {recentTests.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6"
          >
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
              Son Çözülen Testler
            </h2>
            <div className="space-y-3">
              {recentTests.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex justify-between items-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
                >
                  <div>
                    <h3 className="text-white font-semibold">{result.result_title}</h3>
                    <p className="text-sm text-purple-100/70">
                      {new Date(result.completed_at).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-yellow-300 font-bold">{result.total_score} Puan</div>
                    <Link
                      href={`/${result.category_id.includes('kids') ? 'pusula-kids' : 'pusula'}/${result.category_id}/${result.scale_id}/result?score=${result.total_score}&category=${result.result_category}`}
                      className="text-sm text-purple-200 hover:text-white transition-colors"
                    >
                      Görüntüle →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* İlerleme Çubuğu */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6"
        >
          <div className="flex justify-between items-center mb-3">
            <span className="text-white font-semibold">Genel İlerleme</span>
            <span className="text-purple-100 text-sm">{completionRate}%</span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionRate}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-400 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}


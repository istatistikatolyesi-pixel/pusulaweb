'use client';

import { useUser } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUserTestResults } from '@/lib/supabase/queries';
import { getUserProfile } from '@/lib/supabase/queries';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as pusulaKidsCategories } from '@/data/pusula-kids';
import type { UserProfile, TestResult } from '@/types/database';

export default function AvailableTestsPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded) {
      if (!user) {
        router.push('/sign-in');
        return;
      }
      loadData();
    }
  }, [isLoaded, user, router]);

  const loadData = async () => {
    if (!user) return;

    try {
      const [profileResponse, resultsResponse] = await Promise.all([
        fetch(`/api/user/profile?userId=${user.id}`),
        fetch(`/api/user/results?userId=${user.id}`),
      ]);

      const profileData = await profileResponse.json();
      const resultsData = await resultsResponse.json();

      if (profileData.success) setProfile(profileData.profile);
      if (resultsData.success) setTestResults(resultsData.results || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Çözülen testleri kontrol et
  const completedTests = new Set(
    testResults.map(r => `${r.category_id}-${r.scale_id}`)
  );

  // Tüm testleri topla
  const allTests = [
    ...pusulaCategories.flatMap(cat =>
      (cat.scales || []).map(scale => ({
        categoryId: cat.id,
        categoryTitle: cat.title,
        scaleId: scale.id,
        scaleTitle: scale.title,
        scaleDescription: scale.description,
        isKids: false,
        requiresPremium: false, // İlk test ücretsiz, diğerleri premium
      }))
    ),
    ...pusulaKidsCategories.flatMap(cat =>
      (cat.scales || []).map(scale => ({
        categoryId: cat.id,
        categoryTitle: cat.title,
        scaleId: scale.id,
        scaleTitle: scale.title,
        scaleDescription: scale.description,
        isKids: true,
        requiresPremium: false,
      }))
    ),
  ];

  // Kategorideki ilk testi kontrol et (ücretsiz mi?)
  const isFirstTestInCategory = (categoryId: string, scaleId: string) => {
    const category = [...pusulaCategories, ...pusulaKidsCategories].find(
      c => c.id === categoryId
    );
    return category?.scales?.[0]?.id === scaleId;
  };

  // Çözülmemiş testleri filtrele
  const availableTests = allTests.filter(
    test => !completedTests.has(`${test.categoryId}-${test.scaleId}`)
  );

  // Kategorilere göre grupla
  const groupedTests = availableTests.reduce((acc, test) => {
    if (!acc[test.categoryId]) {
      acc[test.categoryId] = {
        categoryTitle: test.categoryTitle,
        isKids: test.isKids,
        tests: [],
      };
    }
    acc[test.categoryId].tests.push(test);
    return acc;
  }, {} as Record<string, { categoryTitle: string; isKids: boolean; tests: typeof availableTests }>);

  const canAccessTest = (test: typeof availableTests[0]) => {
    // İlk test kategori başına ücretsiz
    if (isFirstTestInCategory(test.categoryId, test.scaleId)) {
      return true;
    }
    // Diğer testler için premium gerekli
    return profile?.is_premium || false;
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

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20"
      >
        <div className="container mx-auto max-w-7xl flex items-center gap-4">
          <Link href="/dashboard" className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium">
            <span>←</span>
            <span>Dashboard</span>
          </Link>
          <h1 className="text-xl md:text-2xl font-bold text-white">Kalan Testler</h1>
        </div>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-12 max-w-6xl">
        {availableTests.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-12 text-center"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-white mb-3">Tebrikler!</h2>
            <p className="text-purple-100 mb-6">Tüm testleri tamamladınız!</p>
            <Link
              href="/dashboard/my-tests"
              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-6 py-3 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all"
            >
              Sonuçlarımı Gör →
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-purple-100">
                <span className="font-bold text-white">{availableTests.length}</span> test keşfedilmeyi bekliyor
              </p>
            </div>

            <div className="space-y-6">
              {Object.entries(groupedTests).map(([categoryId, group], categoryIndex) => (
                <motion.div
                  key={categoryId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: categoryIndex * 0.1 }}
                  className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6"
                >
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
                    {group.categoryTitle}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {group.tests.map((test, index) => {
                      const hasAccess = canAccessTest(test);
                      const prefix = test.isKids ? '/pusula-kids' : '/pusula';

                      return (
                        <motion.div
                          key={`${test.categoryId}-${test.scaleId}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: categoryIndex * 0.1 + index * 0.05 }}
                          className={`p-4 rounded-xl border-2 ${
                            hasAccess
                              ? 'bg-white/5 border-white/20 hover:bg-white/10 cursor-pointer'
                              : 'bg-white/5 border-yellow-500/30 opacity-75'
                          }`}
                        >
                          {!hasAccess && (
                            <div className="flex items-center gap-2 mb-2">
                              <span className="bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 text-xs font-bold px-2 py-1 rounded-full">
                                PREMIUM
                              </span>
                            </div>
                          )}
                          <h3 className="font-bold text-white mb-2">{test.scaleTitle}</h3>
                          <p className="text-sm text-purple-100/80 mb-4 line-clamp-2">
                            {test.scaleDescription}
                          </p>
                          {hasAccess ? (
                            <Link
                              href={`${prefix}/${test.categoryId}/${test.scaleId}`}
                              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-4 py-2 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all text-sm"
                            >
                              Teste Başla →
                            </Link>
                          ) : (
                            <Link
                              href="/checkout"
                              className="inline-block bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 font-bold px-4 py-2 rounded-full hover:from-yellow-500 hover:to-amber-500 transition-all text-sm"
                            >
                              Premium'a Geç →
                            </Link>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}


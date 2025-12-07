'use client';

import { useUser } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getUserTestResults } from '@/lib/supabase/queries';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as pusulaKidsCategories } from '@/data/pusula-kids';
import type { TestResult } from '@/types/database';
import { formatDateTime } from '@/lib/utils';

export default function ResultsPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date');

  useEffect(() => {
    if (isLoaded) {
      if (!user) {
        router.push('/sign-in');
        return;
      }
      loadTestResults();
    }
  }, [isLoaded, user, router]);

  const loadTestResults = async () => {
    if (!user) return;

    try {
      const response = await fetch(`/api/user/results?userId=${user.id}`);
      const data = await response.json();
      
      if (data.success) {
        setTestResults(data.results || []);
      }
    } catch (error) {
      console.error('Error loading test results:', error);
    } finally {
      setLoading(false);
    }
  };

  // Kategori başlıklarını bul
  const getCategoryTitle = (categoryId: string) => {
    const allCategories = [...pusulaCategories, ...pusulaKidsCategories];
    const category = allCategories.find(cat => cat.id === categoryId);
    return category?.title || categoryId;
  };

  // Test başlığını bul
  const getScaleTitle = (categoryId: string, scaleId: string) => {
    const allCategories = [...pusulaCategories, ...pusulaKidsCategories];
    const category = allCategories.find(cat => cat.id === categoryId);
    const scale = category?.scales?.find(s => s.id === scaleId);
    return scale?.title || scaleId;
  };

  // Kategoriye göre link oluştur
  const getTestLink = (categoryId: string, scaleId: string, result: TestResult) => {
    const isKids = pusulaKidsCategories.some(cat => cat.id === categoryId);
    const prefix = isKids ? '/pusula-kids' : '/pusula';
    return `${prefix}/${categoryId}/${scaleId}/result?score=${result.total_score}&category=${result.result_category}`;
  };

  // Filtreleme ve sıralama
  const filteredResults = testResults
    .filter(result => selectedCategory === 'all' || result.category_id === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.completed_at).getTime() - new Date(a.completed_at).getTime();
      } else {
        return b.total_score - a.total_score;
      }
    });

  // Tüm kategorileri al
  const allCategories = Array.from(new Set(testResults.map(r => r.category_id)));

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
          <h1 className="text-xl md:text-2xl font-bold text-white">Geçmiş Sonuçlarım</h1>
        </div>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-12 max-w-6xl">
        {/* Filtreler */}
        {testResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm text-purple-100 mb-2">Kategori Filtresi</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
                >
                  <option value="all">Tüm Kategoriler</option>
                  {allCategories.map(catId => (
                    <option key={catId} value={catId}>
                      {getCategoryTitle(catId)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm text-purple-100 mb-2">Sıralama</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'date' | 'score')}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white"
                >
                  <option value="date">Tarihe Göre (Yeni)</option>
                  <option value="score">Puana Göre (Yüksek)</option>
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {filteredResults.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-12 text-center"
          >
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-bold text-white mb-3">
              {testResults.length === 0 ? 'Henüz sonuç yok' : 'Sonuç bulunamadı'}
            </h2>
            <p className="text-purple-100 mb-6">
              {testResults.length === 0
                ? 'İlk testinizi çözmek için kategorileri keşfedin!'
                : 'Seçtiğiniz kriterlere uygun sonuç bulunamadı.'}
            </p>
            <Link
              href="/"
              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-6 py-3 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all"
            >
              Testleri Keşfet →
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-purple-100">
                <span className="font-bold text-white">{filteredResults.length}</span> sonuç gösteriliyor
              </p>
            </div>

            <div className="space-y-4">
              {filteredResults.map((result, index) => (
                <motion.div
                  key={result.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                          {getCategoryTitle(result.category_id)}
                        </span>
                        <span className="text-purple-200 text-sm">
                          {formatDateTime(result.completed_at)}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                        {getScaleTitle(result.category_id, result.scale_id)}
                      </h3>
                      <p className="text-purple-100 font-semibold mb-3">
                        {result.result_title}
                      </p>
                      <div className="flex items-center gap-4 text-sm flex-wrap">
                        <span className="text-yellow-300 font-bold">
                          {result.total_score} Puan
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          result.result_category === 'high' 
                            ? 'bg-green-500/20 text-green-300' 
                            : result.result_category === 'medium'
                            ? 'bg-yellow-500/20 text-yellow-300'
                            : 'bg-orange-500/20 text-orange-300'
                        }`}>
                          {result.result_category === 'high' ? 'Yüksek' : result.result_category === 'medium' ? 'Orta' : 'Düşük'}
                        </span>
                      </div>
                    </div>
                    <Link
                      href={getTestLink(result.category_id, result.scale_id, result)}
                      className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-6 py-3 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all text-center whitespace-nowrap"
                    >
                      Detayları Gör →
                    </Link>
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


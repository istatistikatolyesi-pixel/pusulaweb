'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { getCategory } from '@/data/pusula';
import { useEffect, useState } from 'react';
import type { Category, Scale } from '@/types/quiz';
import { AnimatedIcon, HoverableIcon, pusulaCategoryIcons, testIcons } from '@/lib/icons';

export default function CategoryDetailPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params?.categoryId as string;
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (categoryId) {
      const cat = getCategory(categoryId);
      if (cat) {
        setCategory(cat);
      } else {
        // Kategori bulunamazsa ana sayfaya yönlendir
        router.push('/pusula');
      }
      setLoading(false);
    }
  }, [categoryId, router]);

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

  if (!category) {
    return null;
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

      {/* Header - Glassmorphism */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20"
      >
        <button
          onClick={() => router.push('/pusula')}
          className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
          aria-label="Kategorilere dön"
        >
          <motion.span
            animate={{ x: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ←
          </motion.span>
          <span>Kategoriler</span>
        </button>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-12 max-w-6xl">
        {/* Kategori Başlık Bölümü */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          {/* Kategori İkonu */}
          <div className="flex justify-center mb-4">
            {(() => {
              const iconData = pusulaCategoryIcons[categoryId] || { 
                icon: '🧭', 
                colors: ['#F59E0B', '#FBBF24'], 
                gradient: 'from-yellow-500 to-amber-500' 
              };
              return (
                <AnimatedIcon
                  icon={iconData.icon}
                  colors={iconData.colors}
                  gradient={iconData.gradient}
                  size="lg"
                />
              );
            })()}
          </div>
          
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-3xl md:text-5xl font-extrabold text-white mb-3 md:mb-4 tracking-tight px-4"
          >
            {category.title}
          </motion.h1>
          <p className="text-base md:text-lg text-purple-100 max-w-3xl mx-auto px-4 leading-relaxed">
            {category.description}
          </p>
        </motion.div>

        {/* Test/Değerlendirme Kartları - Glassmorphism */}
        <div className="mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4 md:mb-6 text-center">
            Mevcut Değerlendirmeler
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8">
          {category.scales && category.scales.length > 0 ? (
            category.scales.map((scale: Scale, index: number) => {
              // Test ikonu bilgisi
              const testIconData = testIcons[scale.id] || { 
                icon: '📊', 
                colors: ['#6366F1', '#8B5CF6'] 
              };
              
              return (
                <Link
                  key={scale.id}
                  href={`/pusula/${categoryId}/${scale.id}`}
                  className="block"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className="h-full backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-5 md:p-6 cursor-pointer shadow-xl hover:shadow-2xl transition-all hover:bg-white/15 hover:border-white/30 relative overflow-hidden group"
                  >
                    {/* Dekoratif Gradient Overlay - Test ikon renklerine göre */}
                    <motion.div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl"
                      style={{
                        background: `linear-gradient(135deg, ${testIconData.colors[0]}20, ${testIconData.colors[1] || testIconData.colors[0]}20)`,
                      }}
                    />

                    {/* İçerik */}
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        {/* Test İkonu */}
                        <div className="flex-shrink-0">
                          <HoverableIcon
                            icon={testIconData.icon}
                            colors={testIconData.colors}
                            hoverColors={testIconData.colors}
                            size="sm"
                          />
                        </div>
                        
                        {/* Badge - Test sayısı */}
                        <div className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                          {scale.questions?.length || 10} Soru
                        </div>
                      </div>

                      {/* Başlık */}
                      <h3 className="text-lg md:text-xl font-bold text-white mb-3 leading-tight group-hover:text-yellow-300 transition-colors">
                        {scale.title}
                      </h3>

                    {/* Açıklama */}
                    <p className="text-sm md:text-base text-purple-100/90 leading-relaxed mb-5">
                      {scale.description}
                    </p>

                    {/* CTA */}
                    <motion.div
                      className="inline-flex items-center gap-2 text-yellow-300 font-semibold text-sm md:text-base"
                      whileHover={{ x: 5 }}
                    >
                      <span>Başla</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center text-white/70 py-12">
              <p>Henüz değerlendirme eklenmemiş.</p>
            </div>
          )}
        </div>

        {/* Alt Bilgi */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-purple-200/70 text-xs md:text-sm mt-8 pb-6"
        >
          <p>© {new Date().getFullYear()} Pusula by İstatistik Atölyesi. Tüm Hakları Saklıdır.</p>
        </motion.footer>
      </div>
    </div>
  );
}


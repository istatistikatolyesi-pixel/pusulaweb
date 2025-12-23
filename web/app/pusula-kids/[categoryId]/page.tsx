'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { getCategory } from '@/data/pusula-kids';
import { useEffect, useState } from 'react';
import type { Category, Scale } from '@/types/quiz';
import { AnimatedIcon, HoverableIcon, pusulaKidsCategoryIcons, testIcons } from '@/lib/icons';
import { ArrowLeft, ArrowRight, ClipboardList } from 'lucide-react';

export default function PusulaKidsCategoryDetailPage() {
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
        router.push('/pusula-kids');
      }
      setLoading(false);
    }
  }, [categoryId, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)` }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-amber-200 border-t-amber-500 rounded-full"
        />
      </div>
    );
  }

  if (!category) {
    return null;
  }

  return (
    <div 
      className="min-h-screen relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)`,
      }}
    >

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/70 border-b border-gray-200/50"
      >
        <motion.button
          onClick={() => router.push('/pusula-kids')}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.98 }}
          className="text-gray-600 hover:text-amber-600 transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kategoriler</span>
        </motion.button>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-12 max-w-6xl">
        {/* Kategori Başlık */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="flex justify-center mb-5">
            {(() => {
              const iconData = pusulaKidsCategoryIcons[categoryId] || { 
                iconName: 'Baby' as keyof typeof import('lucide-react'),
                colors: ['#F59E0B', '#FBBF24'], 
                gradient: 'from-amber-400 to-orange-500' 
              };
              return (
                <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl shadow-amber-500/30">
                  <AnimatedIcon
                    iconName={iconData.iconName}
                    colors={['#ffffff', '#ffffff']}
                    gradient={iconData.gradient}
                    size="md"
                  />
                </div>
              );
            })()}
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent">
            {category.title}
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
            {category.description}
          </p>
        </motion.div>

        {/* Test Başlığı */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ClipboardList className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg md:text-xl font-semibold text-gray-700">
              Mevcut Değerlendirmeler
            </h2>
          </div>
        </div>

        {/* Test Kartları - Sarı/Amber 3D Kutular */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-8">
          {category.scales && category.scales.length > 0 ? (
            category.scales.map((scale: Scale, index: number) => {
              const testIconData = testIcons[scale.id] || { 
                iconName: 'BarChart3' as keyof typeof import('lucide-react'),
                colors: ['#F59E0B', '#FBBF24'] 
              };
              
              return (
                <Link
                  key={scale.id}
                  href={`/pusula-kids/${categoryId}/${scale.id}`}
                  className="block group"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.5 }}
                    whileHover={{ 
                      scale: 1.03, 
                      y: -8,
                      rotateX: 3,
                      rotateY: -3,
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="h-full bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 rounded-2xl p-6 md:p-7 cursor-pointer shadow-xl shadow-amber-500/25 relative overflow-hidden transform-gpu"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Saydam overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 rounded-2xl" />
                    
                    {/* Parlak üst kenar */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    
                    {/* 3D iç gölge */}
                    <div className="absolute inset-0 rounded-2xl shadow-inner shadow-black/10" />

                    {/* İçerik */}
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 bg-white/25 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                          <HoverableIcon
                            iconName={testIconData.iconName}
                            colors={['#ffffff', '#ffffff']}
                            hoverColors={['#ffffff', '#ffffff']}
                            size="sm"
                          />
                        </div>
                        
                        <div className="bg-white/25 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">
                          {scale.questions?.length || 10} Soru
                        </div>
                      </div>

                      <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-tight drop-shadow-md">
                        {scale.title}
                      </h3>

                      <p className="text-sm md:text-base text-white/90 leading-relaxed mb-5">
                        {scale.description}
                      </p>

                      <motion.div
                        className="inline-flex items-center gap-2 bg-white text-amber-600 font-semibold text-sm px-4 py-2 rounded-lg shadow-lg group-hover:shadow-xl transition-all"
                        whileHover={{ x: 4 }}
                      >
                        <span>Teste Başla</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </motion.div>
                </Link>
              );
            })
          ) : (
            <div className="col-span-full text-center text-gray-400 py-12">
              <p>Henüz değerlendirme eklenmemiş.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-400 text-sm mt-12 pb-6"
        >
          <p>© {new Date().getFullYear()} Pusula Kids by İstatistik Atölyesi</p>
        </motion.footer>
      </div>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { getCategory, categories } from '@/data/pusula-kids';
import { useEffect, useState } from 'react';
import type { Category, Scale } from '@/types/quiz';
import { AnimatedIcon, HoverableIcon, pusulaKidsCategoryIcons, testIcons } from '@/lib/icons';
import { getCategoryTheme } from '@/lib/categoryTheme';
import { ArrowLeft, ArrowRight, ClipboardList, Lock } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { checkPremiumStatus, requiresPremium } from '@/lib/premium';
import PremiumPaywallModal from '@/components/PremiumPaywallModal';

export default function PusulaKidsCategoryDetailPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params?.categoryId as string;
  const { user, isLoaded } = useUser();

  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPremium, setIsPremium] = useState(false);
  const [premiumChecked, setPremiumChecked] = useState(false);
  const [paywallScale, setPaywallScale] = useState<Scale | null>(null);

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

  useEffect(() => {
    if (!isLoaded) return;
    if (!user) {
      setIsPremium(false);
      setPremiumChecked(true);
      return;
    }
    checkPremiumStatus(user.id).then((val) => {
      setIsPremium(val);
      setPremiumChecked(true);
    });
  }, [isLoaded, user]);

  const handleScaleClick = (scale: Scale) => {
    const locked =
      premiumChecked &&
      !isPremium &&
      requiresPremium(categoryId, scale.id, categories as Array<{ id: string; scales?: Array<{ id: string }> }>);
    if (locked) {
      setPaywallScale(scale);
    } else {
      router.push(`/pusula-kids/${categoryId}/${scale.id}`);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: `linear-gradient(160deg, #FFFBF0 0%, #FFF8E7 25%, #FFFBEB 50%, #FEF3C7 80%, #FFF7ED 100%)` }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-amber-200 border-t-amber-500 rounded-full"
        />
      </div>
    );
  }

  if (!category) return null;

  const theme = getCategoryTheme(categoryId, 'kids');

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: `linear-gradient(160deg, #FFFBF0 0%, #FFF8E7 25%, #FFFBEB 50%, #FEF3C7 80%, #FFF7ED 100%)`,
      }}
    >
      {/* Dekoratif arka plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full opacity-20"
          style={{ background: `radial-gradient(circle, ${theme.accent}40 0%, transparent 70%)` }}
        />
        <div
          className="absolute bottom-[-5%] left-[-5%] w-[35%] h-[35%] rounded-full opacity-15"
          style={{ background: `radial-gradient(circle, ${theme.accent}30 0%, transparent 70%)` }}
        />
      </div>

      {/* Premium Paywall */}
      <PremiumPaywallModal
        isOpen={!!paywallScale}
        onClose={() => setPaywallScale(null)}
        testTitle={paywallScale?.title}
      />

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
                gradient: 'from-amber-400 to-orange-500',
              };
              return (
                <div className={`w-20 h-20 bg-gradient-to-br ${theme.gradient} rounded-2xl flex items-center justify-center shadow-xl ${theme.shadow}`}>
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

          <h1 className={`text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 tracking-tight bg-gradient-to-r ${theme.textGradient} bg-clip-text text-transparent`}>
            {category.title}
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
            {category.description}
          </p>
        </motion.div>

        {/* Test Başlığı */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ClipboardList className="w-5 h-5" style={{ color: theme.accent }} />
            <h2 className="text-lg md:text-xl font-semibold text-gray-700">Mevcut Değerlendirmeler</h2>
          </div>
        </div>

        {/* Test Kartları — Kategori Renginde */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-8">
          {category.scales && category.scales.length > 0 ? (
            category.scales.map((scale: Scale, index: number) => {
              const testIconData = testIcons[scale.id] || {
                iconName: 'BarChart3' as keyof typeof import('lucide-react'),
                colors: ['#F59E0B', '#FBBF24'],
              };

              const isFirstScale = index === 0;
              const isLocked =
                premiumChecked &&
                !isPremium &&
                requiresPremium(
                  categoryId,
                  scale.id,
                  categories as Array<{ id: string; scales?: Array<{ id: string }> }>
                );

              return (
                <motion.div
                  key={scale.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  whileHover={{ scale: isLocked ? 1.01 : 1.03, y: isLocked ? -3 : -8 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleScaleClick(scale)}
                  className={`h-full rounded-2xl p-6 md:p-7 cursor-pointer shadow-xl relative overflow-hidden transform-gpu ${
                    isLocked
                      ? 'bg-gradient-to-br from-gray-200 via-gray-300 to-gray-200 shadow-gray-300/30 opacity-80'
                      : `bg-gradient-to-br ${theme.gradient} ${theme.shadow}`
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 rounded-2xl ${
                      isLocked
                        ? 'bg-gradient-to-br from-white/5 via-transparent to-black/5'
                        : 'bg-gradient-to-br from-white/20 via-transparent to-black/10'
                    }`}
                  />
                  <div
                    className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent to-transparent ${
                      isLocked ? 'via-white/20' : 'via-white/50'
                    }`}
                  />
                  <div className="absolute inset-0 rounded-2xl shadow-inner shadow-black/10" />

                  {/* Ücretsiz rozeti */}
                  {isFirstScale && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow-lg z-20">
                      ÜCRETSİZ
                    </div>
                  )}

                  {/* Kilit */}
                  {isLocked && (
                    <div className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center shadow-lg z-20">
                      <Lock className="w-4 h-4 text-gray-500" />
                    </div>
                  )}

                  {/* İçerik */}
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg ${
                          isLocked ? 'bg-white/30' : 'bg-white/25'
                        }`}
                      >
                        {isLocked ? (
                          <Lock className="w-5 h-5 text-gray-400" />
                        ) : (
                          <HoverableIcon
                            iconName={testIconData.iconName}
                            colors={['#ffffff', '#ffffff']}
                            hoverColors={['#ffffff', '#ffffff']}
                            size="sm"
                          />
                        )}
                      </div>
                      {!isLocked && (
                        <div className="bg-white/25 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">
                          {scale.questions?.length || 10} Soru
                        </div>
                      )}
                    </div>

                    <h3
                      className={`text-lg md:text-xl font-bold mb-2 leading-tight drop-shadow-md ${
                        isLocked ? 'text-gray-600' : 'text-white'
                      }`}
                    >
                      {scale.title}
                    </h3>

                    <p
                      className={`text-sm md:text-base leading-relaxed mb-5 ${
                        isLocked ? 'text-gray-500' : 'text-white/90'
                      }`}
                    >
                      {scale.description}
                    </p>

                    {isLocked ? (
                      <div className="inline-flex items-center gap-2 font-semibold text-sm px-4 py-2 rounded-lg" style={{ backgroundColor: `${theme.accent}15`, color: theme.accent }}>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Premium ile Aç</span>
                      </div>
                    ) : (
                      <motion.div
                        className="inline-flex items-center gap-2 bg-white font-semibold text-sm px-4 py-2 rounded-lg shadow-lg transition-all"
                        style={{ color: theme.accent }}
                        whileHover={{ x: 4 }}
                      >
                        <span>Teste Başla</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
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

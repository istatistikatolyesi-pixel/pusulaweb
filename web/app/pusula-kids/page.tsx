'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { categories } from '@/data/pusula-kids';
import { HoverableIcon, pusulaKidsCategoryIcons } from '@/lib/icons';

export default function PusulaKidsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-cyan-800 relative overflow-hidden">
      {/* Arka Plan Dekoratif Elementler - Pusula Kids Renkleri */}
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
          className="absolute bottom-20 right-10 w-96 h-96 bg-green-400/10 rounded-full blur-3xl"
        />
      </div>

      {/* Header - Glassmorphism */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20"
      >
        <button
          onClick={() => router.push('/')}
          className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
          aria-label="Ana sayfaya dön"
        >
          <motion.span
            animate={{ x: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ←
          </motion.span>
          <span>Ana Sayfa</span>
        </button>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-12 max-w-7xl">
        {/* Başlık Bölümü */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12"
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-3 md:mb-4 tracking-tight"
          >
            Pusula Kids
          </motion.h1>
          <p className="text-base md:text-xl text-blue-100 max-w-2xl mx-auto px-4 leading-relaxed">
            Çocuğunun dünyasını keşfetmek ister misin? 
            <span className="block mt-2 text-yellow-300 font-semibold">
              Onun dünyası, senin pusulan!
            </span>
          </p>
        </motion.div>

        {/* Kategori Kartları - Glassmorphism */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          {categories.map((category, index) => {
            const categoryId = category.id || '';
            const iconData = pusulaKidsCategoryIcons[categoryId] || { 
              icon: '👶🧭', 
              colors: ['#6366F1', '#8B5CF6'], 
              gradient: 'from-indigo-500 to-blue-500' 
            };

            return (
              <Link
                key={categoryId}
                href={`/pusula-kids/${categoryId}`}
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
                  {/* Dekoratif Gradient Overlay - Kategori renklerine göre */}
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-br ${iconData.gradient} opacity-0 group-hover:opacity-20 transition-opacity rounded-2xl`}
                    animate={{
                      opacity: [0, 0.1, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* İçerik */}
                  <div className="relative z-10">
                    {/* Animasyonlu İkon */}
                    <div className="mb-4">
                      <HoverableIcon
                        icon={iconData.icon}
                        colors={iconData.colors}
                        hoverColors={iconData.colors}
                        gradient={iconData.gradient}
                        size="md"
                      />
                    </div>

                    {/* Başlık */}
                    <h2 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3 leading-tight group-hover:text-yellow-300 transition-colors">
                      {category.title}
                    </h2>

                    {/* Açıklama */}
                    <p className="text-sm md:text-base text-blue-100/90 leading-relaxed mb-4 md:mb-5 line-clamp-3">
                      {category.description}
                    </p>

                    {/* CTA */}
                    <motion.div
                      className="inline-flex items-center gap-2 text-yellow-300 font-semibold text-sm md:text-base"
                      whileHover={{ x: 5 }}
                    >
                      <span>Keşfetmeye Başla</span>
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
            );
          })}
        </div>

        {/* Alt Bilgi */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-blue-200/70 text-xs md:text-sm mt-8 pb-6"
        >
          <p>© {new Date().getFullYear()} Pusula Kids by İstatistik Atölyesi. Tüm Hakları Saklıdır.</p>
        </motion.footer>
      </div>
    </div>
  );
}


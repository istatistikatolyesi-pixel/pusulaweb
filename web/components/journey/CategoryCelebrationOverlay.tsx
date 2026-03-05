'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ConfettiEffect } from '@/components/Confetti';

interface CategoryCelebrationOverlayProps {
  categoryName: string;
  categoryIcon: string;
  variant?: 'pusula' | 'kids';
  onClose: () => void;
}

export default function CategoryCelebrationOverlay({
  categoryName,
  categoryIcon,
  variant = 'pusula',
  onClose,
}: CategoryCelebrationOverlayProps) {
  const isKids = variant === 'kids';

  // Altın konfeti renkleri
  const confettiColors = ['#FFD700', '#FFA500', '#FFEC8B', '#DAA520', '#F0E68C', '#FFE4B5'];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Konfeti */}
        <ConfettiEffect
          active={true}
          recycle={true}
          duration={8000}
          colors={confettiColors}
        />

        {/* İçerik */}
        <div className="relative z-10 text-center px-6 max-w-sm">
          {/* Kategori İkonu - 3D Dönerek Büyüme */}
          <motion.div
            initial={{ scale: 0, rotateY: 0 }}
            animate={{ scale: [0, 1.3, 1], rotateY: [0, 360] }}
            transition={{
              scale: { duration: 0.8, times: [0, 0.6, 1], type: 'spring', stiffness: 200 },
              rotateY: { duration: 0.8, ease: 'easeOut' },
            }}
            className="text-7xl md:text-8xl mb-4 inline-block"
            style={{ perspective: '500px' }}
          >
            {categoryIcon}
          </motion.div>

          {/* "KATEGORİ TAMAMLANDI!" Yazısı */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5, type: 'spring' }}
          >
            <motion.h2
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-wider mb-2"
            >
              Kategori Tamamlandı!
            </motion.h2>
          </motion.div>

          {/* Kategori Adı - Gradient Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className={`text-xl md:text-2xl font-bold bg-clip-text text-transparent mb-4 ${
              isKids
                ? 'bg-gradient-to-r from-amber-300 via-orange-300 to-amber-400'
                : 'bg-gradient-to-r from-purple-300 via-violet-300 to-purple-400'
            }`}
          >
            {categoryName}
          </motion.p>

          {/* Tamamlanma Halkası */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: 'spring' }}
            className="flex justify-center mb-6"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5 flex items-center gap-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4, type: 'spring', stiffness: 300 }}
                className="text-green-400 text-lg"
              >
                ✓
              </motion.div>
              <span className="text-white/90 font-bold text-sm">
                5/5 Test Başarıyla Tamamlandı
              </span>
            </div>
          </motion.div>

          {/* Devam Et Butonu */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
            onClick={onClose}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-3.5 rounded-full font-bold text-base shadow-xl transition-all ${
              isKids
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-amber-500/30'
                : 'bg-gradient-to-r from-purple-400 to-violet-500 text-white shadow-purple-500/30'
            }`}
          >
            Devam Et →
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

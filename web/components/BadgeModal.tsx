'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { playBadgeSound } from '@/lib/animations';
import type { Badge } from '@/types/badges';

interface BadgeModalProps {
  badge: Badge | null;
  onClose: () => void;
}

export function BadgeModal({ badge, onClose }: BadgeModalProps) {
  useEffect(() => {
    if (badge) {
      // Rozet kazanınca ses çal
      playBadgeSound();
    }
  }, [badge]);

  if (!badge) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Arka plan overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal içeriği */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative z-10 backdrop-blur-xl bg-white/10 border-2 border-white/30 rounded-3xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl"
        >
          {/* Gradient arka plan */}
          <div className={`absolute inset-0 bg-gradient-to-br ${badge.gradient} opacity-20 rounded-3xl`} />

          <div className="relative z-10">
            {/* Rozet İkonu - Büyük animasyonlu */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: [0, 1.2, 1], rotate: [0, 360] }}
              transition={{ 
                duration: 0.8,
                type: "spring",
                stiffness: 200
              }}
              className="text-8xl md:text-9xl mb-6"
            >
              {badge.icon}
            </motion.div>

            {/* Parıltı efekti */}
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
              className={`absolute inset-0 bg-gradient-to-br ${badge.gradient} opacity-30 blur-3xl rounded-full -z-10`}
              style={{ top: '20%', left: '20%', width: '60%', height: '60%' }}
            />

            {/* Başlık */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl md:text-3xl font-extrabold text-white mb-3"
            >
              Yeni Rozet Kazandın! 🎉
            </motion.h2>

            {/* Rozet Adı */}
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className={`text-xl md:text-2xl font-bold mb-4 bg-gradient-to-r ${badge.gradient} bg-clip-text text-transparent`}
            >
              {badge.name}
            </motion.h3>

            {/* Açıklama */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-purple-100 text-base md:text-lg leading-relaxed mb-6"
            >
              {badge.description}
            </motion.p>

            {/* Nadirlik Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className={`inline-block px-4 py-2 rounded-full text-xs font-bold mb-6 ${
                badge.rarity === 'legendary' 
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900'
                  : badge.rarity === 'epic'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                  : badge.rarity === 'rare'
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white'
                  : 'bg-white/20 text-white'
              }`}
            >
              {badge.rarity === 'legendary' ? '✨ EFSANEVİ' : 
               badge.rarity === 'epic' ? '💎 EPİK' :
               badge.rarity === 'rare' ? '⭐ NADİR' : '📜 YAYGIN'}
            </motion.div>

            {/* Kapatma butonu */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              onClick={onClose}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full bg-gradient-to-r ${badge.gradient} text-white font-bold py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all`}
            >
              Harika! 🎯
            </motion.button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}


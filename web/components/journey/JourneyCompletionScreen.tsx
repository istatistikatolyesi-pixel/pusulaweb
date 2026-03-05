'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ConfettiEffect } from '@/components/Confetti';
import { Heart, Briefcase, Sparkles, Brain, Users, Baby, Moon, Gamepad2, BookOpen, HeartHandshake, Target, Compass, Star } from 'lucide-react';

interface JourneyCompletionScreenProps {
  variant?: 'pusula' | 'kids';
  onClose: () => void;
}

const CATEGORY_ICONS_PUSULA = [Heart, Briefcase, Sparkles, Brain, Users, Baby];
const CATEGORY_ICONS_KIDS = [Moon, Gamepad2, BookOpen, HeartHandshake, Target];

export default function JourneyCompletionScreen({
  variant = 'pusula',
  onClose,
}: JourneyCompletionScreenProps) {
  const router = useRouter();
  const [phase, setPhase] = useState(0); // 0=yıldızlar, 1=pusula, 2=text, 3=ikonlar, 4=butonlar
  const isKids = variant === 'kids';
  const categoryIcons = isKids ? CATEGORY_ICONS_KIDS : CATEGORY_ICONS_PUSULA;

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1000),   // Pusula ikonu
      setTimeout(() => setPhase(2), 3000),   // Yazılar
      setTimeout(() => setPhase(3), 5000),   // Kategori ikonları
      setTimeout(() => setPhase(4), 7000),   // Butonlar
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      >
        {/* Karanlık arka plan */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-b from-gray-900 via-indigo-950 to-gray-900"
        />

        {/* Yıldız parçacıkları */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0.5, 1], scale: [0, 1, 0.8, 1] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        {/* Konfeti */}
        {phase >= 2 && (
          <ConfettiEffect
            active={true}
            recycle={true}
            duration={15000}
            colors={['#FFD700', '#FFA500', '#FFEC8B', '#DAA520', '#F0E68C', '#FFE4B5', '#A78BFA', '#7C3AED']}
          />
        )}

        {/* İçerik */}
        <div className="relative z-10 text-center px-6 max-w-md">
          {/* Büyük Pusula İkonu */}
          {phase >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.3 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: [0, 360],
              }}
              transition={{
                opacity: { duration: 0.8 },
                y: { duration: 1.5, type: 'spring', stiffness: 60 },
                scale: { duration: 1.5, type: 'spring' },
                rotate: { duration: 2, ease: 'easeOut' },
              }}
              className="mb-6 relative inline-block"
            >
              {/* Altın glow */}
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-yellow-400/30 rounded-full blur-2xl -m-8"
              />
              <div className="relative z-10 w-24 h-24 md:w-28 md:h-28 rounded-3xl flex items-center justify-center" style={{
                background: isKids
                  ? 'linear-gradient(135deg, #FCD34D, #F59E0B)'
                  : 'linear-gradient(135deg, #A78BFA, #7C3AED)',
                boxShadow: isKids
                  ? '0 8px 40px rgba(245,158,11,0.5)'
                  : '0 8px 40px rgba(124,58,237,0.5)',
              }}>
                {isKids ? (
                  <Star size={48} className="text-white" strokeWidth={1.5} />
                ) : (
                  <Compass size={48} className="text-white" strokeWidth={1.5} />
                )}
              </div>
            </motion.div>
          )}

          {/* "YOLCULUK TAMAMLANDI" Typewriter */}
          {phase >= 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <motion.h1
                className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wider mb-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                Yolculuk Tamamlandı!
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className={`text-lg md:text-xl font-medium ${
                  isKids
                    ? 'bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-purple-300 to-violet-300 bg-clip-text text-transparent'
                }`}
              >
                {isKids ? 'Çocuğunuzu Keşfettiniz!' : 'Kendini Keşfettin!'}
              </motion.p>
            </motion.div>
          )}

          {/* Kategori İkonları Daire Halinde */}
          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center gap-3 mb-8"
            >
              {categoryIcons.map((IconComp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: i * 0.2,
                    type: 'spring',
                    stiffness: 200,
                    damping: 15,
                  }}
                  className="relative"
                >
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: 'easeInOut',
                    }}
                    className="w-12 h-12 md:w-14 md:h-14 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center shadow-lg"
                  >
                    <IconComp size={24} className="text-white/80" strokeWidth={1.5} />
                  </motion.div>
                  {/* Altın parlama */}
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="absolute inset-0 bg-yellow-400/20 rounded-xl blur-md"
                  />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Butonlar */}
          {phase >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-3"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onClose();
                  router.push('/dashboard/journey');
                }}
                className={`w-full py-4 rounded-full font-bold text-base shadow-xl transition-all ${
                  isKids
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-amber-500/30'
                    : 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-purple-500/30'
                }`}
              >
                Yolculuk Haritamı Gör
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onClose();
                  router.push('/dashboard/badges');
                }}
                className="w-full py-4 rounded-full font-bold text-base bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/15 transition-all"
              >
                Rozetlerimi Gör
              </motion.button>
              <motion.button
                onClick={onClose}
                className="text-white/50 text-sm font-medium hover:text-white/70 transition-colors mt-2"
              >
                Kapat
              </motion.button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

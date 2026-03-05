'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { X, Lock, Star, Zap, Trophy, CheckCircle } from 'lucide-react';

interface PremiumPaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  testTitle?: string;
}

const features = [
  { icon: '🧭', text: '30+ test — tüm Pusula ve Pusula Kids içeriği' },
  { icon: '📊', text: 'Geçmiş sonuçların kaydedilir, istediğin zaman bak' },
  { icon: '🏆', text: 'Rozet sistemi ve kişisel gelişim rozetleri' },
  { icon: '♾️', text: 'Ömür boyu erişim — tek seferlik ödeme' },
];

export default function PremiumPaywallModal({ isOpen, onClose, testTitle }: PremiumPaywallModalProps) {
  const router = useRouter();

  const handleUpgrade = () => {
    router.push('/checkout');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md bg-gradient-to-br from-purple-600 via-violet-600 to-purple-700 rounded-3xl p-7 shadow-2xl shadow-purple-900/50 relative overflow-hidden">
              {/* Parlak üst kenar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              {/* Saydam overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10 rounded-3xl" />

              {/* Kapat butonu */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/30 transition-all z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative z-10">
                {/* Kilit ikonu */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                  className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-5"
                >
                  <Lock className="w-8 h-8 text-white" />
                </motion.div>

                {/* Başlık */}
                <h2 className="text-2xl font-extrabold text-white text-center mb-2 drop-shadow-md">
                  Bu Test Premium
                </h2>
                {testTitle && (
                  <p className="text-white/70 text-center text-sm mb-4">
                    <span className="font-semibold text-white/90">"{testTitle}"</span> testine erişmek için Premium üyelik gerekiyor.
                  </p>
                )}

                {/* Fiyat */}
                <div className="bg-white/15 backdrop-blur rounded-2xl p-4 mb-5 text-center border border-white/20">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Star className="w-5 h-5 text-yellow-300" />
                    <span className="text-yellow-300 text-xs font-bold uppercase tracking-wider">Ömür Boyu Premium</span>
                  </div>
                  <div className="text-5xl font-extrabold text-white mb-1">₺299</div>
                  <p className="text-white/60 text-xs">Tek seferlik ödeme</p>
                </div>

                {/* Özellikler */}
                <ul className="space-y-2.5 mb-6">
                  {features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.07 }}
                      className="flex items-center gap-3"
                    >
                      <span className="text-xl flex-shrink-0">{feature.icon}</span>
                      <span className="text-white/90 text-sm leading-snug">{feature.text}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA butonlar */}
                <motion.button
                  onClick={handleUpgrade}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 font-extrabold py-3.5 rounded-2xl shadow-xl mb-3 text-base"
                >
                  <div className="flex items-center justify-center gap-2">
                    <Zap className="w-5 h-5" />
                    <span>Premium'a Geç — ₺299</span>
                  </div>
                </motion.button>

                <button
                  onClick={onClose}
                  className="w-full text-white/60 hover:text-white/90 text-sm py-2 transition-colors"
                >
                  Ücretsiz testlere dön
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

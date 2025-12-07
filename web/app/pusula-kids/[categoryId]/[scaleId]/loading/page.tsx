'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const loadingMessages = [
  { text: 'Çocuğunuzun pusulası kalibre ediliyor...', delay: 0 },
  { text: 'İç dünyasının haritası çiziliyor...', delay: 800 },
  { text: 'Sonuçlarınız hazırlanıyor...', delay: 1600 },
];

export default function PusulaKidsLoadingPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const categoryId = params?.categoryId as string;
  const scaleId = params?.scaleId as string;
  const score = searchParams?.get('score');
  const category = searchParams?.get('category');

  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // Mesajları sırayla göster
    const messageTimers = loadingMessages.map((msg, index) => {
      return setTimeout(() => {
        setCurrentMessageIndex(index);
      }, msg.delay);
    });

    // 2.5 saniye sonra tamamlan
    const completeTimer = setTimeout(() => {
      setIsComplete(true);
      
      // Sonuç sayfasına yönlendir
      setTimeout(() => {
        router.push(`/pusula-kids/${categoryId}/${scaleId}/result?score=${score}&category=${category}`);
      }, 500);
    }, 2500);

    return () => {
      messageTimers.forEach((timer) => clearTimeout(timer));
      clearTimeout(completeTimer);
    };
  }, [router, categoryId, scaleId, score, category]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-cyan-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Arka Plan Dekoratif Elementler - Pusula Kids Renkleri */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Yüklenme Kartı - Glassmorphism */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl max-w-md w-full text-center relative z-10"
      >
        {/* Pusula İkonu - Animasyonlu */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
          className="text-7xl md:text-8xl mb-6"
        >
          👶🧭
        </motion.div>

        {/* Mesajlar */}
        <AnimatePresence mode="wait">
          {loadingMessages.map((msg, index) => (
            currentMessageIndex === index && (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-lg md:text-xl text-white font-medium mb-6"
              >
                {msg.text}
              </motion.p>
            )
          ))}
        </AnimatePresence>

        {/* Loading Spinner */}
        <div className="flex justify-center mb-6">
          <motion.div
            className="relative w-16 h-16 md:w-20 md:h-20"
          >
            {/* Dış Daire */}
            <motion.div
              className="absolute inset-0 border-4 border-white/20 rounded-full"
            />
            {/* İç Daire - Dönen */}
            <motion.div
              className="absolute inset-0 border-4 border-transparent border-t-amber-400 rounded-full"
              animate={{ rotate: 360 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </motion.div>
        </div>

        {/* İlerleme Çubuğu */}
        <div className="backdrop-blur-lg bg-white/5 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: isComplete ? '100%' : '75%' }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
            className="h-full bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full"
          />
        </div>
      </motion.div>
    </div>
  );
}


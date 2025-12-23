'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { playLoadingSoundKids, playResultReadySound } from '@/lib/animations';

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
  const soundPlayedRef = useRef(false);

  useEffect(() => {
    // Sayfa yüklendiğinde loading sesini çal (Kids versiyonu - daha neşeli)
    if (!soundPlayedRef.current) {
      soundPlayedRef.current = true;
      playLoadingSoundKids();
    }

    const messageTimers = loadingMessages.map((msg, index) => {
      return setTimeout(() => {
        setCurrentMessageIndex(index);
      }, msg.delay);
    });

    const completeTimer = setTimeout(() => {
      setIsComplete(true);
      // Sonuç hazır olduğunda tamamlanma sesini çal
      playResultReadySound();
      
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
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: `radial-gradient(120% 120% at 20% 20%, #ffffff 0%, #f8f8f8 35%, #f0f0f0 70%, #e8e8e8 100%)`,
      }}
    >

      {/* Yüklenme Kartı - 3D Sarı Kutu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 rounded-3xl p-8 md:p-12 shadow-2xl shadow-amber-500/30 max-w-md w-full text-center relative z-10 overflow-hidden"
      >
        {/* Saydam overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 rounded-3xl" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        <div className="relative z-10">
          {/* Logo Animasyonlu - Pusula ikon */}
          <motion.div className="mb-8 flex justify-center">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
              className="bg-white/25 backdrop-blur-sm p-4 rounded-2xl shadow-lg"
            >
              <Image
                src="/pusula-logo.png"
                alt="Pusula Logo"
                width={100}
                height={100}
                className="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-lg"
                priority
              />
            </motion.div>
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
                  className="text-base md:text-lg text-white font-medium mb-8 drop-shadow-md"
                >
                  {msg.text}
                </motion.p>
              )
            ))}
          </AnimatePresence>

          {/* Loading Spinner */}
          <div className="flex justify-center mb-6">
            <motion.div className="relative w-14 h-14 md:w-16 md:h-16">
              <motion.div className="absolute inset-0 border-4 border-white/30 rounded-full" />
              <motion.div
                className="absolute inset-0 border-4 border-transparent border-t-white rounded-full"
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
          <div className="bg-white/25 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: isComplete ? '100%' : '75%' }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

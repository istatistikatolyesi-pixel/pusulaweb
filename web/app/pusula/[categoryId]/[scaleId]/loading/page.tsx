'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { Compass } from 'lucide-react';
import { playLoadingSound, playResultReadySound } from '@/lib/animations';

const loadingMessages = [
  { text: 'Pusulanız kalibre ediliyor...', delay: 0 },
  { text: 'İç dünyanızın haritası çiziliyor...', delay: 800 },
  { text: 'Sonuçlarınız hazırlanıyor...', delay: 1600 },
];

export default function LoadingPage() {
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
    // Sayfa yüklendiğinde loading sesini çal
    if (!soundPlayedRef.current) {
      soundPlayedRef.current = true;
      playLoadingSound();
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
        router.push(`/pusula/${categoryId}/${scaleId}/result?score=${score}&category=${category}`);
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
        background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)`,
      }}
    >

      {/* Yüklenme Kartı - 3D Mor Kutu */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-gradient-to-br from-purple-500 via-violet-500 to-purple-600 rounded-3xl p-8 md:p-12 shadow-2xl shadow-purple-500/30 max-w-md w-full text-center relative z-10 overflow-hidden"
      >
        {/* Saydam overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/10 rounded-3xl" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        <div className="relative z-10">
          {/* Pusula İkonu - Animasyonlu */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
            className="flex justify-center mb-8"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl">
              <Compass className="w-10 h-10 md:w-12 md:h-12 text-white" />
            </div>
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
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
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

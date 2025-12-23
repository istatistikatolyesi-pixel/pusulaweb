'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as pusulaKidsCategories } from '@/data/pusula-kids';
import { getCategory } from '@/data/pusula';
import { getCategory as getKidsCategory } from '@/data/pusula-kids';
import type { Category, Scale } from '@/types/quiz';

interface TestOption {
  categoryId: string;
  scaleId: string;
  title: string;
  categoryTitle: string;
  isKids: boolean;
}

export default function TestCarkiPage() {
  const router = useRouter();
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedTest, setSelectedTest] = useState<TestOption | null>(null);
  const [rotation, setRotation] = useState(0);
  const [allTests, setAllTests] = useState<TestOption[]>([]);

  useEffect(() => {
    // Tüm testleri topla
    const tests: TestOption[] = [];

    // Pusula testleri
    pusulaCategories.forEach((category) => {
      const cat = getCategory(category.id);
      if (cat && cat.scales) {
        cat.scales.forEach((scale: Scale) => {
          tests.push({
            categoryId: category.id,
            scaleId: scale.id,
            title: scale.title,
            categoryTitle: category.title,
            isKids: false,
          });
        });
      }
    });

    // Pusula Kids testleri
    pusulaKidsCategories.forEach((category) => {
      const cat = getKidsCategory(category.id);
      if (cat && cat.scales) {
        cat.scales.forEach((scale: Scale) => {
          tests.push({
            categoryId: category.id,
            scaleId: scale.id,
            title: scale.title,
            categoryTitle: category.title,
            isKids: true,
          });
        });
      }
    });

    setAllTests(tests);
  }, []);

  const handleSpin = () => {
    if (isSpinning || allTests.length === 0) return;

    setIsSpinning(true);
    setSelectedTest(null);

    // Rastgele test seç
    const randomTest = allTests[Math.floor(Math.random() * allTests.length)];

    // Çark animasyonu için rastgele dönüş
    const spinAmount = 360 * 5 + Math.random() * 360; // En az 5 tam tur + rastgele
    setRotation(prev => prev + spinAmount);

    // Animasyon bitince testi göster
    setTimeout(() => {
      setSelectedTest(randomTest);
      setIsSpinning(false);
    }, 3000);
  };

  const handleStartTest = () => {
    if (!selectedTest) return;

    if (selectedTest.isKids) {
      router.push(`/pusula-kids/${selectedTest.categoryId}/${selectedTest.scaleId}`);
    } else {
      router.push(`/pusula/${selectedTest.categoryId}/${selectedTest.scaleId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 relative overflow-hidden">
      {/* Arka Plan Dekoratif Elementler */}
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
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20"
      >
        <button
          onClick={() => router.push('/')}
          className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
        >
          <span>←</span>
          <span>Ana Sayfa</span>
        </button>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        {/* Başlık */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight"
          >
            Test Çarkı 🎰
          </motion.h1>
          <p className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto leading-relaxed">
            Hangi testi çözeceğine karar veremedin mi? Çarkı çevir ve rastgele bir test keşfet! 
            <span className="block mt-2 text-yellow-300 font-semibold">
              Belki de bugün senin için en doğru test budur! 🎯
            </span>
          </p>
        </motion.div>

        {/* Çark Alanı */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl mb-8"
        >
          {/* Çark */}
          <div className="flex flex-col items-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 mb-8">
              {/* Dönen Çark */}
              <motion.div
                animate={{ rotate: rotation }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  duration: 3
                }}
                className="w-full h-full rounded-full bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-500 shadow-2xl relative overflow-hidden border-4 border-white/30"
              >
                {/* Çark içi desen */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl md:text-8xl">🎯</div>
                </div>
                
                {/* İşaretçi */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
                  <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[30px] border-t-white drop-shadow-lg" />
                </div>

                {/* Çark üzerinde animasyonlu noktalar */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-4 h-4 bg-white/40 rounded-full"
                    style={{
                      top: '50%',
                      left: '50%',
                      transformOrigin: '0 80px',
                      transform: `rotate(${i * 45}deg) translateY(-80px)`,
                    }}
                    animate={{
                      opacity: [0.4, 1, 0.4],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </motion.div>
            </div>

            {/* Çevir Butonu */}
            <motion.button
              onClick={handleSpin}
              disabled={isSpinning}
              whileHover={!isSpinning ? { scale: 1.05 } : {}}
              whileTap={!isSpinning ? { scale: 0.95 } : {}}
              className={`px-8 md:px-12 py-4 md:py-5 rounded-full font-bold text-lg md:text-xl shadow-xl transition-all ${
                isSpinning
                  ? 'bg-white/20 text-white/50 cursor-not-allowed'
                  : 'bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 hover:shadow-2xl'
              }`}
            >
              {isSpinning ? 'Çark Dönüyor... 🎰' : 'Çarkı Çevir! 🎲'}
            </motion.button>
          </div>

          {/* Seçilen Test */}
          {selectedTest && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 text-center"
            >
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Senin Testin!
              </h3>
              <p className="text-lg md:text-xl text-yellow-300 font-semibold mb-2">
                {selectedTest.title}
              </p>
              <p className="text-sm md:text-base text-purple-200 mb-6">
                {selectedTest.categoryTitle}
                {selectedTest.isKids && ' (Pusula Kids)'}
              </p>
              <motion.button
                onClick={handleStartTest}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl"
              >
                Teste Başla 🚀
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* Açıklama */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-purple-200/70 text-sm md:text-base"
        >
          <p>
            Test çarkı, {allTests.length} farklı test arasından rastgele birini seçer.
            <br />
            Belki de bugün keşfetmen gereken şey, tam da bu testte saklı! ✨
          </p>
        </motion.div>
      </div>
    </div>
  );
}


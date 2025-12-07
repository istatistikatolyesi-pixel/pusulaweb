'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCategory, getScale } from '@/data/pusula-kids';
import type { Scale, Question } from '@/types/quiz';
import { AnimatedIcon, testIcons, pusulaKidsCategoryIcons } from '@/lib/icons';

interface Answer {
  questionIndex: number;
  selectedOption: 'A' | 'B' | 'C';
  score: number;
}

export default function PusulaKidsQuizPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params?.categoryId as string;
  const scaleId = params?.scaleId as string;

  const [scale, setScale] = useState<Scale | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (categoryId && scaleId) {
      const scaleData = getScale(categoryId, scaleId);
      if (scaleData) {
        setScale(scaleData);
      } else {
        router.push(`/pusula-kids/${categoryId}`);
      }
      setLoading(false);
    }
  }, [categoryId, scaleId, router]);

  // Soru değiştiğinde, o sorunun cevabını kontrol et
  useEffect(() => {
    if (scale && currentQuestionIndex >= 0) {
      const existingAnswer = answers.find((a) => a.questionIndex === currentQuestionIndex);
      setSelectedOption(existingAnswer?.selectedOption || null);
    }
  }, [currentQuestionIndex, scale, answers]);

  const handleOptionSelect = (option: 'A' | 'B' | 'C') => {
    if (!scale || isTransitioning) return;

    const currentQuestion = scale.questions[currentQuestionIndex];
    const score = currentQuestion.scores[option];

    setSelectedOption(option);
    setIsTransitioning(true);

    // Cevabı kaydet
    const newAnswer: Answer = {
      questionIndex: currentQuestionIndex,
      selectedOption: option,
      score: score,
    };

    setAnswers((prev) => {
      const updated = [...prev];
      const existingIndex = updated.findIndex((a) => a.questionIndex === currentQuestionIndex);
      if (existingIndex >= 0) {
        updated[existingIndex] = newAnswer;
      } else {
        updated.push(newAnswer);
      }
      return updated;
    });

    // Son soru değilse, 500ms sonra bir sonraki soruya geç
    setTimeout(() => {
      if (currentQuestionIndex < scale.questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedOption(null);
        setIsTransitioning(false);
      } else {
        // Son soruda, butonu göstermek için transition'i bitir
        setIsTransitioning(false);
      }
    }, 500);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0 && !isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        const prevIndex = currentQuestionIndex - 1;
        setCurrentQuestionIndex(prevIndex);
        // Önceki sorunun cevabını göster
        const prevAnswer = answers.find((a) => a.questionIndex === prevIndex);
        setSelectedOption(prevAnswer?.selectedOption || null);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleShowResults = () => {
    if (!scale) return;

    // Toplam puanı hesapla
    const totalScore = answers.reduce((sum, answer) => sum + answer.score, 0);

    // Sonuç kategorisini belirle
    let resultCategory: 'high' | 'medium' | 'low' = 'low';
    if (totalScore >= scale.pointRanges.high) {
      resultCategory = 'high';
    } else if (totalScore >= scale.pointRanges.medium) {
      resultCategory = 'medium';
    }

    // Sonuç sayfasına yönlendir (loading sayfası üzerinden)
    router.push(`/pusula-kids/${categoryId}/${scaleId}/loading?score=${totalScore}&category=${resultCategory}`);
  };

  if (loading || !scale) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-cyan-800 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full"
        />
      </div>
    );
  }

  const currentQuestion = scale.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / scale.questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === scale.questions.length - 1;
  
  // Son soru cevaplandığında ve tüm sorular cevaplanmışsa butonu göster
  const currentAnswer = answers.find((a) => a.questionIndex === currentQuestionIndex);
  const allQuestionsAnswered = answers.length === scale.questions.length;
  const showResultsButton = isLastQuestion && currentAnswer !== undefined && allQuestionsAnswered;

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
          className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl"
        />
      </div>

      {/* Header - Glassmorphism */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/10 border-b border-white/20"
      >
        <button
          onClick={() => router.push(`/pusula-kids/${categoryId}`)}
          className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
          aria-label="Geri dön"
        >
          <motion.span
            animate={{ x: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            ←
          </motion.span>
          <span>Geri</span>
        </button>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-8 max-w-4xl">
        {/* Başlık ve İkon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 md:mb-8"
        >
          {/* Test İkonu */}
          <div className="flex justify-center mb-4">
            {(() => {
              const testIconData = testIcons[scaleId] || { 
                icon: '📊', 
                colors: ['#6366F1', '#8B5CF6'] 
              };
              const categoryIconData = pusulaKidsCategoryIcons[categoryId] || { gradient: 'from-indigo-500 to-blue-500' };
              return (
                <AnimatedIcon
                  icon={testIconData.icon}
                  colors={testIconData.colors}
                  gradient={categoryIconData.gradient}
                  size="md"
                />
              );
            })()}
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 px-4">
            {scale.title}
          </h1>
          <p className="text-sm md:text-base text-blue-100/80">
            Soru {currentQuestionIndex + 1} / {scale.questions.length}
          </p>
        </motion.div>

        {/* İlerleme Çubuğu - Oyunlaştırılmış */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 md:mb-8"
        >
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-full h-3 md:h-4 overflow-hidden shadow-lg">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 rounded-full shadow-lg"
            />
          </div>
          <p className="text-xs md:text-sm text-blue-100/70 text-center mt-2">
            %{Math.round(progress)} tamamlandı
          </p>
        </motion.div>

        {/* Soru Kartı - Glassmorphism */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 shadow-2xl mb-6"
          >
            {/* Soru */}
            <h2 className="text-lg md:text-xl font-bold text-white mb-6 md:mb-8 leading-relaxed">
              {currentQuestion.text}
            </h2>

            {/* Seçenekler */}
            <div className="space-y-3 md:space-y-4">
              {(['A', 'B', 'C'] as const).map((option) => {
                const isSelected = selectedOption === option;
                const optionText = currentQuestion.options[option];

                return (
                  <motion.button
                    key={option}
                    onClick={() => handleOptionSelect(option)}
                    disabled={isTransitioning || isSelected}
                    whileHover={!isSelected && !isTransitioning ? { scale: 1.02, x: 5 } : {}}
                    whileTap={!isSelected ? { scale: 0.98 } : {}}
                    className={`w-full text-left backdrop-blur-lg rounded-xl p-4 md:p-5 border-2 transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-amber-400/30 to-yellow-400/30 border-amber-300 shadow-lg'
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-white/30'
                    } ${isTransitioning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-start gap-3 md:gap-4">
                      <div
                        className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base ${
                          isSelected
                            ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-gray-900'
                            : 'bg-white/20 text-white'
                        }`}
                      >
                        {option}
                      </div>
                      <p className="flex-1 text-white text-sm md:text-base leading-relaxed">
                        {optionText}
                      </p>
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-amber-400 text-xl"
                        >
                          ✓
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigasyon Butonları */}
        <div className="flex justify-between items-center gap-4">
          <motion.button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0 || isTransitioning}
            whileHover={currentQuestionIndex > 0 ? { x: -5 } : {}}
            whileTap={currentQuestionIndex > 0 ? { scale: 0.95 } : {}}
            className={`px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-all ${
              currentQuestionIndex === 0 || isTransitioning
                ? 'bg-white/5 text-white/30 cursor-not-allowed'
                : 'backdrop-blur-xl bg-white/10 border border-white/20 text-white hover:bg-white/15'
            }`}
          >
            ← Geri
          </motion.button>

          {showResultsButton && (
            <motion.button
              onClick={handleShowResults}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-amber-400 to-yellow-400 text-gray-900 font-bold rounded-full shadow-xl hover:shadow-2xl text-sm md:text-base"
            >
              Sonuçları Gör 🎯
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}


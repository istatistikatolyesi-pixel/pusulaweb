'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getScale, categories } from '@/data/pusula';
import type { Scale, Question } from '@/types/quiz';
import { ConfettiEffect } from '@/components/Confetti';
import { playSuccessSound, playClickSound } from '@/lib/animations';
import { ArrowLeft, ChevronLeft, CheckCircle, Target } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { checkPremiumStatus, requiresPremium } from '@/lib/premium';
import PremiumPaywallModal from '@/components/PremiumPaywallModal';

interface Answer {
  questionIndex: number;
  selectedOption: 'A' | 'B' | 'C';
  score: number;
}

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const categoryId = params?.categoryId as string;
  const scaleId = params?.scaleId as string;
  const { user, isLoaded } = useUser();

  const [scale, setScale] = useState<Scale | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    if (categoryId && scaleId) {
      const scaleData = getScale(categoryId, scaleId);
      if (scaleData) {
        setScale(scaleData);
      } else {
        router.push(`/pusula/${categoryId}`);
      }
      setLoading(false);
    }
  }, [categoryId, scaleId, router]);

  // Premium kontrolü
  useEffect(() => {
    if (!isLoaded || !categoryId || !scaleId) return;

    const testRequiresPremium = requiresPremium(categoryId, scaleId, categories as Array<{ id: string; scales?: Array<{ id: string }> }>);
    if (!testRequiresPremium) return;

    if (!user) {
      // Giriş yapılmamış + premium test → paywall göster
      setShowPaywall(true);
      return;
    }

    // Giriş yapılmış → premium durumunu kontrol et
    checkPremiumStatus(user.id).then((isPremium) => {
      if (!isPremium) setShowPaywall(true);
    });
  }, [isLoaded, user, categoryId, scaleId]);

  useEffect(() => {
    if (scale && currentQuestionIndex >= 0) {
      const existingAnswer = answers.find((a) => a.questionIndex === currentQuestionIndex);
      setSelectedOption(existingAnswer?.selectedOption || null);
    }
  }, [currentQuestionIndex, scale, answers]);

  const handleOptionSelect = (option: 'A' | 'B' | 'C') => {
    if (!scale || isTransitioning) return;

    playClickSound();

    const currentQuestion = scale.questions[currentQuestionIndex];
    const score = currentQuestion.scores[option];

    setSelectedOption(option);
    setIsTransitioning(true);

    setTimeout(() => {
      playSuccessSound();
    }, 100);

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

    setTimeout(() => {
      if (currentQuestionIndex < scale.questions.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedOption(null);
        setIsTransitioning(false);
      } else {
        setShowConfetti(true);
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
        const prevAnswer = answers.find((a) => a.questionIndex === prevIndex);
        setSelectedOption(prevAnswer?.selectedOption || null);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleShowResults = () => {
    if (!scale) return;

    const totalScore = answers.reduce((sum, answer) => sum + answer.score, 0);

    let resultCategory: 'high' | 'medium' | 'low' = 'low';
    if (totalScore >= scale.pointRanges.high) {
      resultCategory = 'high';
    } else if (totalScore >= scale.pointRanges.medium) {
      resultCategory = 'medium';
    }

    router.push(`/pusula/${categoryId}/${scaleId}/loading?score=${totalScore}&category=${resultCategory}`);
  };

  if (loading || !scale) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)` }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-gray-200 border-t-purple-600 rounded-full"
        />
      </div>
    );
  }

  const currentQuestion = scale.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / scale.questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === scale.questions.length - 1;
  
  const currentAnswer = answers.find((a) => a.questionIndex === currentQuestionIndex);
  const allQuestionsAnswered = answers.length === scale.questions.length;
  const showResultsButton = isLastQuestion && currentAnswer !== undefined && allQuestionsAnswered;

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at center, #ffffff 0%, #fafafa 30%, #f5f5f5 60%, #ebebeb 100%)`,
      }}
    >
      {/* Premium Paywall */}
      <PremiumPaywallModal
        isOpen={showPaywall}
        onClose={() => {
          setShowPaywall(false);
          router.push(`/pusula/${categoryId}`);
        }}
        testTitle={scale?.title}
      />

      {/* Konfeti */}
      <ConfettiEffect active={showConfetti} recycle={false} duration={3000} />

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/70 border-b border-gray-200/50"
      >
        <motion.button
          onClick={() => router.push(`/pusula/${categoryId}`)}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.98 }}
          className="text-gray-600 hover:text-purple-600 transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Geri</span>
        </motion.button>
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-8 max-w-4xl">
        {/* Başlık */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 md:mb-8"
        >
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 px-4">
            {scale.title}
          </h1>
          <p className="text-sm text-gray-500">
            Soru {currentQuestionIndex + 1} / {scale.questions.length}
          </p>
        </motion.div>

        {/* İlerleme Çubuğu */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 md:mb-8"
        >
          <div className="bg-purple-100 rounded-full h-3 overflow-hidden shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full"
            />
          </div>
          <p className="text-xs text-gray-400 text-center mt-2">
            %{Math.round(progress)} tamamlandı
          </p>
        </motion.div>

        {/* Soru Kartı - 3D Mor Kutu */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="bg-gradient-to-br from-purple-500 via-violet-500 to-purple-600 rounded-2xl p-6 md:p-8 shadow-2xl shadow-purple-500/30 mb-6 relative overflow-hidden"
          >
            {/* Saydam overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/10 rounded-2xl" />
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            
            <div className="relative z-10">
              {/* Soru */}
              <h2 className="text-base md:text-lg font-semibold text-white mb-6 md:mb-8 leading-relaxed drop-shadow-md">
                {currentQuestion.text}
              </h2>

              {/* Seçenekler */}
              <div className="space-y-3">
                {(['A', 'B', 'C'] as const).map((option) => {
                  const isSelected = selectedOption === option;
                  const optionText = currentQuestion.options[option];

                  return (
                    <motion.button
                      key={option}
                      onClick={() => handleOptionSelect(option)}
                      disabled={isTransitioning || isSelected}
                      whileHover={!isSelected && !isTransitioning ? { scale: 1.01, x: 4 } : {}}
                      whileTap={!isSelected ? { scale: 0.99 } : {}}
                      className={`w-full text-left rounded-xl p-4 border-2 transition-all ${
                        isSelected
                          ? 'bg-white text-purple-600 border-white shadow-lg'
                          : 'bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20 hover:border-white/50'
                      } ${isTransitioning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                            isSelected
                              ? 'bg-purple-100 text-purple-600'
                              : 'bg-white/20 text-white'
                          }`}
                        >
                          {option}
                        </div>
                        <p className={`flex-1 text-sm md:text-base leading-relaxed pt-1 ${
                          isSelected ? 'text-purple-700' : 'text-white/95'
                        }`}>
                          {optionText}
                        </p>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex-shrink-0"
                          >
                            <CheckCircle className="w-5 h-5 text-purple-500" />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigasyon Butonları */}
        <div className="flex justify-between items-center gap-4">
          <motion.button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0 || isTransitioning}
            whileHover={currentQuestionIndex > 0 ? { x: -4 } : {}}
            whileTap={currentQuestionIndex > 0 ? { scale: 0.98 } : {}}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all ${
              currentQuestionIndex === 0 || isTransitioning
                ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                : 'bg-white text-gray-600 hover:text-purple-600 shadow-lg hover:shadow-xl border border-gray-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Geri</span>
          </motion.button>

          {showResultsButton && (
            <motion.button
              onClick={handleShowResults}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white font-bold rounded-xl shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all text-sm md:text-base"
            >
              <Target className="w-4 h-4" />
              <span>Sonuçları Gör</span>
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}

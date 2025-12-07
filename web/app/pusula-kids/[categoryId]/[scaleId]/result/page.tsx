'use client';

import { motion } from 'framer-motion';
import { useRouter, useParams, useSearchParams } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { useUser } from '@clerk/nextjs';
import { getCategory, getScale } from '@/data/pusula-kids';
import type { Scale, ScaleResult } from '@/types/quiz';
import html2canvas from 'html2canvas';

export default function PusulaKidsResultPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const { user, isLoaded } = useUser();
  const categoryId = params?.categoryId as string;
  const scaleId = params?.scaleId as string;
  const scoreParam = searchParams?.get('score');
  const categoryParam = searchParams?.get('category');

  const [scale, setScale] = useState<Scale | null>(null);
  const [result, setResult] = useState<ScaleResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [resultSaved, setResultSaved] = useState(false);
  const resultCardRef = useRef<HTMLDivElement>(null);

  const totalScore = scoreParam ? parseInt(scoreParam, 10) : 0;
  const resultCategory = (categoryParam as 'high' | 'medium' | 'low') || 'low';

  useEffect(() => {
    if (categoryId && scaleId) {
      const scaleData = getScale(categoryId, scaleId);
      if (scaleData) {
        setScale(scaleData);
        setResult(scaleData.results[resultCategory]);
      } else {
        router.push(`/pusula-kids/${categoryId}`);
      }
      setLoading(false);
    }
  }, [categoryId, scaleId, resultCategory, router]);

  // Kullanıcı giriş yaptıysa sonucu kaydet
  useEffect(() => {
    if (isLoaded && user && scale && result && !resultSaved) {
      saveResultToDatabase();
    }
  }, [isLoaded, user, scale, result, resultSaved]);

  const saveResultToDatabase = async () => {
    if (!user || !scale || !result) return;

    try {
      const response = await fetch('/api/test/save-result', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          categoryId,
          scaleId,
          totalScore,
          resultCategory,
          resultTitle: result.title,
          resultContent: result.content,
        }),
      });

      if (response.ok) {
        setResultSaved(true);
      }
    } catch (error) {
      console.error('Error saving result:', error);
    }
  };

  const handleShare = async () => {
    if (!result || !scale) return;

    const shareText = `Pusula Kids Sonucum: ${result.title}\n\n${scale.title} değerlendirmesinden aldığımız sonuç: ${result.title}`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Pusula Kids Sonucum',
          text: shareText,
          url: shareUrl,
        });
      } catch (err) {
        console.log('Paylaşım iptal edildi');
      }
    } else {
      // Fallback: URL'yi kopyala
      await navigator.clipboard.writeText(shareUrl);
      alert('Sonuç linki kopyalandı!');
    }
  };

  const handleDownload = async () => {
    if (!resultCardRef.current || isDownloading) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(resultCardRef.current, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
      });

      const link = document.createElement('a');
      link.download = `pusula-kids-sonuc-${scale?.title.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      setIsDownloading(false);
    } catch (error) {
      console.error('İndirme hatası:', error);
      setIsDownloading(false);
    }
  };

  // Puan yüzdesini hesapla (maksimum puan: 10 soru x 3 puan = 30)
  const maxScore = scale ? scale.questions.length * 3 : 30;
  const scorePercentage = (totalScore / maxScore) * 100;

  if (loading || !scale || !result) {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-blue-700 to-cyan-800 relative overflow-hidden py-8 md:py-12 px-4">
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

      <div className="relative z-10 container mx-auto max-w-4xl">
        {/* Header - Glassmorphism */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-0 z-50 mb-6 p-4 md:p-6 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl"
        >
          <div className="flex justify-between items-center">
            <button
              onClick={() => router.push(`/pusula-kids/${categoryId}`)}
              className="text-white/90 hover:text-white transition-colors flex items-center gap-2 text-sm md:text-base font-medium"
            >
              <span>←</span>
              <span>Kategoriler</span>
            </button>
            <div className="text-white/70 text-xs md:text-sm">
              {scale.title}
            </div>
          </div>
        </motion.header>

        {/* Sonuç Kartı - İndirilebilir */}
        <motion.div
          ref={resultCardRef}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-6 md:p-10 shadow-2xl mb-6 relative overflow-hidden"
        >
          {/* Dekoratif Gradient Arka Plan - Pusula Kids Renkleri */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-blue-500/20 to-emerald-500/20 rounded-3xl" />

          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-block bg-gradient-to-r from-amber-400 to-yellow-400 text-gray-900 text-xs font-bold px-4 py-2 rounded-full mb-6">
              PUSULA KIDS SONUCU
            </div>

            {/* Başlık */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
            >
              {result.title}
            </motion.h1>

            {/* Puan Göstergesi - Dairesel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="flex flex-col items-center mb-8"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4">
                <svg className="transform -rotate-90 w-full h-full">
                  {/* Arka Daire */}
                  <circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                  />
                  {/* İlerleme Dairesi */}
                  <motion.circle
                    cx="50%"
                    cy="50%"
                    r="45%"
                    fill="none"
                    stroke="url(#gradient-kids)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - scorePercentage / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient-kids" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#FCD34D" />
                    </linearGradient>
                  </defs>
                </svg>
                {/* Ortadaki Puan */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-white">
                      {totalScore}
                    </div>
                    <div className="text-xs md:text-sm text-white/70">
                      / {maxScore}
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm md:text-base text-blue-100/80">
                Puan: {totalScore} / {maxScore}
              </p>
            </motion.div>

            {/* Genel Değerlendirme */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8"
            >
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
                Genel Değerlendirme
              </h2>
              <div className="backdrop-blur-lg bg-white/5 rounded-2xl p-5 md:p-6 border border-white/10">
                <p className="text-base md:text-lg text-blue-100 leading-relaxed whitespace-pre-line">
                  {result.content}
                </p>
              </div>
            </motion.div>

            {/* Paylaş ve İndir Butonları */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-bold rounded-full shadow-xl hover:shadow-2xl text-sm md:text-base"
              >
                📱 Paylaş
              </motion.button>
              <motion.button
                onClick={handleDownload}
                disabled={isDownloading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 md:px-8 py-3 md:py-4 font-bold rounded-full shadow-xl hover:shadow-2xl text-sm md:text-base ${
                  isDownloading
                    ? 'bg-white/10 text-white/50 cursor-not-allowed'
                    : 'backdrop-blur-xl bg-white/10 border border-white/20 text-white hover:bg-white/15'
                }`}
              >
                {isDownloading ? 'İndiriliyor...' : '📥 Görseli İndir'}
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Alt Bilgi */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-blue-200/70 text-xs md:text-sm"
        >
          <p>© {new Date().getFullYear()} Pusula Kids by İstatistik Atölyesi. Tüm Hakları Saklıdır.</p>
        </motion.footer>
      </div>
    </div>
  );
}


'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState, useCallback } from 'react';
import { useUser } from '@clerk/nextjs';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useUser();
  const token = searchParams.get('token');
  const status = searchParams.get('status');
  const [loading, setLoading] = useState(true);
  const [pollCount, setPollCount] = useState(0);
  const [premiumConfirmed, setPremiumConfirmed] = useState(false);

  // Premium durumunu DB'den doğrula (polling)
  const checkPremiumStatus = useCallback(async () => {
    if (!user?.id) return false;
    try {
      const res = await fetch(`/api/user/profile?userId=${user.id}`);
      const data = await res.json();
      return data.success && data.profile?.is_premium === true;
    } catch {
      return false;
    }
  }, [user?.id]);

  useEffect(() => {
    if (!token || status !== 'success') {
      router.push('/dashboard');
      return;
    }

    // Webhook'un DB'yi güncellemesini bekle — polling ile doğrula
    const pollInterval = setInterval(async () => {
      setPollCount((prev) => prev + 1);
      const isPremium = await checkPremiumStatus();

      if (isPremium) {
        clearInterval(pollInterval);
        setPremiumConfirmed(true);
        setLoading(false);
      }
    }, 2000); // Her 2 saniyede bir kontrol et

    // Maksimum 60 saniye bekle (webhook gecikebilir), sonra yine de göster
    const maxWaitTimeout = setTimeout(() => {
      clearInterval(pollInterval);
      setLoading(false);
    }, 60000);

    return () => {
      clearInterval(pollInterval);
      clearTimeout(maxWaitTimeout);
    };
  }, [token, status, router, checkPremiumStatus]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full mx-auto mb-4"
          />
          <p className="text-white/70 text-sm">
            Ödemeniz doğrulanıyor{pollCount > 2 ? '...' : '.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, rgba(168,85,247,0.3), rgba(99,102,241,0.2))',
            border: '1.5px solid rgba(255,255,255,0.2)',
          }}
        >
          {premiumConfirmed ? (
            <CheckCircle2 size={40} className="text-green-400" strokeWidth={2} />
          ) : (
            <Sparkles size={40} className="text-yellow-300" strokeWidth={2} />
          )}
        </motion.div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          {premiumConfirmed ? 'Premium Aktif!' : 'Ödeme Alındı!'}
        </h1>
        <p className="text-purple-100 mb-6 text-lg">
          {premiumConfirmed
            ? 'Artık tüm testlere erişiminiz var. Keşfetme yolculuğunuza başlayabilirsiniz!'
            : 'Ödemeniz alındı ve işleniyor. Premium erişiminiz kısa süre içinde aktif olacak.'}
        </p>
        <div className="space-y-3">
          <Link
            href="/dashboard"
            className="block w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 px-8 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all"
          >
            Dashboard&apos;a Git
          </Link>
          <Link
            href="/pusula"
            className="block w-full backdrop-blur-xl bg-white/10 border border-white/20 text-white font-bold py-4 px-8 rounded-full hover:bg-white/15 transition-all"
          >
            Testleri Keşfet
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

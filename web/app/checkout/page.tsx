'use client';

import { useUser } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { formatPrice } from '@/lib/utils';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function CheckoutPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (isLoaded) {
      if (!user) {
        router.push('/sign-in?redirect=/checkout');
        return;
      }
      loadProfile();
    }
  }, [isLoaded, user, router]);

  const loadProfile = async () => {
    if (!user) return;

    try {
      const response = await fetch(`/api/user/profile?userId=${user.id}`);
      const data = await response.json();
      
      if (data.success) {
        setProfile(data.profile);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const handleCheckout = async () => {
    if (!user || !isLoaded) return;

    setLoading(true);

    try {
      // Checkout session oluştur
      const response = await fetch('/api/checkout/create-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
        }),
      });

      const { sessionId, error } = await response.json();

      if (error) {
        alert('Ödeme işlemi başlatılamadı: ' + error);
        setLoading(false);
        return;
      }

      // Stripe Checkout'a yönlendir
      const stripe = await stripePromise;
      if (stripe) {
        const { error: stripeError } = await (stripe as any).redirectToCheckout({
          sessionId,
        });

        if (stripeError) {
          alert('Yönlendirme hatası: ' + stripeError.message);
          setLoading(false);
        }
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Bir hata oluştu. Lütfen tekrar deneyin.');
      setLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full"
        />
      </div>
    );
  }

  if (profile?.is_premium) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 md:p-12 text-center max-w-md"
        >
          <div className="text-6xl mb-4">⭐</div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Zaten Premium Üyesisiniz!
          </h1>
          <p className="text-purple-100 mb-6">
            Tüm testlere erişiminiz mevcut. Ömür boyu premium üyeliğinizin keyfini çıkarın!
          </p>
          <Link
            href="/dashboard"
            className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-6 py-3 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all"
          >
            Dashboard'a Git →
          </Link>
        </motion.div>
      </div>
    );
  }

  const premiumPrice = parseInt(process.env.NEXT_PUBLIC_PREMIUM_PRICE_TR || '29900', 10);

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

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 text-center"
        >
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors text-sm mb-4">
            <span>←</span>
            <span>Dashboard'a Dön</span>
          </Link>
        </motion.header>

        {/* Premium Paket Kartı */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl"
        >
          {/* Badge */}
          <div className="text-center mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 text-xs font-bold px-4 py-2 rounded-full">
              ⭐ ÖMÜR BOYU PREMIUM
            </span>
          </div>

          {/* Başlık */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-4">
            Pusula Premium'a Geç
          </h1>
          <p className="text-purple-100 text-center mb-8 text-lg">
            Tüm testlere sınırsız erişim, ömür boyu kullanım
          </p>

          {/* Fiyat */}
          <div className="text-center mb-8">
            <div className="text-5xl md:text-6xl font-bold text-white mb-2">
              {formatPrice(premiumPrice, 'TRY')}
            </div>
            <p className="text-purple-200">Tek seferlik ödeme</p>
          </div>

          {/* Özellikler */}
          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Tüm Testlere Erişim</h3>
                <p className="text-purple-100 text-sm">Pusula ve Pusula Kids'teki tüm testleri çöz</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Ömür Boyu Kullanım</h3>
                <p className="text-purple-100 text-sm">Tek seferlik ödeme, sonsuz erişim</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Geçmiş Sonuçlarınız</h3>
                <p className="text-purple-100 text-sm">Tüm test sonuçlarınızı görüntüleyin ve karşılaştırın</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Sınırsız Kullanım</h3>
                <p className="text-purple-100 text-sm">İstediğiniz kadar test çözün</p>
              </div>
            </div>
          </div>

          {/* Ödeme Butonu */}
          <motion.button
            onClick={handleCheckout}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 font-bold py-4 px-8 rounded-full text-lg shadow-xl hover:shadow-2xl transition-all ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Yönlendiriliyor...' : `Premium'a Geç - ${formatPrice(premiumPrice, 'TRY')}`}
          </motion.button>

          <p className="text-center text-purple-200/70 text-sm mt-6">
            Güvenli ödeme ile Stripe üzerinden işlem yapılır
          </p>
        </motion.div>

        {/* Güvenlik Bilgisi */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center"
        >
          <p className="text-purple-200/70 text-sm">
            🔒 SSL ile korumalı | 💳 Güvenli ödeme | ✅ 7/24 destek
          </p>
        </motion.div>
      </div>
    </div>
  );
}


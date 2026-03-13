'use client';

import { useUser } from '@clerk/nextjs';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { formatPrice } from '@/lib/utils';
import { Check, Lock, Shield, Zap, Trophy, Repeat, BarChart3 } from 'lucide-react';

const FREE_FEATURES = [
  '1 test / kategori (6 test toplam)',
  'Temel sonuç özeti',
  'Pusula ana bölümü',
];

const PREMIUM_FEATURES = [
  { icon: '🧭', title: '30+ test — tüm Pusula içeriği', desc: 'Pusula ve Pusula Kids\'teki her değerlendirme' },
  { icon: '📊', title: 'Geçmiş sonuçların kaydedilir', desc: 'Tüm testlerini istediğin zaman tekrar gör' },
  { icon: '🏆', title: 'Rozet sistemi & kişisel gelişim', desc: 'Kilometre taşlarını kutla, ilerleni takip et' },
  { icon: '♾️', title: 'Ömür boyu erişim', desc: 'Tek ödeme, sonsuza kadar — aylık abonelik yok' },
];

export default function CheckoutPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<{ is_premium?: boolean } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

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
      const res = await fetch(`/api/user/profile?userId=${user.id}`);
      const data = await res.json();
      if (data.success) setProfile(data.profile);
    } catch (error) {
      console.error('Profile fetch error:', error);
    }
  };

  const [showPaymentForm, setShowPaymentForm] = useState(false);

  const handleCheckout = async () => {
    if (!user || !isLoaded) return;
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/checkout/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      });

      const data = await res.json();

      if (data.error || !data.checkoutFormContent) {
        setErrorMsg(data.error ?? 'Ödeme formu oluşturulamadı. Lütfen tekrar deneyin.');
        setLoading(false);
        return;
      }

      // iyzico checkout form HTML'ini bir div'e yerleştir
      setShowPaymentForm(true);
      setTimeout(() => {
        const container = document.getElementById('iyzico-checkout-form');
        if (container) {
          container.innerHTML = data.checkoutFormContent;
          // iyzico'nun script'lerini çalıştır
          const scripts = container.querySelectorAll('script');
          scripts.forEach((oldScript) => {
            const newScript = document.createElement('script');
            if (oldScript.src) {
              newScript.src = oldScript.src;
            } else {
              newScript.textContent = oldScript.textContent;
            }
            oldScript.parentNode?.replaceChild(newScript, oldScript);
          });
        }
        setLoading(false);
      }, 100);
    } catch (error) {
      console.error('Checkout error:', error);
      setErrorMsg('Bir hata oluştu. Lütfen tekrar deneyin.');
      setLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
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
            className="inline-block bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 font-bold px-6 py-3 rounded-full hover:from-yellow-500 hover:to-amber-500 transition-all shadow-lg"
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
      {/* Arka Plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 80, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, -40, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-10 md:py-16 max-w-5xl">
        {/* Geri Butonu */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm"
          >
            <span>←</span>
            <span>Dashboard'a Dön</span>
          </Link>
        </motion.div>

        {/* Başlık */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/30 text-yellow-300 text-xs font-bold px-4 py-2 rounded-full mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>ÖMÜR BOYU PREMIUM — TEK ÖDEMELİ</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Kendini Tanıma Yolculuğunun<br />
            <span className="bg-gradient-to-r from-yellow-300 to-amber-300 bg-clip-text text-transparent">
              Tüm Kapılarını Aç
            </span>
          </h1>
          <p className="text-purple-100 text-lg max-w-2xl mx-auto">
            30+ bilimsel test, rozet sistemi ve sınırsız geçmiş sonuçlara — tek seferlik ödemeyle ömür boyu erişim.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Sol: Ücretsiz vs Premium Karşılaştırma */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            {/* Ücretsiz Kart */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5">
              <h3 className="text-white/70 font-bold text-sm uppercase tracking-wider mb-4">Ücretsiz</h3>
              <ul className="space-y-2">
                {FREE_FEATURES.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-purple-200/70 text-sm">
                    <div className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium Kart */}
            <div className="backdrop-blur-xl bg-white/10 border border-yellow-400/30 rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent" />
              <h3 className="text-yellow-300 font-bold text-sm uppercase tracking-wider mb-4">Premium ⭐</h3>
              <ul className="space-y-3">
                {PREMIUM_FEATURES.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-xl flex-shrink-0">{f.icon}</span>
                    <div>
                      <p className="text-white font-semibold text-sm">{f.title}</p>
                      <p className="text-purple-200/70 text-xs mt-0.5">{f.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Güven Unsurları */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Shield, label: 'SSL Güvenli Ödeme' },
                { icon: Lock, label: 'Veri Gizliliği' },
                { icon: Repeat, label: '30 Gün İade' },
              ].map(({ icon: Icon, label }, i) => (
                <div key={i} className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                  <Icon className="w-5 h-5 text-purple-200 mx-auto mb-1.5" />
                  <p className="text-purple-200/80 text-xs font-medium leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Sağ: Ödeme Kartı */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-7 md:p-8 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent" />

            {/* Fiyat */}
            <div className="text-center mb-7">
              <p className="text-purple-200 text-sm mb-2">Ömür Boyu Premium</p>
              <div className="flex items-end justify-center gap-2 mb-2">
                <span className="text-6xl md:text-7xl font-extrabold text-white">₺299</span>
              </div>
              <p className="text-purple-200/70 text-sm">Tek seferlik ödeme · Aylık abonelik yok</p>

              {/* Değer Karşılaştırması */}
              <div className="mt-4 bg-white/5 rounded-xl p-3 border border-white/10">
                <p className="text-purple-100 text-xs font-medium">
                  💡 Bir psikolog seansının yarı fiyatına, <span className="text-yellow-300">sınırsız</span> öz keşif
                </p>
              </div>
            </div>

            {/* Özellik Özeti */}
            <ul className="space-y-3 mb-7">
              {[
                '30+ psikoloji bazlı test',
                'Pusula Kids dahil tüm içerik',
                'Rozet ve ilerleme sistemi',
                'Sınırsız geçmiş sonuçlar',
                'Ömür boyu erişim garantisi',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 bg-green-500/20 border border-green-400/40 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-green-400" />
                  </div>
                  <span className="text-white/90 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* Hata Mesajı */}
            {errorMsg && (
              <div className="mb-4 bg-red-500/20 border border-red-400/30 text-red-200 text-sm px-4 py-2.5 rounded-xl">
                {errorMsg}
              </div>
            )}

            {/* CTA Butonu */}
            <motion.button
              onClick={handleCheckout}
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className={`w-full bg-gradient-to-r from-yellow-400 to-amber-400 text-gray-900 font-extrabold py-4 px-8 rounded-2xl text-base md:text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 ${
                loading ? 'opacity-60 cursor-not-allowed' : ''
              }`}
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-gray-700/40 border-t-gray-900 rounded-full"
                  />
                  <span>Yönlendiriliyor...</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  <span>Premium'a Geç — ₺299</span>
                </>
              )}
            </motion.button>

            <p className="text-center text-purple-200/50 text-xs mt-4">
              🔒 iyzico ile güvenli ödeme · Kredi/banka kartı · Taksit imkanı
            </p>
          </motion.div>
        </div>

        {/* iyzico Ödeme Formu Modal */}
        {showPaymentForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto relative"
            >
              <button
                onClick={() => { setShowPaymentForm(false); setLoading(false); }}
                className="absolute top-3 right-3 z-10 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-xl transition-colors"
              >
                ×
              </button>
              <div className="p-4 pt-2">
                <div id="iyzico-checkout-form" />
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Kullanıcı Sosyal Kanıt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <div className="flex items-center justify-center gap-6 flex-wrap">
            {[
              { icon: BarChart3, text: '30+ Bilimsel Test' },
              { icon: Trophy, text: '15 Rozet Kazanılabilir' },
              { icon: Repeat, text: 'Ömür Boyu Erişim' },
            ].map(({ icon: Icon, text }, i) => (
              <div key={i} className="flex items-center gap-2 text-purple-200/70 text-sm">
                <Icon className="w-4 h-4" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

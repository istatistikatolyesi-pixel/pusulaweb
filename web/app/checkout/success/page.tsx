'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');
  const status = searchParams.get('status');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token && status === 'success') {
      // Kısa bir süre bekle (webhook'un işlemesi için)
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    } else {
      router.push('/dashboard');
    }
  }, [token, status, router]);

  if (loading) {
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
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="text-7xl mb-6"
        >
          🎉
        </motion.div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Premium Üyelik Aktif!
        </h1>
        <p className="text-purple-100 mb-6 text-lg">
          Artık tüm testlere erişiminiz var. Keşfetme yolculuğunuza başlayabilirsiniz!
        </p>
        <div className="space-y-3">
          <Link
            href="/dashboard"
            className="block w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 px-8 rounded-full hover:from-purple-700 hover:to-indigo-700 transition-all"
          >
            Dashboard&apos;a Git →
          </Link>
          <Link
            href="/pusula"
            className="block w-full backdrop-blur-xl bg-white/10 border border-white/20 text-white font-bold py-4 px-8 rounded-full hover:bg-white/15 transition-all"
          >
            Testleri Keşfet →
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';

export default function Home() {
  const { user, isLoaded } = useUser();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex flex-col items-center justify-center p-4 relative overflow-hidden">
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

      <div className="max-w-5xl w-full text-center relative z-10">
        {/* Header - Giriş/Dashboard Butonu */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-0 right-0 md:top-4 md:right-4 z-20"
        >
          {isLoaded && user ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 backdrop-blur-xl bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full hover:bg-white/15 transition-all text-sm font-medium"
            >
              <span>Dashboard</span>
              <span>→</span>
            </Link>
          ) : (
            <Link
              href="/sign-in"
              className="inline-flex items-center gap-2 backdrop-blur-xl bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full hover:bg-white/15 transition-all text-sm font-medium"
            >
              <span>Giriş Yap</span>
            </Link>
          )}
        </motion.div>

        {/* Logo ve Başlık */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="text-5xl md:text-7xl font-extrabold text-white mb-3 tracking-tight"
          >
            Pusula
          </motion.h1>
          <p className="text-xl md:text-2xl text-purple-100 font-medium">
            Kendini Tanı, Yönünü Bul
          </p>
        </motion.div>

        {/* Karşılama Metni - Profesyonel ama Mizahi */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-12 space-y-4 max-w-3xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Hayatının Kullanım Kılavuzunu Keşfet! 📖
          </h2>
          <p className="text-lg md:text-xl text-purple-50 leading-relaxed">
            İçsel GPS'in şu an "Sinyal alınamıyor" mu diyor? Endişe yok! 
            <span className="font-semibold text-yellow-300"> Pusula</span>, seni psikoloji temelli testlerle 
            kendinle buluşturuyor. Sadece bir sonuç değil, 
            <span className="italic"> hayatının detaylı kullanım kılavuzunu</span> alacaksın.
          </p>
          <p className="text-base md:text-lg text-purple-100 leading-relaxed">
            Her test, sana özel hazırlanmış derinlikli, empatik ve harekete geçirici yorumlarla 
            sadece <span className="font-semibold">kim olduğunu değil, nasıl daha iyi olabileceğini</span> de gösterir. 
            Çünkü biliyoruz ki, sen sadece bir kategori değilsin - sen bir harikasın! ✨
          </p>
        </motion.div>

        {/* 2 Ana Kutu - Oyunlaştırılmış */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto"
        >
          {/* Pusula - Kendini Değerlendir */}
          <Link href="/pusula" className="block">
            <motion.div
              whileHover={{ scale: 1.03, y: -8 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl border-4 border-purple-300 hover:border-purple-400 transition-all cursor-pointer group relative overflow-hidden"
            >
              {/* Dekoratif Arka Plan */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200/20 to-transparent rounded-bl-full" />
              
              {/* İkon */}
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                className="text-6xl md:text-7xl mb-4 relative z-10"
              >
                🧭
              </motion.div>

              {/* Badge */}
              <div className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 relative z-10">
                YETİŞKİNLER İÇİN
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors relative z-10">
                Kendini Değerlendir
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                İlişkilerin, kariyerin, kişiliğin ve daha fazlası. 
                <span className="font-semibold text-purple-600"> İçindeki pusulayı keşfet</span> ve 
                hayatının gerçek yönünü bul.
              </p>

              {/* CTA Butonu */}
              <motion.div
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold px-6 py-3 rounded-full shadow-lg group-hover:shadow-xl transition-shadow relative z-10"
                whileHover={{ x: 5 }}
              >
                <span>Keşfetmeye Başla</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.div>
          </Link>

          {/* Pusula Kids - Çocuğunu Değerlendir */}
          <Link href="/pusula-kids" className="block">
            <motion.div
              whileHover={{ scale: 1.03, y: -8 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl border-4 border-blue-300 hover:border-blue-400 transition-all cursor-pointer group relative overflow-hidden"
            >
              {/* Dekoratif Arka Plan */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-200/20 to-yellow-200/20 rounded-bl-full" />
              
              {/* İkon */}
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="text-6xl md:text-7xl mb-4 relative z-10"
              >
                👶🧭
              </motion.div>

              {/* Badge */}
              <div className="inline-block bg-gradient-to-r from-blue-500 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 relative z-10">
                ÇOCUKLAR İÇİN
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors relative z-10">
                Çocuğunu Değerlendir
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                Çocuğunun dünyasını anlamak, onun pusulasını keşfetmek. 
                <span className="font-semibold text-blue-600"> Onun dünyası, senin pusulan.</span> 
                Daha iyi rehberlik için bilimsel testler.
              </p>

              {/* CTA Butonu */}
              <motion.div
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-amber-500 text-white font-bold px-6 py-3 rounded-full shadow-lg group-hover:shadow-xl transition-shadow relative z-10"
                whileHover={{ x: 5 }}
              >
                <span>Keşfetmeye Başla</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Alt Bilgi */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 text-purple-200 text-sm"
        >
          <p>© {new Date().getFullYear()} Pusula by İstatistik Atölyesi. Tüm Hakları Saklıdır.</p>
        </motion.footer>
      </div>
    </div>
  );
}

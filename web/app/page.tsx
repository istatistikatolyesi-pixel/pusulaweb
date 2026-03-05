'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, BookOpen, Compass, User, Mountain } from 'lucide-react';

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, #FAF5FF 0%, #FDF4FF 20%, #FFFBEB 50%, #FFF7ED 80%, #FDF2F8 100%)`,
      }}
    >
      {/* Dekoratif arka plan efektleri */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, #E9D5FF 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[45%] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, #FDE68A 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[40%] right-[10%] w-[30%] h-[30%] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #FBCFE8 0%, transparent 70%)' }}
        />
      </div>

      {/* Animated Gradient CSS */}
      <style jsx>{`
        @keyframes gradient-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .gradient-purple-text {
          color: #7c3aed; /* fallback */
          background: linear-gradient(90deg, #5b21b6, #7c3aed, #6d28d9);
          background-size: 240% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-flow 12s ease-in-out infinite;
        }
        .gradient-amber-text {
          color: #d97706; /* fallback */
          background: linear-gradient(90deg, #d97706, #f59e0b, #d97706);
          background-size: 240% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-flow 12s ease-in-out infinite;
        }
      `}</style>

      <div className="max-w-5xl w-full text-center relative z-10">
        {/* Logo ve Başlık */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          {/* Animasyonlu Pusula Logosu - DAHA BÜYÜK */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="flex justify-center mb-6"
          >
            <motion.div
              animate={{ rotate: [0, 3, -3, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <Image
                src="/pusula-logo.png"
                alt="Pusula Logo"
                width={280}
                height={280}
                className="w-48 h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 object-contain drop-shadow-2xl"
                priority
              />
            </motion.div>
          </motion.div>

          {/* Başlık - Animasyonlu Gradient */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 210, damping: 18, delay: 0.12 }}
            whileHover={{ scale: 1.01 }}
            className="relative inline-flex items-center justify-center mb-4 px-4 py-2"
          >
            <motion.span
              className="text-8xl md:text-9xl lg:text-[10rem] font-black tracking-tight"
              style={{
                display: 'inline-block',
                background: 'linear-gradient(90deg,#5b21b6,#7c3aed,#d97706,#f59e0b,#7c3aed,#5b21b6)',
                backgroundSize: '320% 100%',
                backgroundPosition: '0% 50%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: '#7c3aed',
                animation: 'gradient-flow 14s ease-in-out infinite',
              }}
              animate={{ scale: [1, 1.002, 1], rotate: [0, 0.2, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            >
              Pusula
            </motion.span>
          </motion.div>
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Kendini Tanı, Yönünü Bul
            </p>
          </motion.div>
        </motion.div>

        {/* Karşılama Metni */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-12 space-y-4 max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-6 h-6 text-purple-500" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Hayatının Kullanım Kılavuzunu Keşfet
            </h2>
          </div>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            <span className="font-semibold text-purple-600">Pusula</span>, yetişkinler için psikoloji temelli testler sunar;
            ilişkilerden kariyere, zihinsel sağlamlıktan sosyal hayata kadar nerede durduğunu ve nasıl ilerleyebileceğini
            net ve uygulanabilir bir dille gösterir.
          </p>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            <span className="font-semibold text-amber-500">Pusula Kids</span>, 3-6 yaş (anaokulu/kreş) çocukları anlamak
            isteyen ebeveyn ve eğitimciler için tasarlandı; mizaç, oyun, iletişim, karakter ve öz bakım alanlarında
            çocuğun güçlü yanlarını ve desteklenmesi gereken noktalarını basit önerilerle anlatır.
          </p>
          <p className="text-base md:text-lg text-gray-500 leading-relaxed flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <span>Her test, sadece puan değil; günlük hayata dönük mikro adımlar ve somut yönlendirmeler verir.</span>
          </p>
        </motion.div>

        {/* 2 Ana Kutu - 3D Efektli */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto items-stretch"
        >
          {/* Pusula - Mor Kutu */}
          <Link href="/pusula" className="block h-full group perspective-1000">
            <motion.div
              whileHover={{ 
                scale: 1.02, 
                y: -8,
                rotateX: 2,
                rotateY: -2,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="h-full bg-gradient-to-br from-purple-500 via-violet-500 to-purple-600 rounded-3xl p-8 md:p-10 shadow-2xl shadow-purple-500/30 cursor-pointer relative overflow-hidden flex flex-col transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Saydam overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 rounded-3xl" />
              
              {/* Parlak üst kenar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              
              {/* 3D iç gölge */}
              <div className="absolute inset-0 rounded-3xl shadow-inner shadow-black/20" />
              
              {/* Logo - DAHA BÜYÜK */}
              <motion.div className="mb-6 relative z-10 flex justify-center">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white/20 backdrop-blur-sm p-5 rounded-2xl shadow-lg"
                >
                  <Image
                    src="/pusula-logo.png"
                    alt="Pusula"
                    width={140}
                    height={140}
                    className="w-28 h-28 md:w-32 md:h-32 object-contain drop-shadow-lg"
                  />
                </motion.div>
              </motion.div>

              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 self-start bg-white/25 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4 relative z-10 border border-white/30">
                <User className="w-3 h-3" />
                <span>YETİŞKİNLER İÇİN</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 relative z-10 drop-shadow-md">
                Kendini Değerlendir
              </h3>
              <p className="text-white/90 leading-relaxed mb-6 relative z-10 flex-grow">
                Pusula, yetişkinler için psikoloji temelli testler sunar. İlişkiler, kariyer, zihinsel sağlamlık ve
                sosyal hayatında nerede durduğunu öğren; güçlü yönlerini ve geliştirmen gereken alanları net, uygulanabilir
                önerilerle gör.
              </p>

              {/* CTA Butonu */}
              <motion.div
                className="inline-flex items-center gap-2 bg-white text-purple-600 font-bold px-6 py-3 rounded-xl shadow-lg group-hover:shadow-xl transition-all relative z-10 mt-auto self-start"
                whileHover={{ x: 4 }}
              >
                <span>Keşfetmeye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </Link>

          {/* Pusula Kids - Sarı Kutu */}
          <Link href="/pusula-kids" className="block h-full group perspective-1000">
            <motion.div
              whileHover={{ 
                scale: 1.02, 
                y: -8,
                rotateX: 2,
                rotateY: 2,
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="h-full bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 rounded-3xl p-8 md:p-10 shadow-2xl shadow-amber-500/30 cursor-pointer relative overflow-hidden flex flex-col transform-gpu"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Saydam overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 rounded-3xl" />
              
              {/* Parlak üst kenar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              
              {/* 3D iç gölge */}
              <div className="absolute inset-0 rounded-3xl shadow-inner shadow-black/20" />
              
              {/* Logo - DAHA BÜYÜK */}
              <motion.div className="mb-6 relative z-10 flex justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1], rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white/20 backdrop-blur-sm p-5 rounded-2xl shadow-lg"
                >
                  <Image
                    src="/pusula-kids-logo.png"
                    alt="Pusula Kids"
                    width={140}
                    height={140}
                    className="w-28 h-28 md:w-32 md:h-32 object-contain drop-shadow-lg"
                  />
                </motion.div>
              </motion.div>

              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 self-start bg-white/25 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full mb-4 relative z-10 border border-white/30">
                <Compass className="w-3 h-3" />
                <span>ÇOCUKLAR İÇİN</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 relative z-10 drop-shadow-md">
                Çocuğunu Değerlendir
              </h3>
              <p className="text-white/90 leading-relaxed mb-6 relative z-10 flex-grow">
                Pusula Kids, 3-6 yaş (anaokulu/kreş) çocukları anlamak isteyen ebeveyn ve eğitimciler içindir. Mizaç, oyun,
                iletişim, karakter ve öz bakım alanlarında çocuğun güçlü yanlarını ve desteklenmesi gereken noktalarını
                günlük yaşama uyarlanabilir önerilerle gösterir.
              </p>

              {/* CTA Butonu */}
              <motion.div
                className="inline-flex items-center gap-2 bg-white text-amber-600 font-bold px-6 py-3 rounded-xl shadow-lg group-hover:shadow-xl transition-all relative z-10 mt-auto self-start"
                whileHover={{ x: 4 }}
              >
                <span>Keşfetmeye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Keşif Yolculuğu Kartı */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-8 max-w-4xl mx-auto"
        >
          <Link href="/dashboard/journey" className="block group">
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="relative rounded-2xl p-6 md:p-8 overflow-hidden cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 40%, #3730A3 70%, #4338CA 100%)',
              }}
            >
              {/* Dekoratif yıldızlar */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${10 + i * 12}%`,
                    top: `${15 + (i % 3) * 25}%`,
                  }}
                />
              ))}

              <div className="relative z-10 flex items-center gap-5">
                <div className="flex-shrink-0">
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-14 h-14 md:w-16 md:h-16 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20"
                  >
                    <Mountain className="w-7 h-7 md:w-8 md:h-8 text-purple-200" />
                  </motion.div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                    Keşif Yolculuğum
                  </h3>
                  <p className="text-sm md:text-base text-purple-200/80">
                    Test çözdükçe dağda ilerle, zirveye ulaş. İlerleme haritanı gör.
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-purple-200 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Alt Bilgi */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-gray-400 text-sm"
        >
          <p>© {new Date().getFullYear()} Pusula by İstatistik Atölyesi. Tüm Hakları Saklıdır.</p>
        </motion.footer>
      </div>
    </div>
  );
}

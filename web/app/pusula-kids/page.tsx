'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { categories } from '@/data/pusula-kids';
import { HoverableIcon, pusulaKidsCategoryIcons } from '@/lib/icons';
import { getCategoryTheme } from '@/lib/categoryTheme';
import { ArrowLeft, ArrowRight, Sparkles, Home, LogIn, LayoutDashboard } from 'lucide-react';
import JourneyHeroMap from '@/components/journey/JourneyHeroMap';
import { useUser, SignInButton, UserButton } from '@clerk/nextjs';

export default function PusulaKidsPage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ backgroundColor: '#F9F7F2' }}
    >
      {/* ═══ Dot Grid Pattern ═══ */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(245,158,11,0.04) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* ═══ Ambient Gradient Blobs ═══ */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -25, 0] }}
          transition={{ duration: 35, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[10%] -left-[5%] w-[50%] h-[50%] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(245,158,11,0.10) 0%, transparent 65%)',
            filter: 'blur(40px)',
          }}
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-[10%] -right-[5%] w-[45%] h-[45%] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.08) 0%, transparent 65%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 p-4 md:p-6 backdrop-blur-xl bg-white/70 border-b border-gray-200/50 flex items-center justify-between"
      >
        <motion.button
          onClick={() => router.push('/')}
          whileHover={{ scale: 1.08, rotate: 6, x: -2 }}
          whileTap={{ scale: 0.92 }}
          className="p-2 rounded-full bg-white/70 border border-gray-200 shadow-sm text-gray-600 hover:text-amber-600 hover:border-amber-200"
          aria-label="Ana Sayfa"
        >
          <Home className="w-5 h-5" />
        </motion.button>

        {isLoaded && (
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/70 border border-gray-200 shadow-sm text-xs font-semibold text-gray-600 hover:text-amber-600 hover:border-amber-200 transition-all"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>
                <UserButton afterSignOutUrl="/" appearance={{ elements: { avatarBox: 'w-8 h-8' } }} />
              </>
            ) : (
              <SignInButton mode="modal">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/70 border border-gray-200 shadow-sm text-xs font-semibold text-gray-600 hover:text-amber-600 hover:border-amber-200 transition-all">
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Giriş Yap</span>
                </button>
              </SignInButton>
            )}
          </div>
        )}
      </motion.header>

      <div className="relative z-10 container mx-auto px-4 py-6 md:py-12 max-w-7xl">
        {/* Başlık Bölümü */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="flex justify-center mb-6"
          >
            <motion.div
              animate={{ scale: [1, 1.03, 1], rotate: [0, 2, -2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/pusula-kids-logo.png"
                alt="Pusula Kids Logo"
                width={160}
                height={160}
                className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-xl"
                priority
              />
            </motion.div>
          </motion.div>

          <div className="inline-flex items-baseline justify-center gap-1 md:gap-1.5 mb-4">
            {['P','u','s','u','l','a',' ','K','i','d','s'].map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent drop-shadow-sm"
                initial={{ y: 16, opacity: 0, rotate: 8 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: 0.1 + idx * 0.04, type: 'spring', stiffness: 220, damping: 14 }}
                whileHover={{ scale: 1.1, rotate: idx % 2 === 0 ? -8 : 8 }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>
          <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto px-4 leading-relaxed">
            Pusula Kids, 3-6 yaş (anaokulu/kreş) çocukların mizacı, oyun ve iletişim becerileri, karakter-sorumluluk
            gelişimi ve öz bakım alanlarını anlamaya yönelik testlerden oluşur. Ebeveyn ve eğitimcilere, çocuğun
            dünyasını daha iyi tanımaları için bilimsel ama anlaşılır içgörüler sunar.
          </p>
          <div className="flex items-center justify-center gap-2 mt-3 text-gray-500">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium">Her test sonrası somut gözlem ipuçları ve günlük hayata uygun öneriler.</span>
          </div>

          <div className="mt-6 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur rounded-2xl border border-amber-100 shadow-lg p-5 md:p-6 text-left">
              <h2 className="text-lg md:text-xl font-semibold text-amber-700 mb-2">Bu sayfada ne bulacaksın?</h2>
              <ul className="space-y-2 text-gray-600 leading-relaxed text-sm md:text-base list-disc pl-5">
                <li>3-6 yaş grubuna özel 5 kategori; her biri 10 soruluk ölçeklerle zenginleştirilmiş.</li>
                <li>Çocuğun güçlü yönleri, desteklenmesi gereken alanlar ve pratik öneriler.</li>
                <li>Günlük rutinlere kolayca eklenebilen, sade ve uygulanabilir aksiyon adımları.</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Keşif Yolculuğu Haritası */}
        <JourneyHeroMap variant="kids" />

        {/* Kategori Kartları - Her kategori kendi renginde */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-8">
          {categories.map((category, index) => {
            const categoryId = category.id || '';
            const iconData = pusulaKidsCategoryIcons[categoryId] || {
              iconName: 'Baby' as keyof typeof import('lucide-react'),
              colors: ['#F59E0B', '#FBBF24'],
              gradient: 'from-amber-400 to-orange-500'
            };
            const theme = getCategoryTheme(categoryId, 'kids');

            return (
              <Link
                key={categoryId}
                href={`/pusula-kids/${categoryId}`}
                className="block group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  whileHover={{
                    scale: 1.03,
                    y: -8,
                    rotateX: 3,
                    rotateY: -3,
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`h-full bg-gradient-to-br ${theme.gradient} rounded-2xl p-6 md:p-7 cursor-pointer shadow-xl ${theme.shadow} relative overflow-hidden transform-gpu`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Saydam overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 rounded-2xl" />

                  {/* Parlak üst kenar */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent" />

                  {/* 3D iç gölge */}
                  <div className="absolute inset-0 rounded-2xl shadow-inner shadow-black/10" />

                  {/* İçerik */}
                  <div className="relative z-10">
                    {/* İkon */}
                    <div className="mb-5">
                      <div className="w-14 h-14 bg-white/25 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                        <HoverableIcon
                          iconName={iconData.iconName}
                          colors={['#ffffff', '#ffffff']}
                          hoverColors={['#ffffff', '#ffffff']}
                          gradient={iconData.gradient}
                          size="sm"
                        />
                      </div>
                    </div>

                    {/* Başlık */}
                    <h2 className="text-lg md:text-xl font-bold text-white mb-2 leading-tight drop-shadow-md">
                      {category.title}
                    </h2>

                    {/* Açıklama */}
                    <p className="text-sm md:text-base text-white/90 leading-relaxed mb-5 line-clamp-3">
                      {category.description}
                    </p>

                    {/* CTA */}
                    <motion.div
                      className="inline-flex items-center gap-2 bg-white/25 backdrop-blur-sm text-white font-semibold text-sm px-4 py-2 rounded-lg border border-white/30 group-hover:bg-white/35 transition-all"
                      whileHover={{ x: 4 }}
                    >
                      <span>Keşfet</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-gray-400 text-sm mt-12 pb-6"
        >
          <p>© {new Date().getFullYear()} Pusula Kids by İstatistik Atölyesi</p>
        </motion.footer>
      </div>
    </div>
  );
}

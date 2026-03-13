'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useMemo } from 'react';
import { ArrowRight, ChevronDown, Compass, User, Mountain, LogIn, LayoutDashboard, Sparkles, Target, TrendingUp } from 'lucide-react';
import { useUser, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs';

// Generate deterministic star positions (avoid hydration mismatch)
interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  delay: number;
  duration: number;
  type: 'normal' | 'bright' | 'pulse';
  color: string;
}

function generateStars(count: number): Star[] {
  const stars: Star[] = [];
  const colors = ['#ffffff', '#ffffff', '#ffffff', '#C4B5FD', '#93C5FD', '#E9D5FF', '#FDE68A'];
  for (let i = 0; i < count; i++) {
    const seed1 = ((i * 7919 + 104729) % 100000) / 100000;
    const seed2 = ((i * 6271 + 87671) % 100000) / 100000;
    const seed3 = ((i * 3571 + 51787) % 100000) / 100000;
    const seed4 = ((i * 9341 + 23459) % 100000) / 100000;
    const seed5 = ((i * 4877 + 62233) % 100000) / 100000;

    // Her 5. yıldız parlak, her 12. yıldız ışıltılı pulse
    const type: Star['type'] = i % 12 === 0 ? 'pulse' : i % 5 === 0 ? 'bright' : 'normal';
    const colorIndex = Math.floor(seed5 * colors.length);

    stars.push({
      x: seed1 * 100,
      y: seed2 * 100,
      size: type === 'pulse' ? 2 + seed3 * 2 : type === 'bright' ? 1.5 + seed3 * 1.5 : 0.5 + seed3 * 1.5,
      opacity: type === 'pulse' ? 0.4 + seed4 * 0.6 : type === 'bright' ? 0.3 + seed4 * 0.5 : 0.1 + seed4 * 0.5,
      delay: seed3 * 8, // Daha geniş delay dağılımı — sırayla parlaması için
      duration: type === 'pulse' ? 2 + seed4 * 3 : type === 'bright' ? 3 + seed4 * 4 : 4 + seed4 * 6,
      type,
      color: colors[colorIndex],
    });
  }
  return stars;
}

const STARS = generateStars(150);

export default function Home() {
  const { user, isLoaded } = useUser();

  return (
    <div className="relative">
      {/* ══════════════════════════════════════════════════════
          SECTION 1 — DARK HERO (Full Viewport)
      ══════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-screen flex flex-col overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, #0F0E2A 0%, #080818 35%, #03030A 70%, #010108 100%)',
        }}
      >
        {/* ═══ Starfield — Animated Twinkling Stars ═══ */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {STARS.map((star, i) => {
            if (star.type === 'pulse') {
              // Işıltılı yıldızlar — scale + glow animasyonu
              return (
                <motion.div
                  key={i}
                  animate={{
                    opacity: [0.1, star.opacity, 1, star.opacity, 0.1],
                    scale: [0.6, 1, 1.8, 1, 0.6],
                  }}
                  transition={{
                    duration: star.duration,
                    repeat: Infinity,
                    delay: star.delay,
                    ease: 'easeInOut',
                  }}
                  className="absolute rounded-full"
                  style={{
                    left: `${star.x}%`,
                    top: `${star.y}%`,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    backgroundColor: star.color,
                    boxShadow: `0 0 ${star.size * 4}px ${star.size * 2}px ${star.color}40, 0 0 ${star.size * 8}px ${star.size * 3}px ${star.color}20`,
                  }}
                />
              );
            }

            if (star.type === 'bright') {
              // Parlak yıldızlar — cross-hair ışıltı
              return (
                <motion.div
                  key={i}
                  animate={{
                    opacity: [star.opacity * 0.2, star.opacity, star.opacity * 0.2],
                    scale: [0.8, 1.3, 0.8],
                  }}
                  transition={{
                    duration: star.duration,
                    repeat: Infinity,
                    delay: star.delay,
                    ease: 'easeInOut',
                  }}
                  className="absolute rounded-full"
                  style={{
                    left: `${star.x}%`,
                    top: `${star.y}%`,
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    backgroundColor: star.color,
                    boxShadow: `0 0 ${star.size * 3}px ${star.size}px ${star.color}30`,
                  }}
                />
              );
            }

            // Normal yıldızlar — sadece opacity twinkle
            return (
              <motion.div
                key={i}
                animate={{ opacity: [star.opacity * 0.2, star.opacity, star.opacity * 0.2] }}
                transition={{
                  duration: star.duration,
                  repeat: Infinity,
                  delay: star.delay,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: star.color,
                }}
              />
            );
          })}
        </div>

        {/* Nebula glow — soft colored regions */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-[-5%] left-[10%] w-[60%] h-[50%] rounded-full"
            style={{
              background: 'radial-gradient(ellipse, rgba(99,60,180,0.06) 0%, transparent 65%)',
              filter: 'blur(80px)',
            }}
          />
          <div
            className="absolute bottom-[10%] right-[-5%] w-[50%] h-[45%] rounded-full"
            style={{
              background: 'radial-gradient(ellipse, rgba(59,50,160,0.05) 0%, transparent 65%)',
              filter: 'blur(100px)',
            }}
          />
          <div
            className="absolute top-[40%] left-[50%] w-[30%] h-[30%] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(120,80,200,0.03) 0%, transparent 60%)',
              filter: 'blur(60px)',
            }}
          />
        </div>

        {/* Horizon glow at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[30%] pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(15,10,40,0.6) 0%, transparent 100%)',
          }}
        />

        {/* ═══ Navbar ═══ */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-50 flex items-center justify-between px-5 md:px-10 py-4 md:py-5"
        >
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/pusula-logo.png"
              alt="Pusula"
              width={36}
              height={36}
              className="w-8 h-8 md:w-9 md:h-9 object-contain"
            />
            <span className="text-white/80 font-semibold text-base md:text-lg tracking-tight">
              Pusula
            </span>
          </Link>

          {isLoaded && (
            <div className="flex items-center gap-2 md:gap-3">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.07] border border-white/[0.08] text-sm font-medium text-white/70 hover:bg-white/[0.12] hover:text-white transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="hidden sm:inline">Dashboard</span>
                  </Link>
                  <UserButton
                    afterSignOutUrl="/"
                    appearance={{
                      elements: { avatarBox: 'w-8 h-8 md:w-9 md:h-9 ring-2 ring-white/20' },
                    }}
                  />
                </>
              ) : (
                <>
                  <SignInButton mode="modal">
                    <button className="px-3.5 py-2 rounded-lg text-sm font-medium text-white/60 hover:text-white transition-all">
                      Giriş Yap
                    </button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <button className="px-4 py-2 rounded-lg bg-white text-gray-900 text-sm font-semibold hover:bg-gray-100 transition-all shadow-lg shadow-white/5">
                      Kayıt Ol
                    </button>
                  </SignUpButton>
                </>
              )}
            </div>
          )}
        </motion.nav>

        {/* ═══ Hero Content ═══ */}
        <div className="flex-1 flex flex-col items-center justify-center px-5 md:px-10 relative z-10 -mt-8 md:-mt-12">
          {/* Logo — refined, compact */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 180, damping: 20 }}
            className="mb-8 md:mb-10"
          >
            <motion.div
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image
                src="/pusula-logo.png"
                alt="Pusula Logo"
                width={120}
                height={120}
                className="w-16 h-16 md:w-20 md:h-20 object-contain"
                style={{ filter: 'drop-shadow(0 0 30px rgba(167,139,250,0.35)) drop-shadow(0 0 60px rgba(99,102,241,0.15))' }}
                priority
              />
            </motion.div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-6 max-w-3xl"
          >
            <h1 className="text-[2.75rem] leading-[1.08] md:text-7xl lg:text-8xl font-extrabold tracking-tight">
              <span className="text-white">Kendini Tanı.</span>
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #C4B5FD 0%, #A5B4FC 40%, #DDD6FE 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Yönünü Bul.
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="text-sm md:text-base lg:text-lg text-white/40 max-w-lg text-center leading-relaxed mb-10 md:mb-12 px-2"
          >
            Psikoloji temelli testlerle güçlü yönlerini keşfet, gelişim alanlarını belirle
            ve hayatına yön veren somut adımlar at.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4"
          >
            <Link href="/pusula">
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-gray-900 font-semibold text-sm shadow-2xl shadow-white/[0.07] hover:shadow-white/[0.12] transition-all cursor-pointer"
              >
                <User className="w-4 h-4 text-purple-600" />
                <span>Yetişkin Testleri</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </motion.div>
            </Link>
            <Link href="/pusula-kids">
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-white/15 text-white/80 font-semibold text-sm hover:bg-white/[0.05] hover:border-white/25 hover:text-white transition-all cursor-pointer"
              >
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Çocuk Testleri</span>
                <ArrowRight className="w-4 h-4 text-white/30" />
              </motion.div>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="relative z-10 flex flex-col items-center pb-8 md:pb-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] md:text-xs text-white/20 uppercase tracking-widest font-medium">
              Keşfet
            </span>
            <ChevronDown className="w-5 h-5 text-white/20" />
          </motion.div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 2 — LIGHT BENTO GRID
      ══════════════════════════════════════════════════════ */}
      <section className="relative bg-[#FAFAFA] py-16 md:py-24 px-5 md:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto mb-10 md:mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-xs font-semibold mb-5 tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BİLİMSEL TEMELLİ TESTLER</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Keşfetmeye Başla
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Yetişkinler veya çocuklar için hazırlanmış psikoloji temelli değerlendirmelere göz at.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {/* ─── Pusula Card (tall, left column, spans 2 rows on md) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="md:row-span-2"
          >
            <Link href="/pusula" className="block h-full group">
              <div className="h-full rounded-2xl border border-gray-200/80 bg-white p-7 md:p-9 relative overflow-hidden hover:border-purple-200 hover:shadow-2xl hover:shadow-purple-500/[0.06] transition-all duration-500 flex flex-col">
                {/* Hover accent */}
                <div
                  className="absolute top-0 left-0 w-full h-1 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(90deg, #8B5CF6, #7C3AED, #6D28D9)' }}
                />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 self-start bg-purple-50 text-purple-600 text-[11px] font-bold px-3 py-1.5 rounded-full mb-6 border border-purple-100">
                    <User className="w-3 h-3" />
                    <span>YETİŞKİNLER</span>
                  </div>

                  {/* Logo */}
                  <div className="mb-6 md:mb-8">
                    <motion.div
                      animate={{ rotate: [0, 3, -3, 0] }}
                      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Image
                        src="/pusula-logo.png"
                        alt="Pusula"
                        width={100}
                        height={100}
                        className="w-20 h-20 md:w-28 md:h-28 object-contain"
                      />
                    </motion.div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 tracking-tight">
                    Pusula
                  </h3>
                  <p className="text-gray-500 leading-relaxed mb-8 flex-grow text-sm md:text-base">
                    İlişkiler, kariyer, zihinsel sağlamlık ve sosyal hayatında nerede durduğunu öğren.
                    Güçlü yönlerini ve geliştirmen gereken alanları net, uygulanabilir önerilerle gör.
                  </p>

                  {/* Feature pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">6 Kategori</span>
                    <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">30 Test</span>
                    <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">Kişisel Rapor</span>
                  </div>

                  {/* CTA */}
                  <div className="inline-flex items-center gap-2 text-purple-600 font-semibold text-sm group-hover:gap-3 transition-all">
                    <span>Testleri Keşfet</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* ─── Pusula Kids Card (right top) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Link href="/pusula-kids" className="block h-full group">
              <div className="h-full rounded-2xl border border-gray-200/80 bg-white p-7 md:p-8 relative overflow-hidden hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/[0.06] transition-all duration-500">
                {/* Hover accent */}
                <div
                  className="absolute top-0 left-0 w-full h-1 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(90deg, #F59E0B, #D97706, #B45309)' }}
                />

                <div className="relative z-10">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-600 text-[11px] font-bold px-3 py-1.5 rounded-full mb-5 border border-amber-100">
                    <Compass className="w-3 h-3" />
                    <span>3-6 YAŞ</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 tracking-tight">
                        Pusula Kids
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-5">
                        Çocuğunuzun mizaç, oyun, iletişim ve karakter gelişimini anlayın. Güçlü yanlarını ve desteklenmesi gereken noktaları keşfedin.
                      </p>
                      <div className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm group-hover:gap-3 transition-all">
                        <span>Testleri Keşfet</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: [0, 3, -3, 0], scale: [1, 1.02, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex-shrink-0"
                    >
                      <Image
                        src="/pusula-kids-logo.png"
                        alt="Pusula Kids"
                        width={80}
                        height={80}
                        className="w-16 h-16 md:w-20 md:h-20 object-contain"
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* ─── Journey Card (right bottom, dark) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/dashboard/journey" className="block h-full group">
              <div
                className="h-full rounded-2xl p-7 md:p-8 relative overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10"
                style={{
                  background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #3730A3 100%)',
                }}
              >
                {/* Stars */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.15, 0.6, 0.15] }}
                    transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    style={{
                      left: `${12 + i * 16}%`,
                      top: `${20 + (i % 3) * 25}%`,
                    }}
                  />
                ))}

                <div className="relative z-10 flex items-center gap-4 md:gap-5">
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-12 h-12 md:w-14 md:h-14 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/[0.08] flex-shrink-0"
                  >
                    <Mountain className="w-6 h-6 md:w-7 md:h-7 text-purple-300" />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base md:text-lg font-bold text-white mb-0.5">
                      Keşif Yolculuğum
                    </h3>
                    <p className="text-sm text-purple-200/50">
                      Test çözdükçe dağda ilerle, zirveye ulaş.
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-white/20 flex-shrink-0 group-hover:translate-x-1 group-hover:text-white/50 transition-all" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Features strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-5xl mx-auto mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8"
        >
          {[
            {
              icon: <Target className="w-5 h-5 text-purple-500" />,
              title: 'Bilimsel Temelli',
              desc: 'Tüm testler psikoloji biliminden alınmış güvenilir ölçeklerden oluşur.',
            },
            {
              icon: <TrendingUp className="w-5 h-5 text-indigo-500" />,
              title: 'Somut Aksiyon Adımları',
              desc: 'Her test sonunda günlük hayata uygulanabilir mikro aksiyonlar alırsın.',
            },
            {
              icon: <Sparkles className="w-5 h-5 text-violet-500" />,
              title: 'Kişiselleştirilmiş Sonuçlar',
              desc: 'Sadece puan değil, güçlü yönlerin ve gelişim alanların detaylı raporlanır.',
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="text-center md:text-left"
            >
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 mb-3">
                {feature.icon}
              </div>
              <h4 className="text-sm font-semibold text-gray-900 mb-1">{feature.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════ */}
      <footer
        className="py-8 md:py-10 px-5 text-center border-t border-gray-100"
        style={{ backgroundColor: '#FAFAFA' }}
      >
        <p className="text-gray-400 text-xs md:text-sm">
          © {new Date().getFullYear()} Pusula by İstatistik Atölyesi. Tüm Hakları Saklıdır.
        </p>
      </footer>
    </div>
  );
}

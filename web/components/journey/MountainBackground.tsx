'use client';

import { motion } from 'framer-motion';

interface MountainBackgroundProps {
  variant?: 'pusula' | 'kids';
  /** 0-100 arası tamamlanma yüzdesi */
  progress: number;
}

export default function MountainBackground({
  variant = 'pusula',
  progress,
}: MountainBackgroundProps) {
  const isKids = variant === 'kids';

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* Gökyüzü Gradyanı */}
      <div
        className="absolute inset-0"
        style={{
          background: isKids
            ? 'linear-gradient(to bottom, #7DD3FC 0%, #BAE6FD 20%, #E0F2FE 40%, #F0FDFA 60%, #ECFDF5 80%, #D1FAE5 100%)'
            : 'linear-gradient(to bottom, #1E1B4B 0%, #312E81 15%, #3730A3 30%, #4338CA 45%, #6366F1 60%, #818CF8 75%, #A5B4FC 90%, #C7D2FE 100%)',
        }}
      />

      {/* Güneş / Yıldız */}
      {isKids ? (
        /* Güneş — Kids */
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute top-[3%] right-[10%] w-20 h-20 md:w-28 md:h-28"
        >
          <motion.div
            animate={{ scale: [1, 1.08, 1], rotate: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300 via-amber-300 to-orange-300 shadow-2xl shadow-yellow-400/40"
          />
          {/* Işınlar */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
              className="absolute top-1/2 left-1/2 w-0.5 bg-yellow-300/40"
              style={{
                height: '140%',
                transformOrigin: '50% 0%',
                transform: `translate(-50%, 0) rotate(${i * 45}deg)`,
              }}
            />
          ))}
        </motion.div>
      ) : (
        /* Yıldızlar — Pusula */
        <>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0.3, 0.9, 0] }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${5 + Math.random() * 90}%`,
                top: `${2 + Math.random() * 30}%`,
              }}
            />
          ))}
          {/* Ay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute top-[5%] right-[8%] w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-yellow-100 to-yellow-200 shadow-lg shadow-yellow-200/30"
          >
            <div className="absolute top-1 right-0 w-9 h-9 md:w-12 md:h-12 rounded-full bg-[#312E81]" />
          </motion.div>
        </>
      )}

      {/* Bulutlar */}
      {[...Array(isKids ? 5 : 3)].map((_, i) => (
        <motion.div
          key={`cloud-${i}`}
          initial={{ x: -100, opacity: 0 }}
          animate={{
            x: ['-10%', '110%'],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: 40 + i * 15,
            repeat: Infinity,
            delay: i * 8,
            ease: 'linear',
          }}
          className="absolute"
          style={{ top: `${8 + i * 7}%` }}
        >
          <div
            className={`rounded-full ${isKids ? 'bg-white/70' : 'bg-white/10'}`}
            style={{
              width: `${60 + i * 20}px`,
              height: `${24 + i * 6}px`,
              filter: 'blur(2px)',
            }}
          />
        </motion.div>
      ))}

      {/* Dağ Katmanları — SVG Silüetler */}
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          {/* Kar efekti gradyanı */}
          <linearGradient id="snowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isKids ? '#FEFCE8' : '#E2E8F0'} stopOpacity="0.9" />
            <stop offset="100%" stopColor={isKids ? '#FEF9C3' : '#CBD5E1'} stopOpacity="0" />
          </linearGradient>

          {/* Dağ gölge katmanları */}
          <linearGradient id="mountainBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isKids ? '#86EFAC' : '#4338CA'} stopOpacity="0.3" />
            <stop offset="100%" stopColor={isKids ? '#BBF7D0' : '#6366F1'} stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="mountainMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isKids ? '#34D399' : '#312E81'} stopOpacity="0.4" />
            <stop offset="100%" stopColor={isKids ? '#6EE7B7' : '#4338CA'} stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Arka dağ silüeti (en uzak) */}
        <path
          d="M0 450 Q100 350,200 400 Q300 300,400 380 Q450 320,500 280 Q550 320,600 360 Q700 300,800 380 Q900 340,1000 400 L1000 1000 L0 1000 Z"
          fill="url(#mountainBack)"
        />

        {/* Orta dağ silüeti */}
        <path
          d="M0 520 Q80 450,160 480 Q250 400,350 460 Q420 380,500 350 Q560 380,640 440 Q730 380,820 450 Q900 410,1000 470 L1000 1000 L0 1000 Z"
          fill="url(#mountainMid)"
        />

        {/* Kar tepeleri (zirve bölgesi) */}
        <path
          d="M420 380 Q460 340,500 280 Q540 340,580 380 Z"
          fill="url(#snowGrad)"
        />
        <path
          d="M680 420 Q720 380,760 360 Q780 380,820 420 Z"
          fill="url(#snowGrad)"
          opacity="0.5"
        />
      </svg>

      {/* Alt yeşillik (çayır/orman) */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: '15%',
          background: isKids
            ? 'linear-gradient(to top, #059669 0%, #10B981 40%, transparent 100%)'
            : 'linear-gradient(to top, #1E1B4B 0%, #312E81 40%, transparent 100%)',
          opacity: 0.3,
        }}
      />

      {/* Gökkuşağı — yalnızca Kids & ilerleme > %50 */}
      {isKids && progress > 50 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.35, scale: 1 }}
          transition={{ duration: 2, delay: 1 }}
          className="absolute top-[15%] left-[5%] w-[40%] h-[25%]"
          style={{
            background:
              'conic-gradient(from 180deg, #EF4444 0deg, #F97316 40deg, #EAB308 80deg, #22C55E 120deg, #3B82F6 160deg, #8B5CF6 200deg, transparent 210deg)',
            borderRadius: '50% 50% 0 0',
            opacity: 0.3,
            filter: 'blur(8px)',
          }}
        />
      )}

      {/* Sparkle particles — Kids only */}
      {isKids &&
        [...Array(6)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            animate={{
              x: [0, 15 + i * 3, -(10 + i * 2), 8, 0],
              y: [0, -(12 + i * 4), -(6 + i * 2), -(18 + i * 3), 0],
              opacity: [0, 0.7, 0.3, 0.6, 0],
              scale: [0.5, 1, 0.8, 1.1, 0.5],
            }}
            transition={{
              duration: 6 + i * 1.5,
              repeat: Infinity,
              delay: i * 2,
              ease: 'easeInOut',
            }}
            className="absolute"
            style={{
              left: `${12 + i * 15}%`,
              top: `${55 + i * 5}%`,
            }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: ['#FCD34D', '#FBBF24', '#F59E0B', '#FB923C', '#A7F3D0', '#67E8F9'][i],
                boxShadow: `0 0 8px ${['#FCD34D', '#FBBF24', '#F59E0B', '#FB923C', '#A7F3D0', '#67E8F9'][i]}60`,
              }}
            />
          </motion.div>
        ))}
    </div>
  );
}

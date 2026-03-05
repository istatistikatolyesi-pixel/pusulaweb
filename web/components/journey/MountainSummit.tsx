'use client';

import { motion } from 'framer-motion';
import { Trophy, Flag } from 'lucide-react';

interface MountainSummitProps {
  variant?: 'pusula' | 'kids';
  reached: boolean;
}

export default function MountainSummit({
  variant = 'pusula',
  reached,
}: MountainSummitProps) {
  const isKids = variant === 'kids';

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
      className="relative flex flex-col items-center z-10"
    >
      {/* Light beam */}
      <motion.div
        animate={
          reached
            ? { opacity: [0.3, 0.8, 0.3], scale: [0.9, 1.15, 0.9] }
            : { opacity: [0.1, 0.25, 0.1], scale: [0.95, 1.05, 0.95] }
        }
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-6 w-28 h-28 md:w-36 md:h-36 rounded-full"
        style={{
          background: reached
            ? 'radial-gradient(circle, rgba(250,204,21,0.5) 0%, rgba(250,204,21,0.1) 50%, transparent 70%)'
            : isKids
              ? 'radial-gradient(circle, rgba(251,191,36,0.2) 0%, transparent 60%)'
              : 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 60%)',
        }}
      />

      {/* Icon container */}
      <motion.div
        animate={
          reached
            ? { y: [0, -6, 0], rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }
            : { y: [0, -3, 0] }
        }
        transition={{
          duration: reached ? 2.5 : 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        <div
          className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center shadow-2xl ${
            reached ? 'shadow-yellow-400/40' : ''
          }`}
          style={{
            background: reached
              ? 'linear-gradient(135deg, #FCD34D, #F59E0B, #D97706)'
              : isKids
                ? 'linear-gradient(135deg, rgba(251,191,36,0.15), rgba(251,191,36,0.05))'
                : 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))',
            border: reached
              ? '2px solid rgba(252,211,77,0.6)'
              : '2px solid rgba(255,255,255,0.2)',
          }}
        >
          {reached ? (
            <Trophy size={28} className="text-white" strokeWidth={2} />
          ) : (
            <Flag
              size={24}
              strokeWidth={2}
              style={{
                color: isKids ? 'rgba(251,191,36,0.6)' : 'rgba(139,92,246,0.6)',
              }}
            />
          )}
        </div>

        {/* Completion halo */}
        {reached && (
          <motion.div
            animate={{
              boxShadow: [
                '0 0 0 0 rgba(250,204,21,0.4)',
                '0 0 0 15px rgba(250,204,21,0)',
                '0 0 0 0 rgba(250,204,21,0)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-2xl"
          />
        )}
      </motion.div>

      {/* Summit text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-2 text-center"
      >
        <h3
          className={`text-xs md:text-sm font-extrabold ${
            reached
              ? 'text-yellow-300'
              : isKids
                ? 'text-amber-300/60'
                : 'text-purple-200/60'
          }`}
        >
          {reached ? 'Kendini Keşfettin!' : 'Zirve'}
        </h3>
        {!reached && (
          <p
            className={`text-[10px] mt-0.5 ${
              isKids ? 'text-amber-400/40' : 'text-purple-300/40'
            }`}
          >
            Tüm testleri tamamla
          </p>
        )}
      </motion.div>

      {/* Confetti — animated gradient dots */}
      {reached &&
        [...Array(12)].map((_, i) => {
          const colors = ['#FCD34D', '#F59E0B', '#A78BFA', '#7C3AED', '#4ADE80', '#F472B6'];
          const color = colors[i % colors.length];
          const dotSize = 4 + Math.random() * 4;
          const isSquare = i % 3 === 0;

          return (
            <motion.div
              key={`confetti-${i}`}
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{
                opacity: [1, 1, 0],
                x: (Math.random() - 0.5) * 80,
                y: [0, -(20 + Math.random() * 40), 30 + Math.random() * 20],
                scale: [1, 1.2, 0.5],
                rotate: [0, Math.random() * 360],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeOut',
              }}
              className="absolute top-2 pointer-events-none"
              style={{
                width: `${dotSize}px`,
                height: `${dotSize}px`,
                background: color,
                borderRadius: isSquare ? '1px' : '50%',
                boxShadow: `0 0 4px ${color}80`,
              }}
            />
          );
        })}
    </motion.div>
  );
}

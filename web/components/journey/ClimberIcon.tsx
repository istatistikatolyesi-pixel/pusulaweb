'use client';

import { motion } from 'framer-motion';
import { Mountain, Baby, Trophy } from 'lucide-react';

interface ClimberIconProps {
  positionY: string;
  positionX: string;
  variant?: 'pusula' | 'kids';
  atSummit?: boolean;
}

export default function ClimberIcon({
  positionY,
  positionX,
  variant = 'pusula',
  atSummit = false,
}: ClimberIconProps) {
  const isKids = variant === 'kids';

  const gradientBg = isKids
    ? 'linear-gradient(135deg, #FCD34D, #F59E0B)'
    : 'linear-gradient(135deg, #A78BFA, #7C3AED)';
  const glowColor = isKids
    ? 'rgba(245,158,11,0.4)'
    : 'rgba(124,58,237,0.4)';
  const shadowStyle = isKids
    ? '0 4px 20px rgba(245,158,11,0.5), 0 0 40px rgba(245,158,11,0.2)'
    : '0 4px 20px rgba(124,58,237,0.5), 0 0 40px rgba(124,58,237,0.2)';
  const arrowColor = isKids ? '#F59E0B' : '#7C3AED';
  const labelBg = isKids ? 'rgba(245,158,11,0.2)' : 'rgba(124,58,237,0.2)';
  const labelColor = isKids ? '#FCD34D' : '#C4B5FD';
  const labelBorder = isKids
    ? '1px solid rgba(245,158,11,0.3)'
    : '1px solid rgba(124,58,237,0.3)';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 150, damping: 15 }}
      className="absolute z-20"
      style={{
        top: positionY,
        left: positionX,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Glow ring */}
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-3 rounded-full"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
        }}
      />

      {/* Character body */}
      <motion.div
        animate={
          atSummit
            ? { y: [0, -8, 0], rotate: [0, 5, -5, 0] }
            : { y: [0, -4, 0] }
        }
        transition={{
          duration: atSummit ? 2 : 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative"
      >
        <div
          className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-xl"
          style={{
            background: gradientBg,
            border: '3px solid rgba(255,255,255,0.9)',
            boxShadow: shadowStyle,
          }}
        >
          {atSummit ? (
            <Trophy size={20} className="text-white" strokeWidth={2} />
          ) : isKids ? (
            <Baby size={20} className="text-white" strokeWidth={2} />
          ) : (
            <Mountain size={20} className="text-white" strokeWidth={2} />
          )}
        </div>

        {/* Summit celebration - animated dots */}
        {atSummit && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`dot-${i}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.2, 0],
                  x: Math.cos((i * Math.PI * 2) / 6) * 30,
                  y: Math.sin((i * Math.PI * 2) / 6) * 30,
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                style={{
                  background: `linear-gradient(135deg, #FCD34D, #F59E0B)`,
                  boxShadow: '0 0 6px rgba(251,191,36,0.6)',
                }}
              />
            ))}
          </>
        )}

        {/* Down arrow indicator */}
        {!atSummit && (
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -bottom-2 left-1/2 -translate-x-1/2"
          >
            <div
              className="w-0 h-0"
              style={{
                borderLeft: '5px solid transparent',
                borderRight: '5px solid transparent',
                borderTop: `6px solid ${arrowColor}`,
              }}
            />
          </motion.div>
        )}
      </motion.div>

      {/* "Buradasın" label */}
      {!atSummit && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap"
        >
          <span
            className="text-[10px] md:text-xs font-bold px-2 py-0.5 rounded-full"
            style={{
              background: labelBg,
              color: labelColor,
              border: labelBorder,
            }}
          >
            Buradasın
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}

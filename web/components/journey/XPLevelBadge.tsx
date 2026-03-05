'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { getLevel, getNextLevel, getProgressToNextLevel } from '@/lib/xp';

function LevelIcon({ iconName, size = 18, color = '#fff' }: { iconName: string; size?: number; color?: string }) {
  const IconComp = LucideIcons[iconName as keyof typeof LucideIcons] as React.ComponentType<{
    size: number; color: string; strokeWidth: number;
  }>;
  if (!IconComp) return <Sparkles size={size} color={color} strokeWidth={2} />;
  return <IconComp size={size} color={color} strokeWidth={2} />;
}

interface XPLevelBadgeProps {
  totalXP: number;
  compact?: boolean;
  variant?: 'pusula' | 'kids';
}

export default function XPLevelBadge({ totalXP, compact = false, variant = 'pusula' }: XPLevelBadgeProps) {
  const level = getLevel(totalXP);
  const nextLevel = getNextLevel(totalXP);
  const progress = getProgressToNextLevel(totalXP);

  const gradientClass = variant === 'kids'
    ? 'from-amber-400 to-orange-500'
    : 'from-purple-400 to-violet-500';

  const barGradientClass = variant === 'kids'
    ? 'from-amber-400 to-amber-300'
    : 'from-violet-400 to-purple-300';

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-3 py-1.5"
      >
        <div className={`w-6 h-6 bg-gradient-to-br ${gradientClass} rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
          {level.level}
        </div>
        <span className="text-white/90 text-xs font-medium hidden sm:inline">{level.title}</span>
        <div className="h-1.5 w-12 sm:w-16 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${barGradientClass} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 sm:p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className={`w-10 h-10 bg-gradient-to-br ${gradientClass} rounded-xl flex items-center justify-center shadow-lg`}
        >
          <LevelIcon iconName={level.iconName} size={18} color="#fff" />
        </motion.div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-sm">Seviye {level.level}</span>
            <span className="text-white/60 text-xs">·</span>
            <span className="text-white/80 text-sm">{level.title}</span>
          </div>
          <p className="text-white/50 text-xs mt-0.5">
            {totalXP.toLocaleString('tr-TR')} XP
            {nextLevel && ` · Sonraki: ${nextLevel.xp.toLocaleString('tr-TR')} XP`}
          </p>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="relative">
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${barGradientClass} rounded-full relative`}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
            />
          </motion.div>
        </div>
        {nextLevel && (
          <div className="flex justify-between mt-1">
            <span className="text-white/40 text-[10px]">Sv. {level.level}</span>
            <span className="text-white/40 text-[10px]">Sv. {nextLevel.level}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

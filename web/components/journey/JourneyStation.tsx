'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle2, Lock, Circle, Sparkles } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface ScaleStatus {
  scaleId: string;
  scaleName: string;
  completed: boolean;
}

interface JourneyStationProps {
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  scales: ScaleStatus[];
  index: number;
  variant?: 'pusula' | 'kids';
  isPremium?: boolean;
}

export default function JourneyStation({
  categoryId,
  categoryName,
  categoryIcon,
  scales,
  index,
  variant = 'pusula',
  isPremium = false,
}: JourneyStationProps) {
  const completedCount = scales.filter((s) => s.completed).length;
  const totalCount = scales.length;
  const isComplete = completedCount >= totalCount;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const isKids = variant === 'kids';
  const basePath = isKids ? '/pusula-kids' : '/pusula';

  // Zigzag: çift index'ler sola, tek index'ler sağa
  const isRight = index % 2 === 1;

  // Tema renkleri
  const completedGlow = isKids
    ? 'shadow-amber-400/40 border-amber-400/50'
    : 'shadow-purple-400/40 border-purple-400/50';
  const activeGlow = isKids
    ? 'shadow-amber-300/20 border-amber-300/30'
    : 'shadow-purple-300/20 border-purple-300/30';
  const progressBar = isKids
    ? 'from-amber-400 to-orange-400'
    : 'from-violet-400 to-purple-400';
  const completedBadge = isKids
    ? 'from-amber-400 to-orange-500'
    : 'from-emerald-400 to-green-500';

  return (
    <motion.div
      initial={{ opacity: 0, x: isRight ? 30 : -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + index * 0.15, type: 'spring', stiffness: 100 }}
      className={`flex ${isRight ? 'justify-end' : 'justify-start'} w-full mb-2`}
    >
      <div
        className={`w-full max-w-[340px] md:max-w-[380px] backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 md:p-5 relative transition-all ${
          isComplete ? `shadow-xl ${completedGlow}` : `shadow-lg ${activeGlow}`
        }`}
      >
        {/* Tamamlanma rozeti */}
        {isComplete && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6 + index * 0.15, type: 'spring', stiffness: 300 }}
            className={`absolute -top-2 -right-2 bg-gradient-to-r ${completedBadge} text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Tamamlandı</span>
          </motion.div>
        )}

        {/* Kategori başlığı */}
        <div className="flex items-center gap-3 mb-3">
          <motion.div
            animate={isComplete ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${
              isComplete
                ? `bg-gradient-to-br ${completedBadge} shadow-lg`
                : 'bg-white/15'
            }`}
          >
            {(() => {
              const IconComp = LucideIcons[categoryIcon as keyof typeof LucideIcons] as React.ComponentType<{ size: number; color: string; strokeWidth: number }>;
              return IconComp ? <IconComp size={20} color="#fff" strokeWidth={2} /> : <Sparkles size={20} color="#fff" strokeWidth={2} />;
            })()}
          </motion.div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-sm md:text-base truncate">
              {categoryName}
            </h3>
            <p className="text-white/50 text-xs">
              {completedCount}/{totalCount} ölçek
            </p>
          </div>
        </div>

        {/* İlerleme çubuğu */}
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-3">
          <motion.div
            className={`h-full bg-gradient-to-r ${progressBar} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.5 + index * 0.15 }}
          />
        </div>

        {/* Ölçek noktaları */}
        <div className="flex flex-wrap gap-2">
          {scales.map((scale, si) => {
            const isLocked = !isPremium && si > 0 && !scale.completed;

            return (
              <Link
                key={scale.scaleId}
                href={
                  isLocked
                    ? '/checkout'
                    : scale.completed
                    ? `${basePath}/${categoryId}/${scale.scaleId}`
                    : `${basePath}/${categoryId}/${scale.scaleId}`
                }
                className="group"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.15 + si * 0.05, type: 'spring' }}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    scale.completed
                      ? 'bg-white/20 text-white hover:bg-white/30'
                      : isLocked
                      ? 'bg-white/5 text-white/30 cursor-pointer'
                      : 'bg-white/8 text-white/60 hover:bg-white/15 hover:text-white/80'
                  }`}
                  title={scale.scaleName}
                >
                  {scale.completed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                  ) : isLocked ? (
                    <Lock className="w-3 h-3 flex-shrink-0" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 flex-shrink-0" />
                  )}
                  <span className="truncate max-w-[80px] md:max-w-[100px]">
                    {scale.scaleName}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { Sparkles } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useJourneyProgress } from '@/hooks/useJourneyProgress';

import MountainBackground from './MountainBackground';
import MountainPath, { getCampPositions } from './MountainPath';
import CampNode from './CampNode';
import ClimberIcon from './ClimberIcon';
import MountainSummit from './MountainSummit';
import XPLevelBadge from './XPLevelBadge';

interface MountainMapProps {
  variant?: 'pusula' | 'kids';
}

function LevelIcon({ iconName, size = 18, color = '#fff' }: { iconName: string; size?: number; color?: string }) {
  const IconComp = LucideIcons[iconName as keyof typeof LucideIcons] as React.ComponentType<{
    size: number; color: string; strokeWidth: number;
  }>;
  if (!IconComp) return <Sparkles size={size} color={color} strokeWidth={2} />;
  return <IconComp size={size} color={color} strokeWidth={2} />;
}

export default function MountainMap({ variant = 'pusula' }: MountainMapProps) {
  const {
    camps,
    overallProgress,
    completedScales,
    totalScales,
    completedCategoryCount,
    allComplete,
    totalXP,
    level,
    isPremium,
    loading,
  } = useJourneyProgress(variant);

  const isKids = variant === 'kids';

  // Kamp pozisyonları
  const campPositions = getCampPositions(camps.length);

  // Tırmanıcı pozisyonu
  const climberPosition = useMemo(() => {
    if (allComplete) {
      return { x: '50%', y: '3%' };
    }
    const activeIndex = camps.findIndex((c) => c.completedCount < c.totalCount);
    if (activeIndex === -1 || activeIndex >= campPositions.length) {
      return { x: '50%', y: '3%' };
    }
    const pos = campPositions[activeIndex];
    const yNum = parseFloat(pos.y) - 2;
    const xNum = pos.side === 'left' ? 30 : 70;
    return { x: `${xNum}%`, y: `${yNum}%` };
  }, [camps, campPositions, allComplete]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-900 to-purple-900">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-3 border-white/30 border-t-white rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Arka plan */}
      <MountainBackground variant={variant} progress={overallProgress} />

      {/* Patika yolu */}
      <MountainPath
        totalStops={camps.length}
        progress={overallProgress}
        variant={variant}
      />

      {/* İçerik katmanı */}
      <div className="relative z-10 w-full min-h-screen flex flex-col">
        {/* Üst bilgi çubuğu */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between p-4 md:p-6"
        >
          {/* Seviye rozeti */}
          <XPLevelBadge totalXP={totalXP} variant={variant} />

          {/* İlerleme özeti */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-white/60 text-[10px] md:text-xs">İlerleme</div>
              <div className="text-white font-bold text-sm md:text-base">%{overallProgress}</div>
            </div>
            {/* Mini dairesel ilerleme */}
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="3"
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke={isKids ? '#F59E0B' : '#A78BFA'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 15}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                  animate={{
                    strokeDashoffset: 2 * Math.PI * 15 * (1 - overallProgress / 100),
                  }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-[10px]">
                  {completedScales}/{totalScales}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Zirve */}
        <div className="flex justify-center pt-2 md:pt-4">
          <MountainSummit variant={variant} reached={allComplete} />
        </div>

        {/* Kamp noktaları */}
        <div className="flex-1 relative px-3 md:px-6 py-4">
          <div className="relative w-full max-w-lg mx-auto" style={{ minHeight: '60vh' }}>
            {camps.map((camp, index) => {
              const pos = campPositions[index];
              if (!pos) return null;

              const isActiveCamp =
                !allComplete &&
                camps.findIndex((c) => c.completedCount < c.totalCount) === index;

              return (
                <div
                  key={camp.categoryId}
                  className="absolute w-full"
                  style={{ top: pos.y }}
                >
                  <CampNode
                    categoryId={camp.categoryId}
                    categoryName={camp.categoryName}
                    scales={camp.scales}
                    index={index}
                    side={pos.side}
                    variant={variant}
                    isPremium={isPremium}
                    isActive={isActiveCamp}
                  />
                </div>
              );
            })}

            {/* Tırmanıcı */}
            <ClimberIcon
              positionX={climberPosition.x}
              positionY={climberPosition.y}
              variant={variant}
              atSummit={allComplete}
            />
          </div>
        </div>

        {/* Alt istatistik çubuğu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="p-4 md:p-6"
        >
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4 max-w-lg mx-auto">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="text-lg md:text-xl font-bold text-white">
                  {completedScales}
                </div>
                <div className="text-[10px] md:text-xs text-white/50">Test</div>
              </div>
              <div>
                <div className="text-lg md:text-xl font-bold text-white">
                  {completedCategoryCount}
                </div>
                <div className="text-[10px] md:text-xs text-white/50">Kategori</div>
              </div>
              <div>
                <div className="text-lg md:text-xl font-bold text-white flex items-center justify-center gap-1">
                  <LevelIcon iconName={level.iconName} size={18} color="#fff" />
                  <span>{level.level}</span>
                </div>
                <div className="text-[10px] md:text-xs text-white/50">{level.title}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

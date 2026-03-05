'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  MapPin,
  Flag,
  Trophy,
  CheckCircle2,
  Lock,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useJourneyProgress, type CampData } from '@/hooks/useJourneyProgress';
import {
  getCategoryTheme,
  PUSULA_CATEGORY_ORDER,
  KIDS_CATEGORY_ORDER,
} from '@/lib/categoryTheme';
import { categoryIconMap } from '@/lib/icons';
import { SignInButton } from '@clerk/nextjs';

interface JourneyHeroMapProps {
  variant?: 'pusula' | 'kids';
}

// ─── Mountain SVG Path Builder ───
function buildMountainPath(
  nodeCount: number,
  width: number,
  height: number,
  padding: { top: number; bottom: number; left: number; right: number }
): { path: string; nodePositions: Array<{ x: number; y: number }> } {
  const usableWidth = width - padding.left - padding.right;
  const usableHeight = height - padding.top - padding.bottom;
  const startX = padding.left;
  const startY = height - padding.bottom;
  const endX = width - padding.right;
  const endY = padding.top;

  // Node positions along a curved path from bottom-left to top-right
  const positions: Array<{ x: number; y: number }> = [];
  const totalNodes = nodeCount + 1; // +1 for summit

  for (let i = 0; i < totalNodes; i++) {
    const t = i / (totalNodes - 1);
    // Sine wave creates gentle zigzag
    const waveAmplitude = usableHeight * 0.06;
    const waveOffset = Math.sin(t * Math.PI * 2.5) * waveAmplitude;

    const x = startX + t * usableWidth;
    const y = startY - t * usableHeight + waveOffset;
    positions.push({ x, y });
  }

  // Build smooth SVG path through positions
  let d = `M ${positions[0].x} ${positions[0].y}`;
  for (let i = 1; i < positions.length; i++) {
    const prev = positions[i - 1];
    const curr = positions[i];
    const cpx1 = prev.x + (curr.x - prev.x) * 0.5;
    const cpy1 = prev.y;
    const cpx2 = prev.x + (curr.x - prev.x) * 0.5;
    const cpy2 = curr.y;
    d += ` C ${cpx1} ${cpy1}, ${cpx2} ${cpy2}, ${curr.x} ${curr.y}`;
  }

  return { path: d, nodePositions: positions };
}

// ─── Category Icon Renderer ───
function CategoryIcon({
  categoryId,
  size = 16,
  color = '#fff',
}: {
  categoryId: string;
  size?: number;
  color?: string;
}) {
  const iconName = categoryIconMap[categoryId] as keyof typeof LucideIcons;
  const IconComp = iconName
    ? (LucideIcons[iconName] as React.ComponentType<{ size: number; color: string; strokeWidth: number }>)
    : null;
  if (!IconComp) return <Sparkles size={size} color={color} strokeWidth={2} />;
  return <IconComp size={size} color={color} strokeWidth={2} />;
}

// ─── Level Icon Renderer ───
function LevelIcon({
  iconName,
  size = 16,
  color = '#fff',
}: {
  iconName: string;
  size?: number;
  color?: string;
}) {
  const IconComp = LucideIcons[iconName as keyof typeof LucideIcons] as React.ComponentType<{
    size: number;
    color: string;
    strokeWidth: number;
  }>;
  if (!IconComp) return <Sparkles size={size} color={color} strokeWidth={2} />;
  return <IconComp size={size} color={color} strokeWidth={2} />;
}

// ─── Main Component ───
export default function JourneyHeroMap({ variant = 'pusula' }: JourneyHeroMapProps) {
  const router = useRouter();
  const progress = useJourneyProgress(variant);
  const isKids = variant === 'kids';

  const categoryOrder = isKids ? KIDS_CATEGORY_ORDER : PUSULA_CATEGORY_ORDER;

  // SVG dimensions
  const svgWidth = 900;
  const svgHeight = 280;
  const pathPadding = { top: 50, bottom: 60, left: 60, right: 60 };

  const { path: routePath, nodePositions } = buildMountainPath(
    categoryOrder.length,
    svgWidth,
    svgHeight,
    pathPadding
  );

  // Determine active camp index
  const activeIndex = progress.camps.findIndex((c) => c.completedCount < c.totalCount);

  // Colors
  const skyGradient = isKids
    ? ['#0EA5E9', '#38BDF8', '#7DD3FC', '#BAE6FD', '#E0F2FE']
    : ['#0F0A2E', '#1A1145', '#251C5E', '#312E81', '#4338CA'];

  const pathActiveColor = isKids ? '#F59E0B' : '#8B5CF6';
  const pathGlowColor = isKids ? 'rgba(245,158,11,0.4)' : 'rgba(139,92,246,0.4)';
  const accentColor = isKids ? '#F59E0B' : '#8B5CF6';

  // ─── Loading State ───
  if (progress.loading) {
    return (
      <div className="relative w-full rounded-3xl overflow-hidden mb-8" style={{ height: '380px' }}>
        <div
          className="absolute inset-0"
          style={{
            background: isKids
              ? 'linear-gradient(135deg, #0EA5E9, #38BDF8, #7DD3FC)'
              : 'linear-gradient(135deg, #0F0A2E, #1A1145, #312E81)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white/80"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-3xl overflow-hidden mb-8 group">
      {/* ─── Background ─── */}
      <div className="absolute inset-0">
        {/* Sky gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(170deg, ${skyGradient[0]} 0%, ${skyGradient[1]} 20%, ${skyGradient[2]} 45%, ${skyGradient[3]} 70%, ${skyGradient[4]} 100%)`,
          }}
        />

        {/* Stars (Pusula only) */}
        {!isKids &&
          [...Array(30)].map((_, i) => (
            <motion.div
              key={`star-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.6 + Math.random() * 0.4, 0.2, 0.8, 0] }}
              transition={{
                duration: 3 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
              className="absolute rounded-full bg-white"
              style={{
                width: `${1 + Math.random() * 1.5}px`,
                height: `${1 + Math.random() * 1.5}px`,
                left: `${3 + Math.random() * 94}%`,
                top: `${2 + Math.random() * 35}%`,
              }}
            />
          ))}

        {/* Moon (Pusula) / Sun (Kids) */}
        {isKids ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute top-4 right-8 w-14 h-14 md:w-18 md:h-18"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full rounded-full"
              style={{
                background: 'linear-gradient(135deg, #FDE68A, #FBBF24, #F59E0B)',
                boxShadow: '0 0 40px rgba(251,191,36,0.4), 0 0 80px rgba(251,191,36,0.15)',
              }}
            />
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`ray-${i}`}
                animate={{ opacity: [0.15, 0.35, 0.15] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                className="absolute top-1/2 left-1/2 w-px bg-amber-300/30"
                style={{
                  height: '180%',
                  transformOrigin: '50% 0%',
                  transform: `translate(-50%, 0) rotate(${i * 60}deg)`,
                }}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 2 }}
            className="absolute top-5 right-10 w-10 h-10 md:w-12 md:h-12 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #E2E8F0, #F8FAFC)',
              boxShadow: '0 0 30px rgba(226,232,240,0.3)',
            }}
          >
            <div
              className="absolute top-0.5 right-0 w-8 h-8 md:w-9 md:h-9 rounded-full"
              style={{ background: skyGradient[1] }}
            />
          </motion.div>
        )}

        {/* Mountain silhouette layers */}
        <svg
          viewBox="0 0 900 380"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="heroMountainBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isKids ? '#059669' : '#312E81'} stopOpacity="0.15" />
              <stop offset="100%" stopColor={isKids ? '#10B981' : '#4338CA'} stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="heroMountainMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isKids ? '#047857' : '#1E1B4B'} stopOpacity="0.25" />
              <stop offset="100%" stopColor={isKids ? '#059669' : '#312E81'} stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="heroMountainFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isKids ? '#065F46' : '#0F0A2E'} stopOpacity="0.35" />
              <stop offset="100%" stopColor={isKids ? '#047857' : '#1A1145'} stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="heroSnow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
            </linearGradient>
            <filter id="heroPathGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Back mountain */}
          <path
            d="M0 300 Q80 240,180 260 Q280 200,380 250 Q430 190,500 170 Q570 200,650 240 Q750 190,850 240 L900 260 L900 380 L0 380 Z"
            fill="url(#heroMountainBack)"
          />
          {/* Mid mountain */}
          <path
            d="M0 320 Q100 280,200 290 Q300 240,400 270 Q450 220,520 200 Q580 230,660 260 Q760 220,860 260 L900 280 L900 380 L0 380 Z"
            fill="url(#heroMountainMid)"
          />
          {/* Front mountain */}
          <path
            d="M0 340 Q120 310,250 320 Q350 280,460 300 Q500 260,560 250 Q620 275,700 290 Q800 265,900 290 L900 380 L0 380 Z"
            fill="url(#heroMountainFront)"
          />
          {/* Snow peaks */}
          <path d="M470 300 Q490 270,520 200 Q540 260,560 300 Z" fill="url(#heroSnow)" opacity="0.5" />
          <path d="M740 290 Q760 260,780 240 Q795 260,810 290 Z" fill="url(#heroSnow)" opacity="0.3" />

          {/* ─── Route Path ─── */}
          {/* Background (incomplete) */}
          <path
            d={routePath}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2.5"
            strokeDasharray="8 6"
            strokeLinecap="round"
          />

          {/* Progress fill */}
          <motion.path
            d={routePath}
            fill="none"
            stroke={pathActiveColor}
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#heroPathGlow)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: progress.isAuthenticated ? progress.overallProgress / 100 : 0.15 }}
            transition={{ duration: 2.5, ease: 'easeOut', delay: 0.5 }}
          />

          {/* Animated particle along path */}
          {progress.isAuthenticated && progress.overallProgress > 0 && (
            <motion.circle
              r="3"
              fill={isKids ? '#FDE68A' : '#C4B5FD'}
              filter="url(#heroPathGlow)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 3 }}
            >
              <animateMotion
                dur="8s"
                repeatCount="indefinite"
                path={routePath}
                keyPoints={`0;${Math.min(progress.overallProgress / 100, 1)}`}
                keyTimes="0;1"
                calcMode="linear"
              />
            </motion.circle>
          )}
        </svg>

        {/* Clouds */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={`cloud-${i}`}
            initial={{ x: '-15%', opacity: 0 }}
            animate={{ x: ['0%', '110%'], opacity: [0, 0.4, 0.4, 0] }}
            transition={{
              duration: 45 + i * 18,
              repeat: Infinity,
              delay: i * 10,
              ease: 'linear',
            }}
            className="absolute"
            style={{ top: `${10 + i * 8}%` }}
          >
            <div
              className="rounded-full"
              style={{
                width: `${40 + i * 12}px`,
                height: `${16 + i * 4}px`,
                background: isKids ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.06)',
                filter: 'blur(2px)',
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* ─── Route Nodes (Category Points) ─── */}
      <div className="relative z-10" style={{ height: '380px' }}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ top: '0', height: '74%' }}
        >
          {/* Render category nodes */}
          {progress.camps.map((camp, i) => {
            const pos = nodePositions[i];
            if (!pos) return null;
            const theme = getCategoryTheme(camp.categoryId, variant);
            const isComplete = camp.completedCount >= camp.totalCount;
            const isActive = !progress.allComplete && activeIndex === i;
            const pct = camp.totalCount > 0 ? camp.completedCount / camp.totalCount : 0;

            return (
              <g key={camp.categoryId}>
                {/* Active glow ring */}
                {isActive && (
                  <motion.circle
                    cx={pos.x}
                    cy={pos.y}
                    r="22"
                    fill="none"
                    stroke={theme.accent}
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                    animate={{ r: [20, 26, 20], opacity: [0.4, 0.1, 0.4] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                {/* Progress ring background */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="16"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2"
                />

                {/* Progress ring fill */}
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r="16"
                  fill="none"
                  stroke={isComplete ? '#4ADE80' : theme.accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  transform={`rotate(-90 ${pos.x} ${pos.y})`}
                  strokeDasharray={`${2 * Math.PI * 16}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 16 }}
                  animate={{
                    strokeDashoffset: 2 * Math.PI * 16 * (1 - pct),
                  }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 + i * 0.15 }}
                />

                {/* Node background circle */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="13"
                  fill={
                    isComplete
                      ? 'rgba(74,222,128,0.2)'
                      : isActive
                        ? `${theme.accent}30`
                        : 'rgba(255,255,255,0.06)'
                  }
                  stroke={
                    isComplete
                      ? 'rgba(74,222,128,0.5)'
                      : isActive
                        ? `${theme.accent}60`
                        : 'rgba(255,255,255,0.15)'
                  }
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* Summit node */}
          {nodePositions.length > 0 && (() => {
            const summitPos = nodePositions[nodePositions.length - 1];
            return (
              <g>
                {progress.allComplete && (
                  <motion.circle
                    cx={summitPos.x}
                    cy={summitPos.y}
                    r="24"
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth="1.5"
                    animate={{
                      r: [22, 30, 22],
                      opacity: [0.5, 0.1, 0.5],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
                <circle
                  cx={summitPos.x}
                  cy={summitPos.y}
                  r="16"
                  fill={
                    progress.allComplete
                      ? 'rgba(251,191,36,0.25)'
                      : 'rgba(255,255,255,0.06)'
                  }
                  stroke={
                    progress.allComplete
                      ? 'rgba(251,191,36,0.5)'
                      : 'rgba(255,255,255,0.15)'
                  }
                  strokeWidth="1"
                />
              </g>
            );
          })()}
        </svg>

        {/* HTML overlay for icons and labels (positioned over SVG) */}
        <div className="absolute inset-0 pointer-events-none" style={{ height: '74%' }}>
          {progress.camps.map((camp, i) => {
            const pos = nodePositions[i];
            if (!pos) return null;
            const theme = getCategoryTheme(camp.categoryId, variant);
            const isComplete = camp.completedCount >= camp.totalCount;
            const isActive = !progress.allComplete && activeIndex === i;

            // Convert SVG coordinates to percentage
            const leftPct = (pos.x / svgWidth) * 100;
            const topPct = (pos.y / svgHeight) * 100;

            return (
              <div
                key={`label-${camp.categoryId}`}
                className="absolute"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-6 h-6">
                  {isComplete ? (
                    <CheckCircle2 size={14} className="text-green-400" strokeWidth={2.5} />
                  ) : (
                    <CategoryIcon
                      categoryId={camp.categoryId}
                      size={13}
                      color={isActive ? theme.accent : 'rgba(255,255,255,0.5)'}
                    />
                  )}
                </div>

                {/* Label */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap">
                  <span
                    className="text-[9px] md:text-[10px] font-semibold tracking-wide"
                    style={{
                      color: isComplete
                        ? 'rgba(74,222,128,0.9)'
                        : isActive
                          ? theme.accent
                          : 'rgba(255,255,255,0.4)',
                      textShadow: '0 1px 3px rgba(0,0,0,0.3)',
                    }}
                  >
                    {camp.categoryName.length > 12
                      ? camp.categoryName.slice(0, 12) + '…'
                      : camp.categoryName}
                  </span>
                  <div className="text-center">
                    <span
                      className="text-[8px] font-bold"
                      style={{
                        color: isComplete ? '#4ADE80' : 'rgba(255,255,255,0.3)',
                      }}
                    >
                      {camp.completedCount}/{camp.totalCount}
                    </span>
                  </div>
                </div>

                {/* Active marker "Buradasın" */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2"
                  >
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <MapPin
                        size={18}
                        fill={theme.accent}
                        color="#fff"
                        strokeWidth={1.5}
                      />
                    </motion.div>
                    <div
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-0.5 px-2 py-0.5 rounded-full text-[8px] font-bold whitespace-nowrap"
                      style={{
                        background: `${theme.accent}25`,
                        color: theme.accent,
                        border: `1px solid ${theme.accent}30`,
                      }}
                    >
                      Buradasın
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}

          {/* Summit icon */}
          {nodePositions.length > 0 && (() => {
            const summitPos = nodePositions[nodePositions.length - 1];
            const leftPct = (summitPos.x / svgWidth) * 100;
            const topPct = (summitPos.y / svgHeight) * 100;

            return (
              <div
                className="absolute"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <motion.div
                  animate={
                    progress.allComplete
                      ? { y: [0, -3, 0], scale: [1, 1.1, 1] }
                      : { y: [0, -2, 0] }
                  }
                  transition={{
                    duration: progress.allComplete ? 2 : 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  {progress.allComplete ? (
                    <Trophy size={18} className="text-yellow-400" strokeWidth={2} />
                  ) : (
                    <Flag size={14} color="rgba(255,255,255,0.4)" strokeWidth={2} />
                  )}
                </motion.div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap">
                  <span
                    className="text-[9px] md:text-[10px] font-bold tracking-wider uppercase"
                    style={{
                      color: progress.allComplete
                        ? '#FCD34D'
                        : 'rgba(255,255,255,0.35)',
                      textShadow: '0 1px 3px rgba(0,0,0,0.3)',
                    }}
                  >
                    {progress.allComplete ? 'Keşfettin!' : 'Zirve'}
                  </span>
                </div>
              </div>
            );
          })()}
        </div>

        {/* ─── Stats Bar (Bottom) ─── */}
        {progress.isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute bottom-4 left-4 right-4 z-20"
          >
            <div
              className="backdrop-blur-xl rounded-2xl px-4 py-3 md:px-6 md:py-4 flex items-center gap-4 md:gap-6"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                boxShadow: '0 4px 30px rgba(0,0,0,0.1)',
              }}
            >
              {/* Level */}
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 md:w-9 md:h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}40, ${accentColor}20)`,
                    border: `1px solid ${accentColor}30`,
                  }}
                >
                  <LevelIcon iconName={progress.level.iconName} size={16} color={accentColor} />
                </div>
                <div className="hidden sm:block">
                  <div className="text-white font-bold text-xs">Sv. {progress.level.level}</div>
                  <div className="text-white/40 text-[10px]">{progress.level.title}</div>
                </div>
              </div>

              {/* Divider */}
              <div className="w-px h-8 bg-white/10" />

              {/* Progress bar */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-white/60 text-[10px] md:text-xs font-medium">
                    Keşif Yolculuğun
                  </span>
                  <span className="text-white font-bold text-xs md:text-sm">
                    %{progress.overallProgress}
                  </span>
                </div>
                <div className="h-1.5 md:h-2 bg-white/8 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full relative"
                    style={{
                      background: `linear-gradient(90deg, ${accentColor}, ${isKids ? '#F97316' : '#6D28D9'})`,
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress.overallProgress}%` }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 1 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
                    />
                  </motion.div>
                </div>
              </div>

              {/* Divider */}
              <div className="w-px h-8 bg-white/10 hidden md:block" />

              {/* Stats */}
              <div className="hidden md:flex items-center gap-4">
                <div className="text-center">
                  <div className="text-white font-bold text-sm">{progress.completedScales}</div>
                  <div className="text-white/40 text-[10px]">Test</div>
                </div>
                <div className="text-center">
                  <div className="text-white font-bold text-sm">{progress.completedCategoryCount}</div>
                  <div className="text-white/40 text-[10px]">Kategori</div>
                </div>
              </div>

              {/* Journey link */}
              <motion.button
                onClick={() => router.push('/dashboard/journey')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1 px-3 py-1.5 md:px-4 md:py-2 rounded-xl text-xs font-semibold text-white/90 pointer-events-auto"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}50, ${accentColor}25)`,
                  border: `1px solid ${accentColor}30`,
                }}
              >
                <span className="hidden sm:inline">Harita</span>
                <ChevronRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ─── Not Authenticated Overlay ─── */}
        {!progress.isAuthenticated && (
          <div className="absolute inset-0 z-30 flex items-center justify-center">
            <div
              className="absolute inset-0"
              style={{
                backdropFilter: 'blur(4px)',
                background: 'rgba(0,0,0,0.2)',
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="relative text-center px-6"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}15)`,
                  border: `1px solid ${accentColor}25`,
                }}
              >
                <MapPin size={24} color={accentColor} strokeWidth={1.5} />
              </motion.div>
              <h3 className="text-white font-bold text-lg md:text-xl mb-2 tracking-tight">
                Keşif Yolculuğun
              </h3>
              <p className="text-white/50 text-sm mb-5 max-w-xs mx-auto">
                Giriş yap, testleri tamamla ve zirveye ulaş.
              </p>
              <SignInButton mode="modal">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white"
                  style={{
                    background: `linear-gradient(135deg, ${accentColor}, ${isKids ? '#EA580C' : '#6D28D9'})`,
                    boxShadow: `0 4px 20px ${accentColor}40`,
                  }}
                >
                  Giriş Yap
                </motion.button>
              </SignInButton>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

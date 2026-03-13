'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  MapPin,
  Flag,
  Trophy,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Mountain,
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useJourneyProgress } from '@/hooks/useJourneyProgress';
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

// ─── Short Category Names ───
const SHORT_NAMES: Record<string, string> = {
  // Pusula
  'ask-hayati': 'Aşk Hayatı',
  'kariyer-basari': 'Kariyer',
  'kisisel-gelisim': 'Gelişim',
  'zihinsel-saglik': 'Zihinsel',
  'sosyal-hayat': 'Sosyal',
  'ebeveynlik': 'Ebeveynlik',
  // Kids
  'mizac-duygu-dunyasi': 'Mizaç',
  'sosyal-oyun-becerileri': 'Sosyal',
  'ogrenme-zeka-gelisim': 'Öğrenme',
  'baglanma-ebeveynlik': 'Bağlanma',
  'davranis-duzenleme': 'Davranış',
};

// ─── Category Icon Renderer ───
function CategoryIcon({
  categoryId,
  size = 18,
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
  size = 18,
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

// ─── SVG Route Path Builder ───
function buildRoutePath(
  nodeCount: number,
  width: number,
  height: number,
  padding: { top: number; bottom: number; left: number; right: number }
): { path: string; nodePositions: Array<{ x: number; y: number }> } {
  const startX = padding.left;
  const startY = height - padding.bottom;
  const endX = width - padding.right;
  const endY = padding.top;
  const usableWidth = endX - startX;
  const usableHeight = startY - endY;

  const totalNodes = nodeCount + 1; // +1 for summit
  const positions: Array<{ x: number; y: number }> = [];

  for (let i = 0; i < totalNodes; i++) {
    const t = i / (totalNodes - 1);
    // Gentle sine wave for natural path feel
    const waveAmplitude = usableHeight * 0.04;
    const waveOffset = Math.sin(t * Math.PI * 2) * waveAmplitude;

    const x = startX + t * usableWidth;
    const y = startY - t * usableHeight + waveOffset;
    positions.push({ x, y });
  }

  // Build cubic bezier SVG path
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

// ─── Main Component ───
export default function JourneyHeroMap({ variant = 'pusula' }: JourneyHeroMapProps) {
  const router = useRouter();
  const progress = useJourneyProgress(variant);
  const isKids = variant === 'kids';

  const categoryOrder = isKids ? KIDS_CATEGORY_ORDER : PUSULA_CATEGORY_ORDER;

  // SVG dimensions for path only
  const svgWidth = 1000;
  const svgHeight = 320;
  const pathPadding = { top: 70, bottom: 80, left: 80, right: 80 };

  const { path: routePath, nodePositions } = buildRoutePath(
    categoryOrder.length,
    svgWidth,
    svgHeight,
    pathPadding
  );

  // Active camp index
  const activeIndex = progress.camps.findIndex((c) => c.completedCount < c.totalCount);

  // Colors
  const skyGradient = isKids
    ? ['#0284C7', '#0EA5E9', '#38BDF8', '#7DD3FC', '#BAE6FD', '#E0F2FE']
    : ['#030712', '#0C0A1F', '#1A1145', '#251C5E', '#312E81', '#4338CA'];

  const pathActiveColor = isKids ? '#F59E0B' : '#8B5CF6';
  const accentColor = isKids ? '#F59E0B' : '#8B5CF6';
  const accentSecondary = isKids ? '#EA580C' : '#6D28D9';

  // ─── Loading State ───
  if (progress.loading) {
    return (
      <div className="relative w-full rounded-3xl overflow-hidden mb-8" style={{ minHeight: '400px' }}>
        <div
          className="absolute inset-0"
          style={{
            background: isKids
              ? 'linear-gradient(160deg, #0284C7, #0EA5E9, #38BDF8)'
              : 'linear-gradient(160deg, #030712, #0C0A1F, #1A1145)',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="w-10 h-10 rounded-full border-2 border-white/20 border-t-white/80"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative w-full rounded-3xl overflow-hidden mb-8"
      style={{ minHeight: '480px' }}
    >
      {/* ═══════════════════════════ BACKGROUND ═══════════════════════════ */}
      <div className="absolute inset-0">
        {/* Sky gradient - rich & deep */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(175deg, ${skyGradient[0]} 0%, ${skyGradient[1]} 12%, ${skyGradient[2]} 28%, ${skyGradient[3]} 48%, ${skyGradient[4]} 72%, ${skyGradient[5]} 100%)`,
          }}
        />

        {/* Stars (Pusula night sky) */}
        {!isKids &&
          [...Array(45)].map((_, i) => (
            <motion.div
              key={`star-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5 + Math.random() * 0.5, 0.1, 0.7, 0] }}
              transition={{
                duration: 3 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 4,
              }}
              className="absolute rounded-full bg-white"
              style={{
                width: `${1 + Math.random() * 2}px`,
                height: `${1 + Math.random() * 2}px`,
                left: `${2 + Math.random() * 96}%`,
                top: `${2 + Math.random() * 30}%`,
              }}
            />
          ))}

        {/* Moon (Pusula) / Sun (Kids) */}
        {isKids ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute top-6 right-10 w-16 h-16 md:w-20 md:h-20"
          >
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full rounded-full"
              style={{
                background: 'linear-gradient(135deg, #FDE68A 0%, #FBBF24 40%, #F59E0B 100%)',
                boxShadow:
                  '0 0 50px rgba(251,191,36,0.5), 0 0 100px rgba(251,191,36,0.2), 0 0 150px rgba(251,191,36,0.1)',
              }}
            />
            {/* Sun rays */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`ray-${i}`}
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
                className="absolute top-1/2 left-1/2 origin-bottom"
                style={{
                  width: '2px',
                  height: '200%',
                  background: 'linear-gradient(to top, transparent, rgba(251,191,36,0.2), transparent)',
                  transform: `translate(-50%, -100%) rotate(${i * 45}deg)`,
                }}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute top-6 right-12 w-12 h-12 md:w-14 md:h-14 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #E2E8F0, #F8FAFC)',
              boxShadow: '0 0 40px rgba(226,232,240,0.3), 0 0 80px rgba(226,232,240,0.1)',
            }}
          >
            <div
              className="absolute top-0.5 right-0 w-9 h-9 md:w-10 md:h-10 rounded-full"
              style={{ background: skyGradient[1] }}
            />
          </motion.div>
        )}

        {/* ─── Mountain Silhouettes (3 layers, MUCH more visible) ─── */}
        <svg
          viewBox="0 0 1000 480"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            {/* Back Mountain */}
            <linearGradient id="hmBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isKids ? '#059669' : '#312E81'} stopOpacity="0.35" />
              <stop offset="60%" stopColor={isKids ? '#10B981' : '#4338CA'} stopOpacity="0.25" />
              <stop offset="100%" stopColor={isKids ? '#10B981' : '#4338CA'} stopOpacity="0.15" />
            </linearGradient>
            {/* Mid Mountain */}
            <linearGradient id="hmMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isKids ? '#047857' : '#1E1B4B'} stopOpacity="0.50" />
              <stop offset="50%" stopColor={isKids ? '#059669' : '#312E81'} stopOpacity="0.35" />
              <stop offset="100%" stopColor={isKids ? '#059669' : '#312E81'} stopOpacity="0.20" />
            </linearGradient>
            {/* Front Mountain */}
            <linearGradient id="hmFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isKids ? '#065F46' : '#0F0A2E'} stopOpacity="0.70" />
              <stop offset="40%" stopColor={isKids ? '#047857' : '#1A1145'} stopOpacity="0.55" />
              <stop offset="100%" stopColor={isKids ? '#047857' : '#1A1145'} stopOpacity="0.30" />
            </linearGradient>
            {/* Snow */}
            <linearGradient id="hmSnow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
            </linearGradient>
            {/* Route Glow */}
            <filter id="routeGlow">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Route Gradient */}
            <linearGradient id="routeGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor={accentColor} />
              <stop offset="100%" stopColor={accentSecondary} />
            </linearGradient>
          </defs>

          {/* Back mountain layer */}
          <path
            d="M0 380 Q60 310,140 330 Q220 260,320 300 Q400 220,480 200 Q540 250,620 280 Q720 200,820 250 Q880 220,940 270 L1000 290 L1000 480 L0 480 Z"
            fill="url(#hmBack)"
          />
          {/* Mid mountain layer */}
          <path
            d="M0 400 Q80 350,180 360 Q280 300,380 330 Q440 260,520 240 Q580 280,660 310 Q760 260,860 300 Q920 270,1000 310 L1000 480 L0 480 Z"
            fill="url(#hmMid)"
          />
          {/* Front mountain layer */}
          <path
            d="M0 430 Q100 390,220 400 Q340 350,450 370 Q500 310,570 290 Q630 330,720 350 Q820 310,920 340 L1000 360 L1000 480 L0 480 Z"
            fill="url(#hmFront)"
          />
          {/* Snow peaks */}
          <path d="M480 370 Q500 330,530 240 Q555 320,575 370 Z" fill="url(#hmSnow)" opacity="0.6" />
          <path d="M810 340 Q830 300,850 270 Q865 300,880 340 Z" fill="url(#hmSnow)" opacity="0.45" />
          <path d="M135 330 Q150 305,170 285 Q185 305,195 330 Z" fill="url(#hmSnow)" opacity="0.3" />
        </svg>

        {/* Clouds */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`cloud-${i}`}
            initial={{ x: '-20%', opacity: 0 }}
            animate={{ x: ['0%', '120%'], opacity: [0, 0.35, 0.35, 0] }}
            transition={{
              duration: 55 + i * 20,
              repeat: Infinity,
              delay: i * 12,
              ease: 'linear',
            }}
            className="absolute"
            style={{ top: `${8 + i * 7}%` }}
          >
            <div
              className="rounded-full"
              style={{
                width: `${50 + i * 15}px`,
                height: `${18 + i * 5}px`,
                background: isKids ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.05)',
                filter: 'blur(3px)',
              }}
            />
          </motion.div>
        ))}

        {/* Ambient glow at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32"
          style={{
            background: isKids
              ? 'linear-gradient(to top, rgba(2,132,199,0.3), transparent)'
              : 'linear-gradient(to top, rgba(3,7,18,0.5), transparent)',
          }}
        />
      </div>

      {/* ═══════════════════════════ SVG ROUTE PATH (only) ═══════════════════════════ */}
      <div className="absolute inset-0" style={{ zIndex: 5 }}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="absolute w-full"
          style={{ top: '8%', height: '58%' }}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Background trail (dashed) */}
          <path
            d={routePath}
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="4"
            strokeDasharray="3 6"
            strokeLinecap="round"
          />

          {/* Progress fill with glow */}
          <motion.path
            d={routePath}
            fill="none"
            stroke="url(#routeGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#routeGlow)"
            initial={{ pathLength: 0 }}
            animate={{
              pathLength: progress.isAuthenticated ? progress.overallProgress / 100 : 0.12,
            }}
            transition={{ duration: 2.5, ease: 'easeOut', delay: 0.5 }}
          />

          {/* Moving particle */}
          {progress.isAuthenticated && progress.overallProgress > 0 && (
            <motion.circle
              r="5"
              fill={isKids ? '#FDE68A' : '#C4B5FD'}
              filter="url(#routeGlow)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 3 }}
            >
              <animateMotion
                dur="10s"
                repeatCount="indefinite"
                path={routePath}
                keyPoints={`0;${Math.min(progress.overallProgress / 100, 1)}`}
                keyTimes="0;1"
                calcMode="linear"
              />
            </motion.circle>
          )}
        </svg>
      </div>

      {/* ═══════════════════════════ HTML CATEGORY CARDS (Glassmorphism) ═══════════════════════════ */}
      <div className="absolute inset-0" style={{ zIndex: 10 }}>
        <div className="relative w-full h-full">
          {progress.camps.map((camp, i) => {
            const pos = nodePositions[i];
            if (!pos) return null;
            const theme = getCategoryTheme(camp.categoryId, variant);
            const isComplete = camp.completedCount >= camp.totalCount;
            const isActive = !progress.allComplete && activeIndex === i;
            const pct = camp.totalCount > 0 ? camp.completedCount / camp.totalCount : 0;

            // Convert SVG coordinates to percentage positions
            const leftPct = (pos.x / svgWidth) * 100;
            const topPct = 8 + ((pos.y / svgHeight) * 58); // Match SVG container position

            // Zigzag: alternate above/below the path
            const isAbove = i % 2 === 0;
            const verticalOffset = isAbove ? -70 : 30;

            const shortName = SHORT_NAMES[camp.categoryId] || camp.categoryName;

            return (
              <motion.div
                key={camp.categoryId}
                initial={{ opacity: 0, scale: 0.7, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                className="absolute"
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  transform: `translate(-50%, ${verticalOffset}px)`,
                }}
              >
                {/* Connector line from card to path point */}
                <div
                  className="absolute left-1/2 -translate-x-1/2"
                  style={{
                    width: '2px',
                    height: `${Math.abs(verticalOffset) - 8}px`,
                    background: `linear-gradient(${isAbove ? 'to top' : 'to bottom'}, ${theme.accent}50, transparent)`,
                    top: isAbove ? 'auto' : '100%',
                    bottom: isAbove ? '-2px' : 'auto',
                  }}
                />

                {/* Glass Card */}
                <motion.div
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className="relative cursor-pointer"
                  style={{ width: 'max-content', maxWidth: '140px', minWidth: '110px' }}
                >
                  <div
                    className="rounded-2xl px-3 py-2.5 backdrop-blur-xl"
                    style={{
                      background: isComplete
                        ? 'rgba(74,222,128,0.12)'
                        : isActive
                          ? `${theme.accent}18`
                          : 'rgba(255,255,255,0.07)',
                      border: isComplete
                        ? '1.5px solid rgba(74,222,128,0.35)'
                        : isActive
                          ? `1.5px solid ${theme.accent}50`
                          : '1px solid rgba(255,255,255,0.12)',
                      boxShadow: isActive
                        ? `0 4px 20px ${theme.accent}25, 0 0 30px ${theme.accent}10`
                        : isComplete
                          ? '0 4px 20px rgba(74,222,128,0.15)'
                          : '0 4px 16px rgba(0,0,0,0.15)',
                    }}
                  >
                    {/* Icon + Name row */}
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div
                        className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: isComplete
                            ? 'rgba(74,222,128,0.2)'
                            : `${theme.accent}20`,
                        }}
                      >
                        {isComplete ? (
                          <CheckCircle2
                            size={14}
                            className="text-green-400"
                            strokeWidth={2.5}
                          />
                        ) : (
                          <CategoryIcon
                            categoryId={camp.categoryId}
                            size={13}
                            color={isActive ? theme.accent : 'rgba(255,255,255,0.6)'}
                          />
                        )}
                      </div>
                      <span
                        className="text-[11px] md:text-xs font-bold leading-tight truncate"
                        style={{
                          color: isComplete
                            ? '#4ADE80'
                            : isActive
                              ? '#fff'
                              : 'rgba(255,255,255,0.6)',
                        }}
                      >
                        {shortName}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-white/8 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: isComplete
                              ? 'linear-gradient(90deg, #4ADE80, #22C55E)'
                              : `linear-gradient(90deg, ${theme.accent}, ${theme.accent}CC)`,
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct * 100}%` }}
                          transition={{
                            duration: 1.2,
                            ease: 'easeOut',
                            delay: 0.5 + i * 0.12,
                          }}
                        />
                      </div>
                      <span
                        className="text-[9px] font-bold tabular-nums flex-shrink-0"
                        style={{
                          color: isComplete
                            ? '#4ADE80'
                            : 'rgba(255,255,255,0.4)',
                        }}
                      >
                        {camp.completedCount}/{camp.totalCount}
                      </span>
                    </div>
                  </div>

                  {/* Active "Buradasın" marker */}
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="absolute -top-7 left-1/2 -translate-x-1/2"
                    >
                      <motion.div
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="flex flex-col items-center"
                      >
                        <MapPin
                          size={20}
                          fill={theme.accent}
                          color="#fff"
                          strokeWidth={1.5}
                        />
                        <div
                          className="mt-0.5 px-2 py-0.5 rounded-full text-[8px] font-bold whitespace-nowrap"
                          style={{
                            background: `${theme.accent}20`,
                            color: theme.accent,
                            border: `1px solid ${theme.accent}30`,
                          }}
                        >
                          Buradasın
                        </div>
                      </motion.div>
                    </motion.div>
                  )}

                  {/* Active glow pulse */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      animate={{
                        boxShadow: [
                          `0 0 0px ${theme.accent}00`,
                          `0 0 20px ${theme.accent}30`,
                          `0 0 0px ${theme.accent}00`,
                        ],
                      }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                </motion.div>
              </motion.div>
            );
          })}

          {/* ─── Summit ─── */}
          {nodePositions.length > 0 &&
            (() => {
              const summitPos = nodePositions[nodePositions.length - 1];
              const leftPct = (summitPos.x / svgWidth) * 100;
              const topPct = 8 + ((summitPos.y / svgHeight) * 58);
              // Summit always above
              const verticalOffset = -80;

              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  className="absolute"
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: `translate(-50%, ${verticalOffset}px)`,
                  }}
                >
                  {/* Connector */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2"
                    style={{
                      width: '2px',
                      height: `${Math.abs(verticalOffset) - 10}px`,
                      background: progress.allComplete
                        ? 'linear-gradient(to top, #FBBF2450, transparent)'
                        : 'linear-gradient(to top, rgba(255,255,255,0.15), transparent)',
                      bottom: '-2px',
                    }}
                  />

                  <motion.div
                    animate={
                      progress.allComplete
                        ? { y: [0, -4, 0], scale: [1, 1.05, 1] }
                        : { y: [0, -2, 0] }
                    }
                    transition={{
                      duration: progress.allComplete ? 2.5 : 5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="flex flex-col items-center"
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center"
                      style={{
                        background: progress.allComplete
                          ? 'linear-gradient(135deg, rgba(251,191,36,0.3), rgba(245,158,11,0.15))'
                          : 'rgba(255,255,255,0.06)',
                        border: progress.allComplete
                          ? '1.5px solid rgba(251,191,36,0.4)'
                          : '1px solid rgba(255,255,255,0.12)',
                        boxShadow: progress.allComplete
                          ? '0 4px 25px rgba(251,191,36,0.25)'
                          : 'none',
                      }}
                    >
                      {progress.allComplete ? (
                        <Trophy size={22} className="text-yellow-400" strokeWidth={2} />
                      ) : (
                        <Flag size={18} color="rgba(255,255,255,0.4)" strokeWidth={2} />
                      )}
                    </div>
                    <span
                      className="mt-1.5 text-[10px] md:text-[11px] font-bold tracking-widest uppercase"
                      style={{
                        color: progress.allComplete ? '#FCD34D' : 'rgba(255,255,255,0.3)',
                        textShadow: progress.allComplete
                          ? '0 0 15px rgba(252,211,77,0.4)'
                          : '0 1px 3px rgba(0,0,0,0.3)',
                      }}
                    >
                      {progress.allComplete ? 'Tamamlandı!' : 'Zirve'}
                    </span>
                  </motion.div>

                  {/* Gold halo when complete */}
                  {progress.allComplete && (
                    <motion.div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-12 rounded-2xl pointer-events-none"
                      animate={{
                        boxShadow: [
                          '0 0 0px rgba(251,191,36,0)',
                          '0 0 30px rgba(251,191,36,0.3)',
                          '0 0 0px rgba(251,191,36,0)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              );
            })()}
        </div>
      </div>

      {/* ═══════════════════════════ STATS BAR (Bottom) ═══════════════════════════ */}
      {progress.isAuthenticated && (
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="absolute bottom-5 left-5 right-5"
          style={{ zIndex: 20 }}
        >
          <div
            className="backdrop-blur-2xl rounded-2xl px-5 py-4 md:px-7 md:py-5 flex items-center gap-5 md:gap-7"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow:
                '0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}
          >
            {/* Level badge */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}40, ${accentColor}15)`,
                  border: `1px solid ${accentColor}35`,
                  boxShadow: `0 2px 12px ${accentColor}20`,
                }}
              >
                <LevelIcon iconName={progress.level.iconName} size={20} color={accentColor} />
              </div>
              <div className="hidden sm:block">
                <div className="text-white font-bold text-sm">Sv. {progress.level.level}</div>
                <div className="text-white/40 text-[11px]">{progress.level.title}</div>
              </div>
            </div>

            {/* Divider */}
            <div className="w-px h-9 bg-white/10" />

            {/* Progress bar */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white/60 text-[11px] md:text-xs font-medium">
                  Keşif Yolculuğun
                </span>
                <span className="text-white font-bold text-sm md:text-base tabular-nums">
                  %{progress.overallProgress}
                </span>
              </div>
              <div className="h-2 md:h-2.5 bg-white/8 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full relative"
                  style={{
                    background: `linear-gradient(90deg, ${accentColor}, ${accentSecondary})`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress.overallProgress}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut', delay: 1 }}
                >
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ x: ['-100%', '250%'] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: 'linear',
                      repeatDelay: 5,
                    }}
                  />
                </motion.div>
              </div>
            </div>

            {/* Divider */}
            <div className="w-px h-9 bg-white/10 hidden md:block" />

            {/* Stats */}
            <div className="hidden md:flex items-center gap-5">
              <div className="text-center">
                <div className="text-white font-bold text-base tabular-nums">
                  {progress.completedScales}
                </div>
                <div className="text-white/40 text-[10px] font-medium">Test</div>
              </div>
              <div className="text-center">
                <div className="text-white font-bold text-base tabular-nums">
                  {progress.completedCategoryCount}
                </div>
                <div className="text-white/40 text-[10px] font-medium">Kategori</div>
              </div>
            </div>

            {/* Journey link button */}
            <motion.button
              onClick={() => router.push('/dashboard/journey')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-4 py-2 md:px-5 md:py-2.5 rounded-xl text-xs md:text-sm font-semibold text-white"
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${accentSecondary})`,
                boxShadow: `0 4px 16px ${accentColor}35`,
              }}
            >
              <Mountain size={15} strokeWidth={2} />
              <span className="hidden sm:inline">Harita</span>
              <ChevronRight size={14} />
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* ═══════════════════════════ NOT AUTHENTICATED OVERLAY ═══════════════════════════ */}
      {!progress.isAuthenticated && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 30 }}>
          <div
            className="absolute inset-0"
            style={{
              backdropFilter: 'blur(8px)',
              background: 'rgba(0,0,0,0.35)',
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 20 }}
            className="relative text-center px-8"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}10)`,
                border: `1.5px solid ${accentColor}25`,
                boxShadow: `0 4px 25px ${accentColor}15`,
              }}
            >
              <MapPin size={28} color={accentColor} strokeWidth={1.5} />
            </motion.div>
            <h3 className="text-white font-bold text-xl md:text-2xl mb-2.5 tracking-tight">
              Keşif Yolculuğun
            </h3>
            <p className="text-white/45 text-sm md:text-base mb-6 max-w-sm mx-auto leading-relaxed">
              Giriş yap, testleri tamamla ve zirveye ulaş.
            </p>
            <SignInButton mode="modal">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-xl font-semibold text-sm md:text-base text-white"
                style={{
                  background: `linear-gradient(135deg, ${accentColor}, ${accentSecondary})`,
                  boxShadow: `0 6px 25px ${accentColor}40`,
                }}
              >
                Giriş Yap
              </motion.button>
            </SignInButton>
          </motion.div>
        </div>
      )}
    </div>
  );
}

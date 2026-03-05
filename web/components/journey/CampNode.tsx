'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, CheckCircle2, ChevronDown, Play, Sparkles } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { getCategoryTheme } from '@/lib/categoryTheme';
import { categoryIconMap } from '@/lib/icons';

interface ScaleStatus {
  scaleId: string;
  scaleName: string;
  completed: boolean;
}

interface CampNodeProps {
  categoryId: string;
  categoryName: string;
  scales: ScaleStatus[];
  index: number;
  side: 'left' | 'right';
  variant?: 'pusula' | 'kids';
  isPremium: boolean;
  isActive: boolean; // Kullanıcının en son konumu bu kampta mı?
}

export default function CampNode({
  categoryId,
  categoryName,
  scales,
  index,
  side,
  variant = 'pusula',
  isPremium,
  isActive,
}: CampNodeProps) {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const theme = getCategoryTheme(categoryId, variant);

  const completedCount = scales.filter((s) => s.completed).length;
  const totalCount = scales.length;
  const isComplete = completedCount >= totalCount;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const isKids = variant === 'kids';
  const basePath = isKids ? '/pusula-kids' : '/pusula';

  return (
    <motion.div
      initial={{ opacity: 0, x: side === 'left' ? -40 : 40, scale: 0.85 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ delay: 0.3 + index * 0.15, type: 'spring', stiffness: 120, damping: 18 }}
      className={`relative w-[44%] md:w-[42%] ${side === 'right' ? 'ml-auto' : ''}`}
    >
      {/* Kamp bağlantı noktası (patika ile birleşim) */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 z-10 ${
          isComplete
            ? 'bg-green-400 border-green-300 shadow-lg shadow-green-400/40'
            : isActive
            ? `border-white shadow-lg`
            : 'bg-white/20 border-white/30'
        }`}
        style={{
          [side === 'left' ? 'right' : 'left']: '-8px',
          backgroundColor: isActive && !isComplete ? theme.accent : undefined,
          boxShadow: isActive ? `0 0 12px ${theme.accent}60` : undefined,
        }}
      />

      {/* Kamp Kartı */}
      <motion.div
        whileHover={{ scale: 1.03, y: -4 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setExpanded(!expanded)}
        className={`relative cursor-pointer rounded-2xl overflow-hidden transition-all ${
          isComplete
            ? 'ring-2 ring-green-400/40'
            : isActive
            ? 'ring-2'
            : ''
        }`}
        style={{
          // @ts-expect-error -- Tailwind ring-color uses --tw-ring-color CSS var
          '--tw-ring-color': isActive && !isComplete ? `${theme.accent}60` : undefined,
        }}
      >
        {/* Glassmorphism arka plan */}
        <div
          className={`backdrop-blur-xl border rounded-2xl p-3.5 md:p-4 ${
            isComplete
              ? 'bg-green-500/10 border-green-400/30'
              : isActive
              ? 'bg-white/15 border-white/30'
              : 'bg-white/8 border-white/15'
          }`}
        >
          {/* Başlık satırı */}
          <div className="flex items-center gap-2.5 mb-2">
            {/* Kategori ikonu */}
            <div
              className="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
              style={{
                background: `linear-gradient(135deg, ${theme.accent}30, ${theme.accent}15)`,
                border: `1px solid ${theme.accent}40`,
              }}
            >
              {(() => {
                const iconName = categoryIconMap[categoryId] as keyof typeof LucideIcons;
                const IconComp = iconName
                  ? (LucideIcons[iconName] as React.ComponentType<{ size: number; color: string; strokeWidth: number }>)
                  : null;
                return IconComp ? (
                  <IconComp size={18} color={theme.accent} strokeWidth={2} />
                ) : (
                  <Sparkles size={18} color={theme.accent} strokeWidth={2} />
                );
              })()}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-xs md:text-sm leading-tight truncate">
                {categoryName}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className="text-[10px] md:text-xs font-bold"
                  style={{ color: isComplete ? '#4ADE80' : theme.accent }}
                >
                  {completedCount}/{totalCount}
                </span>
                {isComplete && (
                  <CheckCircle2 className="w-3 h-3 text-green-400" />
                )}
              </div>
            </div>

            {/* Genişlet/Daralt */}
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              className="text-white/50"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </div>

          {/* Mini ilerleme çubuğu */}
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 + index * 0.1 }}
              className="h-full rounded-full"
              style={{
                background: isComplete
                  ? 'linear-gradient(to right, #4ADE80, #22C55E)'
                  : `linear-gradient(to right, ${theme.accent}, ${theme.accentLight})`,
              }}
            />
          </div>
        </div>

        {/* Genişletilmiş ölçek listesi */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="backdrop-blur-xl bg-white/8 border-t border-white/10 rounded-b-2xl px-3.5 py-2.5 space-y-1.5">
                {scales.map((scale, si) => {
                  const isLocked = !isPremium && si >= 2 && !scale.completed;

                  return (
                    <motion.div
                      key={scale.scaleId}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: si * 0.05 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isLocked) {
                          if (scale.completed) {
                            // Sonucu göster
                          } else {
                            router.push(`${basePath}/${categoryId}`);
                          }
                        }
                      }}
                      className={`flex items-center gap-2 py-1.5 px-2 rounded-lg transition-all text-xs md:text-sm ${
                        isLocked
                          ? 'opacity-40 cursor-not-allowed'
                          : 'cursor-pointer hover:bg-white/10'
                      }`}
                    >
                      {/* Durum ikonu */}
                      {scale.completed ? (
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${theme.accent}30` }}
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5"
                            style={{ color: theme.accent }}
                          />
                        </div>
                      ) : isLocked ? (
                        <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                          <Lock className="w-3 h-3 text-white/40" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-white/30 flex items-center justify-center flex-shrink-0">
                          <Play className="w-2.5 h-2.5 text-white/50 ml-0.5" />
                        </div>
                      )}

                      {/* Ölçek adı */}
                      <span
                        className={`flex-1 truncate ${
                          scale.completed
                            ? 'text-white/90 font-medium'
                            : isLocked
                            ? 'text-white/30'
                            : 'text-white/60'
                        }`}
                      >
                        {scale.scaleName}
                      </span>

                      {/* Kilit etiketi */}
                      {isLocked && (
                        <span className="text-[9px] text-yellow-400/70 font-bold">PRO</span>
                      )}
                    </motion.div>
                  );
                })}

                {/* Kategori sayfasına git */}
                <motion.button
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`${basePath}/${categoryId}`);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-1 py-2 rounded-lg text-xs font-bold text-white/90 transition-all"
                  style={{
                    background: `linear-gradient(135deg, ${theme.accent}40, ${theme.accent}20)`,
                    border: `1px solid ${theme.accent}30`,
                  }}
                >
                  Keşfet →
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Tamamlama efekti — altın parıltı */}
      {isComplete && (
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -inset-1 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${theme.accent}15 0%, transparent 70%)`,
          }}
        />
      )}
    </motion.div>
  );
}

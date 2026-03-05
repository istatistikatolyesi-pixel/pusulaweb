'use client';

import { motion } from 'framer-motion';

interface MountainPathProps {
  /** Toplam kategori sayısı */
  totalStops: number;
  /** 0-100 arası genel ilerleme yüzdesi */
  progress: number;
  variant?: 'pusula' | 'kids';
}

/**
 * Dağda kıvrılarak yukarı çıkan SVG patika yolu.
 * Kamp noktaları (kategoriler) bu yol üzerine yerleştirilir.
 */
export default function MountainPath({
  totalStops,
  progress,
  variant = 'pusula',
}: MountainPathProps) {
  const isKids = variant === 'kids';

  // Her durak arası segment yüksekliği
  const segmentHeight = 100 / (totalStops + 1);

  // Kıvrımlı yolu oluştur — alttan yukarıya, sola-sağa zikzak
  const buildPath = () => {
    const points: string[] = [];
    const width = 300;
    const height = 1000;
    const marginX = 70;
    const startY = height - 40;
    const endY = 40;
    const stepY = (startY - endY) / (totalStops + 1);

    // Başlangıç noktası (alt orta)
    points.push(`M ${width / 2} ${startY}`);

    for (let i = 0; i <= totalStops; i++) {
      const y = startY - (i + 1) * stepY;
      const isLeft = i % 2 === 0;
      const x = isLeft ? marginX : width - marginX;
      const cpX = isLeft ? marginX + 30 : width - marginX - 30;
      const cpY1 = startY - (i + 0.5) * stepY;
      const cpY2 = y + stepY * 0.3;

      points.push(`C ${width / 2} ${cpY1}, ${cpX} ${cpY2}, ${x} ${y}`);
    }

    return points.join(' ');
  };

  const pathD = buildPath();

  return (
    <svg
      viewBox="0 0 300 1000"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full z-[2]"
    >
      <defs>
        {/* Tamamlanan bölüm gradyanı */}
        <linearGradient id="pathActive" x1="0" y1="1" x2="0" y2="0">
          {isKids ? (
            <>
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#EF4444" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="50%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#5B21B6" />
            </>
          )}
        </linearGradient>

        {/* Parlama filtresi */}
        <filter id="pathGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Arka plan yol — tamamlanmamış kısım (kesik çizgi) */}
      <path
        d={pathD}
        fill="none"
        stroke={isKids ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.12)'}
        strokeWidth="4"
        strokeDasharray="12 8"
        strokeLinecap="round"
      />

      {/* Tamamlanan kısım — animasyonlu dolma */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="url(#pathActive)"
        strokeWidth="5"
        strokeLinecap="round"
        filter="url(#pathGlow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: progress / 100 }}
        transition={{ duration: 2.5, ease: 'easeOut', delay: 0.5 }}
      />

      {/* Yol üzerindeki ışık parçacıkları */}
      {progress > 0 && (
        <motion.circle
          r="4"
          fill={isKids ? '#FCD34D' : '#C4B5FD'}
          filter="url(#pathGlow)"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 3 }}
        >
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            path={pathD}
            keyPoints={`0;${Math.min(progress / 100, 1)}`}
            keyTimes="0;1"
            calcMode="linear"
          />
        </motion.circle>
      )}
    </svg>
  );
}

/**
 * Kamp noktalarının dağ üzerindeki konumlarını hesapla.
 * MountainMap bileşeni tarafından kullanılır.
 */
export function getCampPositions(totalStops: number) {
  const positions: Array<{ x: string; y: string; side: 'left' | 'right' }> = [];
  const stepPercent = 100 / (totalStops + 1);

  for (let i = 0; i < totalStops; i++) {
    const y = 100 - (i + 1) * stepPercent;
    const isLeft = i % 2 === 0;
    positions.push({
      x: isLeft ? '8%' : '52%',
      y: `${y}%`,
      side: isLeft ? 'left' : 'right',
    });
  }

  return positions;
}

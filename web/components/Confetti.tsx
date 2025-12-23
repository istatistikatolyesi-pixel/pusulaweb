'use client';

import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

interface ConfettiProps {
  active: boolean;
  recycle?: boolean;
  duration?: number;
  colors?: string[];
}

export function ConfettiEffect({ 
  active, 
  recycle = false, 
  duration = 3000,
  colors = ['#F59E0B', '#EC4899', '#3B82F6', '#10B981', '#8B5CF6']
}: ConfettiProps) {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (active) {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
      setShowConfetti(true);

      if (!recycle) {
        const timer = setTimeout(() => {
          setShowConfetti(false);
        }, duration);

        return () => clearTimeout(timer);
      }
    } else {
      setShowConfetti(false);
    }
  }, [active, recycle, duration]);

  if (!showConfetti) return null;

  return (
    <Confetti
      width={windowSize.width}
      height={windowSize.height}
      recycle={recycle}
      numberOfPieces={200}
      colors={colors}
      gravity={0.3}
      initialVelocityY={20}
      wind={0.05}
    />
  );
}


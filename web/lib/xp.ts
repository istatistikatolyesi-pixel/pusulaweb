// XP ve Seviye Sistemi — mevcut veriden hesaplanır, veritabanı değişikliği yok

export const XP_PER_TEST = 100;
export const XP_PER_CATEGORY_COMPLETE = 250;
export const XP_PER_STREAK_DAY = 10;

export interface Level {
  level: number;
  xp: number;
  title: string;
  /** Lucide icon name for this level */
  iconName: string;
}

export const LEVELS: Level[] = [
  { level: 1, xp: 0, title: 'Yeni Keşifçi', iconName: 'Sprout' },
  { level: 2, xp: 200, title: 'Meraklı Ruh', iconName: 'Search' },
  { level: 3, xp: 500, title: 'Kaşif', iconName: 'Map' },
  { level: 4, xp: 1000, title: 'Yolcu', iconName: 'Compass' },
  { level: 5, xp: 1800, title: 'Pusula Ustası', iconName: 'Star' },
  { level: 6, xp: 2800, title: 'Derin Dalgıç', iconName: 'Waves' },
  { level: 7, xp: 4000, title: 'Kendini Tanıyan', iconName: 'Eye' },
  { level: 8, xp: 5500, title: 'Bilge Keşifçi', iconName: 'Crown' },
];

export function calculateXP(
  testCount: number,
  completedCategoryCount: number,
  longestStreak: number
): number {
  return (
    testCount * XP_PER_TEST +
    completedCategoryCount * XP_PER_CATEGORY_COMPLETE +
    longestStreak * XP_PER_STREAK_DAY
  );
}

export function getLevel(xp: number): Level {
  return [...LEVELS].reverse().find(l => xp >= l.xp) || LEVELS[0];
}

export function getNextLevel(xp: number): Level | null {
  const currentLevel = getLevel(xp);
  const nextIdx = LEVELS.findIndex(l => l.level === currentLevel.level) + 1;
  return nextIdx < LEVELS.length ? LEVELS[nextIdx] : null;
}

export function getProgressToNextLevel(xp: number): number {
  const current = getLevel(xp);
  const next = getNextLevel(xp);
  if (!next) return 100; // Maks seviye
  const range = next.xp - current.xp;
  const progress = xp - current.xp;
  return Math.min(Math.round((progress / range) * 100), 100);
}

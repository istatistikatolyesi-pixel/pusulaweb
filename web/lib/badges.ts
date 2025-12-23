// Rozet kazanma ve kontrol mantığı

import type { Badge } from '@/types/badges';
import { badges } from '@/types/badges';

interface BadgeCheckParams {
  userId: string;
  testCount: number;
  completedCategories: string[];
  currentStreak: number;
  allTestsCompleted: boolean;
  categoryId?: string;
}

/**
 * Kullanıcının kazandığı yeni rozetleri kontrol et ve döndür
 */
export async function checkAndAwardBadges(params: BadgeCheckParams): Promise<Badge[]> {
  const newBadges: Badge[] = [];
  
  // Test sayısı bazlı rozetler
  const testCountBadges = badges.filter(b => 
    b.requirement.type === 'test_count' && 
    typeof b.requirement.value === 'number' &&
    params.testCount >= b.requirement.value
  );
  
  for (const badge of testCountBadges) {
    // Veritabanından kontrol et - eğer yoksa yeni rozet
    const alreadyHas = await checkUserHasBadge(params.userId, badge.id);
    if (!alreadyHas) {
      newBadges.push(badge);
    }
  }
  
  // Kategori tamamlama rozetleri
  if (params.categoryId) {
    const categoryBadges = badges.filter(b => 
      b.requirement.type === 'category_complete' &&
      b.requirement.value === params.categoryId
    );
    
    for (const badge of categoryBadges) {
      const alreadyHas = await checkUserHasBadge(params.userId, badge.id);
      if (!alreadyHas && params.completedCategories.includes(params.categoryId)) {
        newBadges.push(badge);
      }
    }
  }
  
  // Streak rozetleri
  const streakBadges = badges.filter(b => 
    b.requirement.type === 'streak' &&
    typeof b.requirement.value === 'number' &&
    params.currentStreak >= b.requirement.value
  );
  
  for (const badge of streakBadges) {
    const alreadyHas = await checkUserHasBadge(params.userId, badge.id);
    if (!alreadyHas) {
      newBadges.push(badge);
    }
  }
  
  // Özel rozetler
  if (params.allTestsCompleted) {
    const allTestsBadge = badges.find(b => 
      b.requirement.type === 'special' && 
      b.requirement.value === 'all_tests'
    );
    if (allTestsBadge) {
      const alreadyHas = await checkUserHasBadge(params.userId, allTestsBadge.id);
      if (!alreadyHas) {
        newBadges.push(allTestsBadge);
      }
    }
  }
  
  return newBadges;
}

/**
 * Kullanıcının belirli bir rozeti var mı kontrol et
 */
async function checkUserHasBadge(userId: string, badgeId: string): Promise<boolean> {
  try {
    const response = await fetch(`/api/user/badges?userId=${userId}`);
    const data = await response.json();
    if (data.success && data.badges) {
      return data.badges.some((b: any) => b.badge_id === badgeId);
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Kullanıcının tüm rozetlerini getir
 */
export async function getUserBadges(userId: string): Promise<Badge[]> {
  try {
    const response = await fetch(`/api/user/badges?userId=${userId}`);
    const data = await response.json();
    if (data.success && data.badges) {
      return data.badges.map((ub: any) => badges.find(b => b.id === ub.badge_id)).filter(Boolean) as Badge[];
    }
    return [];
  } catch {
    return [];
  }
}

/**
 * Rozet kazanma animasyonu için hazırlık
 */
export function prepareBadgeAnimation(badge: Badge) {
  return {
    icon: badge.icon,
    name: badge.name,
    description: badge.description,
    gradient: badge.gradient,
    rarity: badge.rarity,
  };
}


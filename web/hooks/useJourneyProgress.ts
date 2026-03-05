'use client';

import { useUser } from '@clerk/nextjs';
import { useEffect, useState, useMemo } from 'react';
import { categories as pusulaCategories } from '@/data/pusula';
import { categories as kidsCategories } from '@/data/pusula-kids';
import {
  PUSULA_CATEGORY_ORDER,
  KIDS_CATEGORY_ORDER,
  getCategoryTheme,
} from '@/lib/categoryTheme';
import { calculateXP, getLevel, getProgressToNextLevel } from '@/lib/xp';
import type { TestResult } from '@/types/database';

export interface ScaleStatus {
  scaleId: string;
  scaleName: string;
  completed: boolean;
}

export interface CampData {
  categoryId: string;
  categoryName: string;
  scales: ScaleStatus[];
  completedCount: number;
  totalCount: number;
}

export interface JourneyProgress {
  // Data
  camps: CampData[];
  // Stats
  overallProgress: number;
  completedScales: number;
  totalScales: number;
  completedCategoryCount: number;
  allComplete: boolean;
  // XP
  totalXP: number;
  level: ReturnType<typeof getLevel>;
  levelProgress: number;
  // Streak
  streak: { current_streak: number; longest_streak: number };
  // Premium
  isPremium: boolean;
  // State
  loading: boolean;
  isAuthenticated: boolean;
}

export function useJourneyProgress(variant: 'pusula' | 'kids' = 'pusula'): JourneyProgress {
  const { user, isLoaded } = useUser();
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [streak, setStreak] = useState({ current_streak: 0, longest_streak: 0 });
  const [isPremium, setIsPremium] = useState(false);
  const [loading, setLoading] = useState(true);

  const isKids = variant === 'kids';
  const categories = isKids ? kidsCategories : pusulaCategories;
  const categoryOrder = isKids ? KIDS_CATEGORY_ORDER : PUSULA_CATEGORY_ORDER;

  useEffect(() => {
    if (!isLoaded) return;
    if (!user) {
      setLoading(false);
      return;
    }

    async function fetchData() {
      try {
        const [resultsRes, streakRes, profileRes] = await Promise.allSettled([
          fetch(`/api/user/results?userId=${user!.id}`).then((r) => r.json()),
          fetch('/api/user/streak').then((r) => r.json()),
          fetch(`/api/user/profile?userId=${user!.id}`).then((r) => r.json()),
        ]);

        if (resultsRes.status === 'fulfilled' && resultsRes.value.success) {
          setTestResults(resultsRes.value.results || []);
        }
        if (streakRes.status === 'fulfilled') {
          setStreak({
            current_streak: streakRes.value.current_streak ?? 0,
            longest_streak: streakRes.value.longest_streak ?? 0,
          });
        }
        if (profileRes.status === 'fulfilled' && profileRes.value.success) {
          setIsPremium(profileRes.value.profile?.is_premium ?? false);
        }
      } catch {
        // silently continue
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [isLoaded, user]);

  const camps: CampData[] = useMemo(() => {
    return categoryOrder
      .map((catId) => {
        const category = categories.find((c) => c.id === catId);
        if (!category) return null;

        const completedScaleIds = new Set(
          testResults.filter((r) => r.category_id === catId).map((r) => r.scale_id)
        );

        const scales: ScaleStatus[] = (category.scales || []).map((s) => ({
          scaleId: s.id,
          scaleName: s.title,
          completed: completedScaleIds.has(s.id),
        }));

        return {
          categoryId: catId,
          categoryName: category.title,
          scales,
          completedCount: scales.filter((s) => s.completed).length,
          totalCount: scales.length,
        };
      })
      .filter(Boolean) as CampData[];
  }, [categoryOrder, categories, testResults]);

  const totalScales = camps.reduce((sum, c) => sum + c.totalCount, 0);
  const completedScales = camps.reduce((sum, c) => sum + c.completedCount, 0);
  const overallProgress = totalScales > 0 ? Math.round((completedScales / totalScales) * 100) : 0;
  const completedCategoryCount = camps.filter((c) => c.completedCount >= c.totalCount).length;
  const allComplete = completedScales >= totalScales && totalScales > 0;

  const totalXP = calculateXP(completedScales, completedCategoryCount, streak.longest_streak);
  const level = getLevel(totalXP);
  const levelProgress = getProgressToNextLevel(totalXP);

  return {
    camps,
    overallProgress,
    completedScales,
    totalScales,
    completedCategoryCount,
    allComplete,
    totalXP,
    level,
    levelProgress,
    streak,
    isPremium,
    loading: !isLoaded || loading,
    isAuthenticated: isLoaded && !!user,
  };
}

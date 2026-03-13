// Supabase veritabanı sorguları

import { createClient } from './server';
import type { UserProfile, TestResult, Payment, UserStreak } from '@/types/database';

// Supabase client oluştur
const supabase = createClient();

// Kullanıcı profili oluştur veya getir
export async function getUserProfile(userId: string): Promise<UserProfile | null> {

  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  // Profil yoksa oluştur
  if (error && error.code === 'PGRST116') {
    const { data: newProfile, error: insertError } = await supabase
      .from('user_profiles')
      .insert({
        user_id: userId,
        is_premium: false,
        full_name: null,
        premium_purchased_at: null,
        premium_expires_at: null,
      })
      .select()
      .single();

    if (insertError) {
      console.error('Error creating user profile:', insertError);
      return null;
    }

    return newProfile as UserProfile;
  }

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data as UserProfile;
}

// Test sonucu kaydet
export async function saveTestResult(
  userId: string,
  categoryId: string,
  scaleId: string,
  totalScore: number,
  resultCategory: 'high' | 'medium' | 'low',
  resultTitle: string,
  resultContent: string,
  isPusulaKids: boolean = false
): Promise<TestResult | null> {

  const { data, error } = await supabase
    .from('test_results')
    .insert({
      user_id: userId,
      category_id: categoryId,
      scale_id: scaleId,
      total_score: totalScore,
      result_category: resultCategory,
      result_title: resultTitle,
      result_content: resultContent,
      is_pusula_kids: isPusulaKids,
      completed_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('Error saving test result:', error);
    return null;
  }

  return data as TestResult;
}

// Kullanıcının tüm test sonuçlarını getir
export async function getUserTestResults(userId: string): Promise<TestResult[]> {

  const { data, error } = await supabase
    .from('test_results')
    .select('*')
    .eq('user_id', userId)
    .order('completed_at', { ascending: false });

  if (error) {
    console.error('Error fetching test results:', error);
    return [];
  }

  return (data as TestResult[]) || [];
}

// Kullanıcının çözdüğü testleri kontrol et
export async function getCompletedTests(userId: string): Promise<Set<string>> {
  const results = await getUserTestResults(userId);
  return new Set(results.map(r => `${r.category_id}-${r.scale_id}`));
}

// Premium durumunu güncelle
export async function updatePremiumStatus(
  userId: string,
  isPremium: boolean,
  purchasedAt?: string
): Promise<boolean> {

  const updateData: Record<string, unknown> = {
    is_premium: isPremium,
    updated_at: new Date().toISOString(),
  };

  if (purchasedAt) {
    updateData.premium_purchased_at = purchasedAt;
    updateData.premium_expires_at = null;
  }

  const { error } = await supabase
    .from('user_profiles')
    .update(updateData)
    .eq('user_id', userId);

  if (error) {
    console.error('Error updating premium status:', error);
    return false;
  }

  return true;
}

// Ödeme kaydı oluştur
export async function createPayment(
  userId: string,
  stripePaymentId: string,
  amount: number,
  currency: string = 'try'
): Promise<Payment | null> {

  const { data, error } = await supabase
    .from('payments')
    .insert({
      user_id: userId,
      stripe_payment_id: stripePaymentId,
      amount,
      currency,
      status: 'pending' as const,
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating payment:', error);
    return null;
  }

  return data as Payment;
}

// Ödeme durumunu güncelle
export async function updatePaymentStatus(
  stripePaymentId: string,
  status: 'completed' | 'failed'
): Promise<boolean> {

  const { error } = await supabase
    .from('payments')
    .update({ status })
    .eq('stripe_payment_id', stripePaymentId);

  if (error) {
    console.error('Error updating payment status:', error);
    return false;
  }

  return true;
}

// Streak güncelle - test tamamlandığında çağrılır
export async function updateUserStreak(userId: string): Promise<number> {
  const today = new Date().toISOString().split('T')[0];

  const { data: existingStreak, error: fetchError } = await supabase
    .from('user_streaks')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (fetchError && fetchError.code === 'PGRST116') {
    await supabase.from('user_streaks').insert({
      user_id: userId,
      current_streak: 1,
      longest_streak: 1,
      last_activity_date: today,
      streak_freeze_count: 0,
    });
    return 1;
  }

  if (!existingStreak) return 1;

  const streak = existingStreak as UserStreak;

  if (streak.last_activity_date === today) {
    return streak.current_streak;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  const newStreak = streak.last_activity_date === yesterdayStr
    ? streak.current_streak + 1
    : 1;
  const newLongest = Math.max(newStreak, streak.longest_streak);

  await supabase.from('user_streaks').update({
    current_streak: newStreak,
    longest_streak: newLongest,
    last_activity_date: today,
  }).eq('user_id', userId);

  return newStreak;
}

// ConversationId ile ödeme kaydı getir (webhook doğrulama için)
export async function getPaymentByConversationId(conversationId: string): Promise<Payment | null> {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('stripe_payment_id', conversationId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null; // Not found
    console.error('Error fetching payment by conversationId:', error);
    return null;
  }

  return data as Payment;
}

// Streak bilgisini getir
export async function getUserStreak(userId: string): Promise<{ current_streak: number; longest_streak: number } | null> {
  const { data, error } = await supabase
    .from('user_streaks')
    .select('current_streak, longest_streak')
    .eq('user_id', userId)
    .single();

  if (error) return null;
  return data as { current_streak: number; longest_streak: number };
}


// Supabase veritabanı sorguları

import { createClient } from './server';
import type { UserProfile, TestResult, Payment, Database } from '@/types/database';

// Supabase client oluştur
const supabase = createClient();

// Kullanıcı profili oluştur veya getir
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  
  let { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  // Profil yoksa oluştur
  if (error && error.code === 'PGRST116') {
    const insertData = {
      user_id: userId,
      is_premium: false,
      full_name: null,
      premium_purchased_at: null,
      premium_expires_at: null,
    };
    const { data: newProfile, error: insertError } = await supabase
      .from('user_profiles')
      // @ts-ignore - Supabase tip tanımları sorunlu
      .insert(insertData)
      .select()
      .single();

    if (insertError) {
      console.error('Error creating user profile:', insertError);
      return null;
    }

    return newProfile;
  }

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data;
}

// Test sonucu kaydet
export async function saveTestResult(
  userId: string,
  categoryId: string,
  scaleId: string,
  totalScore: number,
  resultCategory: 'high' | 'medium' | 'low',
  resultTitle: string,
  resultContent: string
): Promise<TestResult | null> {

  const { data, error } = await supabase
    .from('test_results')
    // @ts-ignore - Supabase tip tanımları sorunlu
    .insert({
      user_id: userId,
      category_id: categoryId,
      scale_id: scaleId,
      total_score: totalScore,
      result_category: resultCategory,
      result_title: resultTitle,
      result_content: resultContent,
      completed_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('Error saving test result:', error);
    return null;
  }

  return data;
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

  return data || [];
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

  const updateData: any = {
    is_premium: isPremium,
    updated_at: new Date().toISOString(),
  };

  if (purchasedAt) {
    updateData.premium_purchased_at = purchasedAt;
    updateData.premium_expires_at = null; // Lifetime için null
  }

  const { error } = await supabase
    .from('user_profiles')
    // @ts-ignore - Supabase tip tanımları sorunlu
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
    // @ts-ignore - Supabase tip tanımları sorunlu
    .insert({
      user_id: userId,
      stripe_payment_id: stripePaymentId,
      amount,
      currency,
      status: 'pending',
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating payment:', error);
    return null;
  }

  return data;
}

// Ödeme durumunu güncelle
export async function updatePaymentStatus(
  stripePaymentId: string,
  status: 'completed' | 'failed'
): Promise<boolean> {

  const { error } = await supabase
    .from('payments')
    // @ts-ignore - Supabase tip tanımları sorunlu
    .update({ status })
    .eq('stripe_payment_id', stripePaymentId);

  if (error) {
    console.error('Error updating payment status:', error);
    return false;
  }

  return true;
}


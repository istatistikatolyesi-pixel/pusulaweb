// Premium kontrolü yardımcı fonksiyonları

/**
 * Kullanıcının premium durumunu kontrol et
 */
export async function checkPremiumStatus(userId: string): Promise<boolean> {
  try {
    const response = await fetch(`/api/user/profile?userId=${userId}`);
    const data = await response.json();
    
    if (data.success && data.profile) {
      return data.profile.is_premium || false;
    }
    
    return false;
  } catch (error) {
    console.error('Error checking premium status:', error);
    return false;
  }
}

/**
 * Test için premium gerekli mi kontrol et
 * Kategori başına ilk test ücretsiz, diğerleri premium
 */
export function requiresPremium(
  categoryId: string,
  scaleId: string,
  allCategories: Array<{ id: string; scales?: Array<{ id: string }> }>
): boolean {
  const category = allCategories.find(cat => cat.id === categoryId);
  
  if (!category || !category.scales || category.scales.length === 0) {
    return false;
  }

  // İlk test ücretsiz
  const firstScaleId = category.scales[0].id;
  return scaleId !== firstScaleId;
}


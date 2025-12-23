// Rozet tip tanımlamaları

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'discovery' | 'progress' | 'milestone' | 'special';
  requirement: {
    type: 'test_count' | 'category_complete' | 'streak' | 'score' | 'special';
    value: number | string;
  };
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  color: string;
  gradient: string;
}

export interface UserBadge {
  id: string;
  badgeId: string;
  userId: string;
  earnedAt: string;
  progress?: number;
  completed?: boolean;
}

// Keşif odaklı rozetler
export const badges: Badge[] = [
  // İlk Adımlar - Keşif Başlangıcı
  {
    id: 'first-step',
    name: 'İlk Adım',
    description: 'İlk testini tamamlayarak kendini keşfetme yolculuğuna başladın. Her yolculuk bir adımla başlar. 🌱',
    icon: '🌱',
    category: 'discovery',
    requirement: { type: 'test_count', value: 1 },
    rarity: 'common',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 'curious-soul',
    name: 'Meraklı Ruh',
    description: '5 test tamamladın. Merak, keşfin anahtarıdır. İç dünyanı keşfetme yolunda ilerliyorsun. 🔍',
    icon: '🔍',
    category: 'discovery',
    requirement: { type: 'test_count', value: 5 },
    rarity: 'common',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'explorer',
    name: 'Kaşif',
    description: '10 test tamamladın. Her test, seni kendine biraz daha yaklaştırıyor. Keşfetme yolculuğun devam ediyor. 🗺️',
    icon: '🗺️',
    category: 'discovery',
    requirement: { type: 'test_count', value: 10 },
    rarity: 'rare',
    color: '#8B5CF6',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'deep-diver',
    name: 'Derin Dalgıç',
    description: '25 test tamamladın. İç dünyanın derinliklerine dalıyorsun. Her cevap, seni daha iyi tanıyor. 🌊',
    icon: '🌊',
    category: 'discovery',
    requirement: { type: 'test_count', value: 25 },
    rarity: 'rare',
    color: '#06B6D4',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'self-master',
    name: 'Kendini Tanıyan',
    description: '50 test tamamladın. Kendini tanıma yolculuğunda büyük bir mesafe kat ettin. Pusulan seni doğru yöne götürüyor. 🧭',
    icon: '🧭',
    category: 'milestone',
    requirement: { type: 'test_count', value: 50 },
    rarity: 'epic',
    color: '#F59E0B',
    gradient: 'from-yellow-500 to-amber-600',
  },
  
  // Kategori Tamamlama - Farklı Alanları Keşfetme
  {
    id: 'love-explorer',
    name: 'Aşk Kaşifi',
    description: 'Aşk Hayatı kategorisindeki tüm testleri tamamladın. İlişkilerdeki pusulanı keşfettin. 💕',
    icon: '💕',
    category: 'progress',
    requirement: { type: 'category_complete', value: 'ask-hayati' },
    rarity: 'rare',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    id: 'career-navigator',
    name: 'Kariyer Pusulacısı',
    description: 'Kariyer kategorisindeki tüm testleri tamamladın. Kariyer yolundaki pusulanı buldun. 💼',
    icon: '💼',
    category: 'progress',
    requirement: { type: 'category_complete', value: 'kariyer-basari' },
    rarity: 'rare',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'growth-seeker',
    name: 'Gelişim Arayıcısı',
    description: 'Kişisel Gelişim kategorisindeki tüm testleri tamamladın. Büyüme yolunda pusulan hazır. 🌟',
    icon: '🌟',
    category: 'progress',
    requirement: { type: 'category_complete', value: 'kisisel-gelisim' },
    rarity: 'rare',
    color: '#F59E0B',
    gradient: 'from-yellow-500 to-amber-600',
  },
  {
    id: 'mindful-traveler',
    name: 'Bilinçli Yolcu',
    description: 'Zihinsel Sağlık kategorisindeki tüm testleri tamamladın. İç huzurun için pusulan hazır. 🧘',
    icon: '🧘',
    category: 'progress',
    requirement: { type: 'category_complete', value: 'zihinsel-saglik' },
    rarity: 'rare',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 'social-connector',
    name: 'Sosyal Bağ Kuran',
    description: 'Sosyal Hayat kategorisindeki tüm testleri tamamladın. İletişim pusulanı keşfettin. 👥',
    icon: '👥',
    category: 'progress',
    requirement: { type: 'category_complete', value: 'sosyal-hayat' },
    rarity: 'rare',
    color: '#F97316',
    gradient: 'from-orange-500 to-amber-600',
  },
  {
    id: 'family-compass',
    name: 'Aile Pusulacısı',
    description: 'Ebeveynlik kategorisindeki tüm testleri tamamladın. Aile pusulanı keşfettin. 👨‍👩‍👧‍👦',
    icon: '👨‍👩‍👧‍👦',
    category: 'progress',
    requirement: { type: 'category_complete', value: 'ebeveynlik' },
    rarity: 'rare',
    color: '#14B8A6',
    gradient: 'from-teal-500 to-cyan-600',
  },
  
  // Özel Rozetler - Keşif Yolculuğu
  {
    id: 'all-discoverer',
    name: 'Tam Kaşif',
    description: 'Tüm kategorilerden en az bir test tamamladın. Farklı alanlarda kendini keşfediyorsun. 🌈',
    icon: '🌈',
    category: 'milestone',
    requirement: { type: 'special', value: 'all_categories_one' },
    rarity: 'epic',
    color: '#EC4899',
    gradient: 'from-pink-500 via-purple-500 to-indigo-600',
  },
  {
    id: 'complete-journey',
    name: 'Tamamlanan Yolculuk',
    description: 'Tüm testleri tamamladın! Kendini keşfetme yolculuğunda büyük bir başarı. Artık pusulan tam olarak seni tanıyor. 🎯',
    icon: '🎯',
    category: 'milestone',
    requirement: { type: 'special', value: 'all_tests' },
    rarity: 'legendary',
    color: '#F59E0B',
    gradient: 'from-yellow-400 via-amber-500 to-orange-600',
  },
  
  // Streak Rozetleri - Süreklilik
  {
    id: 'dedicated-explorer',
    name: 'Kararlı Kaşif',
    description: '7 gün üst üste test çözdün. Kendini tanıma yolculuğunda tutarlısın. Her gün kendine biraz daha yaklaşıyorsun. ⭐',
    icon: '⭐',
    category: 'progress',
    requirement: { type: 'streak', value: 7 },
    rarity: 'rare',
    color: '#8B5CF6',
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'consistent-journey',
    name: 'Tutarlı Yolculuk',
    description: '30 gün üst üste test çözdün. Kendini keşfetme yolculuğunda süreklilik gösteriyorsun. Bu bir alışkanlık haline geldi. 🌙',
    icon: '🌙',
    category: 'milestone',
    requirement: { type: 'streak', value: 30 },
    rarity: 'epic',
    color: '#6366F1',
    gradient: 'from-indigo-500 via-purple-500 to-pink-600',
  },
  
  // Pusula Kids Özel Rozetler
  {
    id: 'parent-explorer',
    name: 'Ebeveyn Kaşifi',
    description: 'Pusula Kids kategorisinden bir test tamamladın. Çocuğunun dünyasını keşfetme yolculuğuna başladın. 👶🧭',
    icon: '👶🧭',
    category: 'discovery',
    requirement: { type: 'category_complete', value: 'pusula-kids-category' },
    rarity: 'rare',
    color: '#06B6D4',
    gradient: 'from-cyan-500 to-blue-600',
  },
];

// Rozet kategorilerine göre grupla
export const badgesByCategory = {
  discovery: badges.filter(b => b.category === 'discovery'),
  progress: badges.filter(b => b.category === 'progress'),
  milestone: badges.filter(b => b.category === 'milestone'),
  special: badges.filter(b => b.category === 'special'),
};

// Rozet nadirliğine göre grupla
export const badgesByRarity = {
  common: badges.filter(b => b.rarity === 'common'),
  rare: badges.filter(b => b.rarity === 'rare'),
  epic: badges.filter(b => b.rarity === 'epic'),
  legendary: badges.filter(b => b.rarity === 'legendary'),
};

// Rozet bulma yardımcı fonksiyonu
export function getBadge(id: string): Badge | undefined {
  return badges.find(b => b.id === id);
}


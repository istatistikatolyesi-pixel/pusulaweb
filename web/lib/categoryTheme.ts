// Merkezi Kategori Tema Sistemi
// Tüm sayfalarda tutarlı renk/ikon kullanımı için tek kaynak

export interface CategoryTheme {
  gradient: string;        // Kart arka plan gradyanı (Tailwind)
  shadow: string;          // Kart gölge sınıfı
  textGradient: string;    // Başlık metin gradyanı
  lightBg: string;         // Açık arka plan (beyaz sayfalarda)
  border: string;          // Kenar sınıfı
  accent: string;          // Ana renk (hex – SVG, stil için)
  accentLight: string;     // Açık ton (hex)
  emoji: string;           // Kategori emojisi
  iconName: string;        // react-icons/fa6 ikon adı
  mountainZone: string;    // Dağ haritasında bölge rengi
}

// ────────────── PUSULA (YETİŞKİN) KATEGORİLERİ ──────────────
const pusulaThemes: Record<string, CategoryTheme> = {
  'ask-hayati': {
    gradient: 'from-pink-500 via-rose-500 to-pink-600',
    shadow: 'shadow-pink-500/30',
    textGradient: 'from-pink-600 via-rose-600 to-pink-700',
    lightBg: 'bg-pink-50',
    border: 'border-pink-200',
    accent: '#EC4899',
    accentLight: '#FBCFE8',
    emoji: '💕',
    iconName: 'FaHeartPulse',
    mountainZone: 'from-green-500 to-emerald-600',
  },
  'kariyer-basari': {
    gradient: 'from-blue-500 via-indigo-500 to-blue-600',
    shadow: 'shadow-blue-500/30',
    textGradient: 'from-blue-600 via-indigo-600 to-blue-700',
    lightBg: 'bg-blue-50',
    border: 'border-blue-200',
    accent: '#3B82F6',
    accentLight: '#BFDBFE',
    emoji: '💼',
    iconName: 'FaBriefcase',
    mountainZone: 'from-emerald-600 to-green-700',
  },
  'kisisel-gelisim': {
    gradient: 'from-amber-500 via-yellow-500 to-amber-600',
    shadow: 'shadow-amber-500/30',
    textGradient: 'from-amber-600 via-yellow-600 to-amber-700',
    lightBg: 'bg-amber-50',
    border: 'border-amber-200',
    accent: '#F59E0B',
    accentLight: '#FDE68A',
    emoji: '✨',
    iconName: 'FaSparkles',
    mountainZone: 'from-stone-400 to-stone-500',
  },
  'zihinsel-saglik': {
    gradient: 'from-emerald-500 via-green-500 to-emerald-600',
    shadow: 'shadow-emerald-500/30',
    textGradient: 'from-emerald-600 via-green-600 to-emerald-700',
    lightBg: 'bg-emerald-50',
    border: 'border-emerald-200',
    accent: '#10B981',
    accentLight: '#A7F3D0',
    emoji: '🧠',
    iconName: 'FaLeaf',
    mountainZone: 'from-stone-500 to-gray-600',
  },
  'sosyal-hayat': {
    gradient: 'from-orange-500 via-amber-500 to-orange-600',
    shadow: 'shadow-orange-500/30',
    textGradient: 'from-orange-600 via-amber-600 to-orange-700',
    lightBg: 'bg-orange-50',
    border: 'border-orange-200',
    accent: '#F97316',
    accentLight: '#FED7AA',
    emoji: '👥',
    iconName: 'FaUsers',
    mountainZone: 'from-gray-400 to-slate-500',
  },
  'ebeveynlik': {
    gradient: 'from-teal-500 via-cyan-500 to-teal-600',
    shadow: 'shadow-teal-500/30',
    textGradient: 'from-teal-600 via-cyan-600 to-teal-700',
    lightBg: 'bg-teal-50',
    border: 'border-teal-200',
    accent: '#14B8A6',
    accentLight: '#99F6E4',
    emoji: '👶',
    iconName: 'FaHeart',
    mountainZone: 'from-slate-300 to-gray-400',
  },
};

// ────────────── PUSULA KIDS KATEGORİLERİ ──────────────
const kidsThemes: Record<string, CategoryTheme> = {
  'mizac-duygu-dunyasi': {
    gradient: 'from-pink-400 via-rose-400 to-pink-500',
    shadow: 'shadow-pink-400/30',
    textGradient: 'from-pink-500 via-rose-500 to-pink-600',
    lightBg: 'bg-pink-50',
    border: 'border-pink-200',
    accent: '#EC4899',
    accentLight: '#FBCFE8',
    emoji: '🎭',
    iconName: 'FaSparkles',
    mountainZone: 'from-green-400 to-emerald-500',
  },
  'sosyal-oyun-becerileri': {
    gradient: 'from-yellow-400 via-amber-400 to-yellow-500',
    shadow: 'shadow-yellow-400/30',
    textGradient: 'from-yellow-500 via-amber-500 to-yellow-600',
    lightBg: 'bg-yellow-50',
    border: 'border-yellow-200',
    accent: '#F59E0B',
    accentLight: '#FDE68A',
    emoji: '🎮',
    iconName: 'FaGamepad',
    mountainZone: 'from-emerald-500 to-green-600',
  },
  'ogrenme-zeka-gelisim': {
    gradient: 'from-purple-500 via-violet-500 to-purple-600',
    shadow: 'shadow-purple-500/30',
    textGradient: 'from-purple-600 via-violet-600 to-purple-700',
    lightBg: 'bg-purple-50',
    border: 'border-purple-200',
    accent: '#8B5CF6',
    accentLight: '#C4B5FD',
    emoji: '📚',
    iconName: 'FaBrain',
    mountainZone: 'from-stone-400 to-stone-500',
  },
  'baglanma-ebeveynlik': {
    gradient: 'from-rose-400 via-pink-400 to-rose-500',
    shadow: 'shadow-rose-400/30',
    textGradient: 'from-rose-500 via-pink-500 to-rose-600',
    lightBg: 'bg-rose-50',
    border: 'border-rose-200',
    accent: '#F43F5E',
    accentLight: '#FECDD3',
    emoji: '🤗',
    iconName: 'FaHeart',
    mountainZone: 'from-gray-400 to-slate-400',
  },
  'davranis-duzenleme': {
    gradient: 'from-cyan-400 via-sky-400 to-cyan-500',
    shadow: 'shadow-cyan-400/30',
    textGradient: 'from-cyan-500 via-sky-500 to-cyan-600',
    lightBg: 'bg-cyan-50',
    border: 'border-cyan-200',
    accent: '#06B6D4',
    accentLight: '#A5F3FC',
    emoji: '🎯',
    iconName: 'FaWind',
    mountainZone: 'from-slate-300 to-gray-300',
  },
};

// ────────────── ANA FONKSİYON ──────────────
const defaultTheme: CategoryTheme = {
  gradient: 'from-purple-500 via-violet-500 to-purple-600',
  shadow: 'shadow-purple-500/30',
  textGradient: 'from-purple-600 via-violet-600 to-purple-700',
  lightBg: 'bg-purple-50',
  border: 'border-purple-200',
  accent: '#8B5CF6',
  accentLight: '#C4B5FD',
  emoji: '📝',
  iconName: 'FaCompass',
  mountainZone: 'from-gray-400 to-gray-500',
};

export function getCategoryTheme(
  categoryId: string,
  variant: 'pusula' | 'kids' = 'pusula'
): CategoryTheme {
  const themes = variant === 'kids' ? kidsThemes : pusulaThemes;
  return themes[categoryId] ?? defaultTheme;
}

// Tüm temaları döndür (harita bileşenleri için)
export function getAllCategoryThemes(variant: 'pusula' | 'kids' = 'pusula') {
  return variant === 'kids' ? kidsThemes : pusulaThemes;
}

// Sıralı kategori ID'leri (dağ haritasında alttan yukarı)
export const PUSULA_CATEGORY_ORDER = [
  'ask-hayati',
  'kariyer-basari',
  'kisisel-gelisim',
  'zihinsel-saglik',
  'sosyal-hayat',
  'ebeveynlik',
];

export const KIDS_CATEGORY_ORDER = [
  'mizac-duygu-dunyasi',
  'sosyal-oyun-becerileri',
  'ogrenme-zeka-gelisim',
  'baglanma-ebeveynlik',
  'davranis-duzenleme',
];

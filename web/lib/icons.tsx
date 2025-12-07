// İkon bileşenleri ve animasyonları

import { motion } from 'framer-motion';

// Kategori ikonları ve renkleri - Pusula
export const pusulaCategoryIcons: { [key: string]: { icon: string; colors: string[]; gradient: string } } = {
  'ask-hayati': {
    icon: '💕',
    colors: ['#EC4899', '#F472B6', '#FB7185'], // Pink tonları
    gradient: 'from-pink-500 via-rose-500 to-pink-600',
  },
  'kariyer-basari': {
    icon: '💼',
    colors: ['#3B82F6', '#60A5FA', '#93C5FD'], // Blue tonları
    gradient: 'from-blue-500 via-indigo-500 to-blue-600',
  },
  'kisisel-gelisim': {
    icon: '🌟',
    colors: ['#F59E0B', '#FBBF24', '#FCD34D'], // Yellow/Amber tonları
    gradient: 'from-yellow-500 via-amber-500 to-yellow-600',
  },
  'zihinsel-saglik': {
    icon: '🧘',
    colors: ['#10B981', '#34D399', '#6EE7B7'], // Green tonları
    gradient: 'from-green-500 via-emerald-500 to-green-600',
  },
  'sosyal-hayat': {
    icon: '👥',
    colors: ['#F97316', '#FB923C', '#FDBA74'], // Orange tonları
    gradient: 'from-orange-500 via-amber-500 to-orange-600',
  },
  'ebeveynlik': {
    icon: '👨‍👩‍👧‍👦',
    colors: ['#14B8A6', '#5EEAD4', '#99F6E4'], // Teal tonları
    gradient: 'from-teal-500 via-cyan-500 to-teal-600',
  },
};

// Kategori ikonları - Pusula Kids
export const pusulaKidsCategoryIcons: { [key: string]: { icon: string; colors: string[]; gradient: string } } = {
  'mizac-duygu-dunyasi': {
    icon: '🌙',
    colors: ['#6366F1', '#818CF8', '#A5B4FC'], // Indigo tonları
    gradient: 'from-indigo-500 via-purple-500 to-indigo-600',
  },
  'sosyal-oyun-becerileri': {
    icon: '🎮',
    colors: ['#EC4899', '#F472B6', '#FB7185'], // Pink tonları
    gradient: 'from-pink-500 via-rose-500 to-pink-600',
  },
  'dusunme-ogrenme-stili': {
    icon: '🧠',
    colors: ['#8B5CF6', '#A78BFA', '#C4B5FD'], // Purple tonları
    gradient: 'from-purple-500 via-violet-500 to-purple-600',
  },
  'karakter-sorumluluk-bilinci': {
    icon: '✨',
    colors: ['#F59E0B', '#FBBF24', '#FCD34D'], // Yellow/Amber tonları
    gradient: 'from-yellow-500 via-amber-500 to-yellow-600',
  },
  'oz-bakim-gunluk-yasam-becerileri': {
    icon: '🚿',
    colors: ['#06B6D4', '#22D3EE', '#67E8F9'], // Cyan tonları
    gradient: 'from-cyan-500 via-blue-500 to-cyan-600',
  },
};

// Test ikonları mapping (scale'lere göre)
export const testIcons: { [key: string]: { icon: string; colors: string[] } } = {
  // Aşk Hayatı
  'baglanma-stili': { icon: '💕', colors: ['#EC4899', '#F472B6'] },
  'iliskik-kalitesi': { icon: '💑', colors: ['#F43F5E', '#FB7185'] },
  'catisma-cozme': { icon: '🤝', colors: ['#F472B6', '#FBBF24'] },
  'sevgi-dilleri': { icon: '💌', colors: ['#EC4899', '#F59E0B'] },
  'flort-ve-etkilesim': { icon: '😍', colors: ['#F43F5E', '#EC4899'] },
  
  // Kariyer
  'kariyer-yonelim': { icon: '🚀', colors: ['#3B82F6', '#60A5FA'] },
  'is-doyumu': { icon: '⭐', colors: ['#F59E0B', '#FBBF24'] },
  'liderlik-stili': { icon: '👔', colors: ['#6366F1', '#8B5CF6'] },
  'is-yasam-dengesi': { icon: '⚖️', colors: ['#10B981', '#34D399'] },
  'kariyer-gelisimi': { icon: '📈', colors: ['#3B82F6', '#06B6D4'] },
  
  // Kişisel Gelişim
  'ozguven': { icon: '💪', colors: ['#F59E0B', '#FCD34D'] },
  'duygusal-zeka': { icon: '🧠', colors: ['#8B5CF6', '#A78BFA'] },
  'hedef-belirleme': { icon: '🎯', colors: ['#EC4899', '#F472B6'] },
  'zaman-yonetimi': { icon: '⏰', colors: ['#6366F1', '#8B5CF6'] },
  'degisim-uyumu': { icon: '🔄', colors: ['#10B981', '#34D399'] },
  
  // Zihinsel Sağlık
  'stres-seviyesi': { icon: '😰', colors: ['#F97316', '#FB923C'] },
  'anksiyete': { icon: '😟', colors: ['#F43F5E', '#FB7185'] },
  'depresyon-risk': { icon: '☁️', colors: ['#6366F1', '#8B5CF6'] },
  'uyku-kalitesi': { icon: '😴', colors: ['#06B6D4', '#22D3EE'] },
  'mindfulness': { icon: '🧘', colors: ['#10B981', '#34D399'] },
  
  // Sosyal Hayat
  'iletisim-stili': { icon: '💬', colors: ['#3B82F6', '#60A5FA'] },
  'empati-gucu': { icon: '🤗', colors: ['#EC4899', '#F472B6'] },
  'sosyal-cesaret': { icon: '🎤', colors: ['#F59E0B', '#FBBF24'] },
  'arkadaslik-iliskileri': { icon: '👫', colors: ['#10B981', '#34D399'] },
  'sosyal-kaygi': { icon: '😔', colors: ['#F97316', '#FB923C'] },
  
  // Ebeveynlik
  'ebeveynlik-stili': { icon: '👨‍👩‍👧‍👦', colors: ['#14B8A6', '#5EEAD4'] },
  'cocuk-iletisim': { icon: '👶', colors: ['#EC4899', '#F472B6'] },
  'disiplin-yaklasimi': { icon: '📚', colors: ['#6366F1', '#8B5CF6'] },
  'cocuk-gelisim': { icon: '🌱', colors: ['#10B981', '#34D399'] },
  'ailenin-birlikteligi': { icon: '🏠', colors: ['#F59E0B', '#FBBF24'] },
  
  // Pusula Kids - Mizaç ve Duygu Dünyası
  'mizac-tipi-olcegi': { icon: '🌙', colors: ['#6366F1', '#818CF8'] },
  'duygu-ifade-etme': { icon: '😊', colors: ['#EC4899', '#F472B6'] },
  'duygusal-duzenleme': { icon: '🎭', colors: ['#8B5CF6', '#A78BFA'] },
  'stres-toleransi': { icon: '😌', colors: ['#10B981', '#34D399'] },
  'sosyal-duygu-beceri': { icon: '🤗', colors: ['#F59E0B', '#FBBF24'] },
  
  // Pusula Kids - Sosyal ve Oyun Becerileri
  'sosyal-etkilesim': { icon: '👥', colors: ['#3B82F6', '#60A5FA'] },
  'oyun-tercihleri': { icon: '🎮', colors: ['#EC4899', '#F472B6'] },
  'arkadaslik-becerileri': { icon: '🤝', colors: ['#10B981', '#34D399'] },
  'paylasim-isbirligi': { icon: '🎁', colors: ['#F59E0B', '#FBBF24'] },
  'sosyal-kaygi': { icon: '😔', colors: ['#F97316', '#FB923C'] },
  
  // Pusula Kids - Düşünme ve Öğrenme Stili
  'ogrenme-stili': { icon: '🧠', colors: ['#8B5CF6', '#A78BFA'] },
  'dikkat-odak': { icon: '🔍', colors: ['#6366F1', '#818CF8'] },
  'problem-cozme': { icon: '🧩', colors: ['#3B82F6', '#60A5FA'] },
  'yaraticilik': { icon: '🎨', colors: ['#EC4899', '#F472B6'] },
  'merak-ogrenme': { icon: '🔬', colors: ['#F59E0B', '#FBBF24'] },
  
  // Pusula Kids - Karakter ve Sorumluluk Bilinci
  'sorumluluk-bilinci': { icon: '✨', colors: ['#F59E0B', '#FBBF24'] },
  'etik-degerler': { icon: '⭐', colors: ['#FBBF24', '#FCD34D'] },
  'ozdisiplin': { icon: '💪', colors: ['#6366F1', '#8B5CF6'] },
  'basarma-azmi': { icon: '🎯', colors: ['#EC4899', '#F472B6'] },
  'adalet-hakkaniyet': { icon: '⚖️', colors: ['#10B981', '#34D399'] },
  
  // Pusula Kids - Öz Bakım ve Günlük Yaşam Becerileri
  'oz-bakim': { icon: '🚿', colors: ['#06B6D4', '#22D3EE'] },
  'gunluk-yasam-becerileri': { icon: '🏠', colors: ['#3B82F6', '#60A5FA'] },
  'zaman-yonetimi': { icon: '⏰', colors: ['#6366F1', '#8B5CF6'] },
  'bagimsizlik': { icon: '🦋', colors: ['#EC4899', '#F472B6'] },
  'saglik-bilinci': { icon: '💊', colors: ['#10B981', '#34D399'] },
};

// Animasyonlu İkon Bileşeni
interface AnimatedIconProps {
  icon: string;
  colors?: string[];
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  gradient?: string;
}

export function AnimatedIcon({ 
  icon, 
  colors = ['#F59E0B', '#FBBF24'], 
  size = 'md',
  className = '',
  gradient 
}: AnimatedIconProps) {
  const sizeClasses = {
    sm: 'text-3xl md:text-4xl',
    md: 'text-5xl md:text-6xl',
    lg: 'text-6xl md:text-7xl',
    xl: 'text-7xl md:text-8xl',
  };

  // Renk değişim animasyonu için gradient
  const colorVariants = colors.map((_, index) => ({
    filter: `hue-rotate(${index * 60}deg)`,
    scale: 1 + (index * 0.1),
  }));

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      animate={{
        scale: [1, 1.1, 1],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        repeatDelay: 1,
      }}
    >
      {/* Gradient arka plan efekti */}
      {gradient && (
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20 blur-2xl rounded-full -z-10`}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
      
      {/* Ana ikon */}
      <motion.span
        animate={{
          filter: [
            `hue-rotate(0deg) brightness(1)`,
            `hue-rotate(${colors.length > 0 ? 20 : 0}deg) brightness(1.1)`,
            `hue-rotate(0deg) brightness(1)`,
          ],
          textShadow: [
            '0 0 0px rgba(255,255,255,0)',
            `0 0 20px ${colors[0]}40`,
            '0 0 0px rgba(255,255,255,0)',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="inline-block"
        style={{
          filter: `drop-shadow(0 4px 8px ${colors[0]}30)`,
        }}
      >
        {icon}
      </motion.span>

      {/* Parıltı efekti */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          opacity: [0, 0.5, 0],
          scale: [0.8, 1.2, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          background: `radial-gradient(circle, ${colors[0]}40 0%, transparent 70%)`,
        }}
      />
    </motion.div>
  );
}

// Hover efektli ikon (kartlar için)
interface HoverableIconProps extends AnimatedIconProps {
  hoverColors?: string[];
}

export function HoverableIcon({ 
  icon, 
  colors = ['#F59E0B', '#FBBF24'], 
  hoverColors,
  size = 'md',
  className = '',
  gradient 
}: HoverableIconProps) {
  const sizeClasses = {
    sm: 'text-3xl md:text-4xl',
    md: 'text-5xl md:text-6xl',
    lg: 'text-6xl md:text-7xl',
    xl: 'text-7xl md:text-8xl',
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} ${className}`}
      whileHover={{
        scale: 1.15,
        rotate: 10,
      }}
      animate={{
        scale: [1, 1.05, 1],
        rotate: [0, 3, -3, 0],
      }}
      transition={{
        scale: { duration: 0.3 },
        rotate: { duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 },
      }}
    >
      {gradient && (
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-20 blur-2xl rounded-full -z-10`}
          whileHover={{ opacity: 0.4, scale: 1.3 }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
      
      <motion.span
        whileHover={{
          filter: hoverColors 
            ? `hue-rotate(30deg) brightness(1.2) drop-shadow(0 8px 16px ${hoverColors[0]}60)`
            : `brightness(1.2) drop-shadow(0 8px 16px ${colors[0]}60)`,
        }}
        animate={{
          filter: [
            `drop-shadow(0 4px 8px ${colors[0]}30)`,
            `drop-shadow(0 6px 12px ${colors[0]}50) brightness(1.1)`,
            `drop-shadow(0 4px 8px ${colors[0]}30)`,
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="inline-block transition-all"
      >
        {icon}
      </motion.span>
    </motion.div>
  );
}


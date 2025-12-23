// İkon bileşenleri ve animasyonları

import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import * as FaIcons from 'react-icons/fa';
import * as Fa6Icons from 'react-icons/fa6';
import * as MdIcons from 'react-icons/md';
import * as HiIcons from 'react-icons/hi';
import * as Hi2Icons from 'react-icons/hi2';
import { IconType } from 'react-icons';

// Lucide React icon mapping - Kategori ikonları için
export const categoryIconMap: { [key: string]: keyof typeof LucideIcons } = {
  // Pusula Kategorileri
  'ask-hayati': 'Heart',
  'kariyer-basari': 'Briefcase',
  'kisisel-gelisim': 'Sparkles',
  'zihinsel-saglik': 'Brain',
  'sosyal-hayat': 'Users',
  'ebeveynlik': 'Baby',
  
  // Pusula Kids Kategorileri
  'mizac-duygu-dunyasi': 'Moon',
  'sosyal-oyun-becerileri': 'Gamepad2',
  'dusunme-ogrenme-stili': 'Brain',
  'karakter-sorumluluk-bilinci': 'Star',
  'oz-bakim-gunluk-yasam-becerileri': 'Droplet',
};

// Test icon mapping
export const testIconMap: { [key: string]: keyof typeof LucideIcons } = {
  // Aşk Hayatı
  'baglanma-stili': 'Heart',
  'iliskik-kalitesi': 'HeartHandshake',
  'catisma-cozme': 'Handshake',
  'sevgi-dilleri': 'Heart',
  'flort-ve-etkilesim': 'Sparkles',
  
  // Kariyer
  'kariyer-yonelim': 'Rocket',
  'is-doyumu': 'Star',
  'liderlik-stili': 'Crown',
  'is-yasam-dengesi': 'Scale',
  'kariyer-gelisimi': 'TrendingUp',
  
  // Kişisel Gelişim
  'ozguven': 'Zap',
  'duygusal-zeka': 'Brain',
  'hedef-belirleme': 'Target',
  'zaman-yonetimi': 'Clock',
  'degisim-uyumu': 'RefreshCw',
  
  // Zihinsel Sağlık
  'stres-seviyesi': 'AlertCircle',
  'anksiyete': 'Frown',
  'depresyon-risk': 'Cloud',
  'uyku-kalitesi': 'Moon',
  'mindfulness': 'Leaf',
  
  // Sosyal Hayat
  'iletisim-stili': 'MessageCircle',
  'empati-gucu': 'Users',
  'sosyal-cesaret': 'Mic',
  'arkadaslik-iliskileri': 'UserPlus',
  'sosyal-kaygi': 'Meh',
  
  // Ebeveynlik
  'ebeveynlik-stili': 'Baby',
  'cocuk-iletisim': 'Baby',
  'disiplin-yaklasimi': 'BookOpen',
  'cocuk-gelisim': 'Sprout',
  'ailenin-birlikteligi': 'Home',
  
  // Pusula Kids
  'mizac-tipi-olcegi': 'Moon',
  'duygu-ifade-etme': 'Smile',
  'duygusal-duzenleme': 'Theater',
  'stres-toleransi': 'Heart',
  'sosyal-duygu-beceri': 'HeartHandshake',
  'sosyal-etkilesim': 'Users',
  'oyun-tercihleri': 'Gamepad2',
  'arkadaslik-becerileri': 'Handshake',
  'paylasim-isbirligi': 'Gift',
  'sosyal-kaygi-kids': 'Meh',
  'ogrenme-stili': 'Brain',
  'dikkat-odak': 'Search',
  'problem-cozme': 'Puzzle',
  'yaraticilik': 'Palette',
  'merak-ogrenme': 'Microscope',
  'sorumluluk-bilinci': 'Star',
  'etik-degerler': 'Star',
  'ozdisiplin': 'Zap',
  'basarma-azmi': 'Target',
  'adalet-hakkaniyet': 'Scale',
  'oz-bakim-kids': 'Droplet',
  'gunluk-yasam-becerileri-kids': 'Home',
  'zaman-yonetimi-kids': 'Clock',
  'bagimsizlik-kids': 'UserCheck',
  'saglik-bilinci-kids': 'HeartPulse',
};

// Kategori ikonları ve renkleri - Pusula (Ruhsal Keşif Teması) - Font Awesome 6 ile zenginleştirildi
export const pusulaCategoryIcons: { [key: string]: { iconName: keyof typeof LucideIcons | string; colors: string[]; gradient: string } } = {
  'ask-hayati': {
    iconName: 'FaHeartPulse', // Canlı, derin aşk - ruhsal bağlantı
    colors: ['#EC4899', '#F472B6', '#FB7185'],
    gradient: 'from-pink-500 via-rose-500 to-pink-600',
  },
  'kariyer-basari': {
    iconName: 'FaBriefcase', // Yön bulma, keşif - daha profesyonel
    colors: ['#3B82F6', '#60A5FA', '#93C5FD'],
    gradient: 'from-blue-500 via-indigo-500 to-blue-600',
  },
  'kisisel-gelisim': {
    iconName: 'FaSparkles', // Aydınlanma, ilham - daha büyülü
    colors: ['#F59E0B', '#FBBF24', '#FCD34D'],
    gradient: 'from-yellow-500 via-amber-500 to-yellow-600',
  },
  'zihinsel-saglik': {
    iconName: 'FaLeaf', // Huzur, ruhsal denge
    colors: ['#10B981', '#34D399', '#6EE7B7'],
    gradient: 'from-green-500 via-emerald-500 to-green-600',
  },
  'sosyal-hayat': {
    iconName: 'FaUsers', // Bağlantı, topluluk
    colors: ['#F97316', '#FB923C', '#FDBA74'],
    gradient: 'from-orange-500 via-amber-500 to-orange-600',
  },
  'ebeveynlik': {
    iconName: 'FaHeart', // Sevgi, şefkat
    colors: ['#14B8A6', '#5EEAD4', '#99F6E4'],
    gradient: 'from-teal-500 via-cyan-500 to-teal-600',
  },
};

// Kategori ikonları - Pusula Kids (Ruhsal Keşif Teması) - Font Awesome 6 ile zenginleştirildi
export const pusulaKidsCategoryIcons: { [key: string]: { iconName: keyof typeof LucideIcons | string; colors: string[]; gradient: string } } = {
  'mizac-duygu-dunyasi': {
    iconName: 'FaSparkles', // Duygusal büyüme, açılma
    colors: ['#EC4899', '#F472B6', '#FCD34D'],
    gradient: 'from-pink-400 via-rose-300 to-amber-400',
  },
  'sosyal-oyun-becerileri': {
    iconName: 'FaGamepad', // Neşe, oyun, yaratıcılık - daha detaylı
    colors: ['#FCD34D', '#FDE68A', '#FEF3C7'],
    gradient: 'from-yellow-300 via-amber-200 to-yellow-400',
  },
  'dusunme-ogrenme-stili': {
    iconName: 'FaBrain', // Zeka, öğrenme
    colors: ['#8B5CF6', '#A78BFA', '#C4B5FD'],
    gradient: 'from-purple-500 via-violet-400 to-purple-600',
  },
  'karakter-sorumluluk-bilinci': {
    iconName: 'FaStar', // Değer, karakter
    colors: ['#FCD34D', '#FDE68A', '#FEF3C7'],
    gradient: 'from-yellow-300 via-amber-200 to-yellow-400',
  },
  'oz-bakim-gunluk-yasam-becerileri': {
    iconName: 'FaSun', // Yaşam enerjisi, günlük rutin
    colors: ['#F59E0B', '#FBBF24', '#FCD34D'],
    gradient: 'from-yellow-400 via-amber-300 to-yellow-500',
  },
  // Eksik kategoriler
  'ogrenme-zeka-gelisim': {
    iconName: 'FaBrain',
    colors: ['#8B5CF6', '#A78BFA', '#C4B5FD'],
    gradient: 'from-purple-500 via-violet-400 to-purple-600',
  },
  'baglanma-ebeveynlik': {
    iconName: 'FaHeart', // Bağlanma, sevgi
    colors: ['#EC4899', '#F472B6', '#FCD34D'],
    gradient: 'from-pink-400 via-rose-300 to-amber-400',
  },
  'davranis-duzenleme': {
    iconName: 'FaWind', // Değişim, düzen
    colors: ['#06B6D4', '#22D3EE', '#67E8F9'],
    gradient: 'from-cyan-400 via-sky-300 to-cyan-500',
  },
};

// Test ikonları mapping (scale'lere göre) - Ruhsal Keşif Teması - Font Awesome 6 ile zenginleştirildi
export const testIcons: { [key: string]: { iconName: keyof typeof LucideIcons | string; colors: string[] } } = {
  // Aşk Hayatı - Pusula
  'baglanma-stili': { iconName: 'FaHeartPulse', colors: ['#EC4899', '#F472B6'] }, // Aşk Haritanız - Bağlanma
  'iliski-saglik': { iconName: 'FaHeart', colors: ['#F43F5E', '#FB7185'] }, // İlişki Sağlık Testi
  'kavga-stili': { iconName: 'FaHandshake', colors: ['#F472B6', '#FBBF24'] }, // Tartışma Yönetimi
  'kiskanclik-radari': { iconName: 'FaEye', colors: ['#EC4899', '#F59E0B'] }, // Kıskançlık Radarı
  'gelecek-uyumu': { iconName: 'FaCompass', colors: ['#F43F5E', '#EC4899'] }, // Gelecek Uyumu
  
  // Kariyer - Pusula
  'liderlik-potansiyeli': { iconName: 'FaCrown', colors: ['#6366F1', '#8B5CF6'] }, // Liderlik Potansiyeli
  'tukenmislik-alarmi': { iconName: 'FaActivity', colors: ['#F97316', '#FB923C'] }, // Tükenmişlik Alarmı
  'basari-zihniyeti': { iconName: 'FaBrain', colors: ['#F59E0B', '#FBBF24'] }, // Başarı Zihniyeti
  'erteleme-haritasi': { iconName: 'FaClock', colors: ['#EC4899', '#F472B6'] }, // Erteleme Haritanı
  'verimlilik-dnasi': { iconName: 'FaTrendingUp', colors: ['#3B82F6', '#60A5FA'] }, // Verimlilik DNA'ın
  
  // Kişisel Gelişim - Pusula
  'ozsaygi-barometresi': { iconName: 'FaSun', colors: ['#F59E0B', '#FCD34D'] }, // Özsaygı Barometresi
  'duygusal-zeka': { iconName: 'FaBrain', colors: ['#8B5CF6', '#A78BFA'] }, // Duygusal Zeka (EQ)
  'mukemmeliyetcilik': { iconName: 'FaStar', colors: ['#EC4899', '#F472B6'] }, // Mükemmeliyetçilik Tuzağı
  'hedef-belirleme': { iconName: 'FaTarget', colors: ['#EC4899', '#F472B6'] }, // Hedef Belirleme
  'zaman-yonetimi': { iconName: 'FaClock', colors: ['#6366F1', '#8B5CF6'] }, // Zaman Yönetimi
  
  // Zihinsel Sağlık
  'stres-seviyesi': { iconName: 'FaActivity', colors: ['#F97316', '#FB923C'] }, // Dalga, denge
  'anksiyete': { iconName: 'FaWind', colors: ['#F43F5E', '#FB7185'] }, // Rüzgar, sakinlik
  'depresyon-risk': { iconName: 'FaCloud', colors: ['#6366F1', '#8B5CF6'] }, // Bulut
  'uyku-kalitesi': { iconName: 'FaMoon', colors: ['#06B6D4', '#22D3EE'] }, // Ay, huzur
  'mindfulness': { iconName: 'FaLeaf', colors: ['#10B981', '#34D399'] }, // Doğa, huzur
  
  // Sosyal Hayat
  'iletisim-stili': { iconName: 'FaMessageCircle', colors: ['#3B82F6', '#60A5FA'] }, // İletişim
  'empati-gucu': { iconName: 'FaUsers', colors: ['#EC4899', '#F472B6'] }, // Topluluk
  'sosyal-cesaret': { iconName: 'FaMic', colors: ['#F59E0B', '#FBBF24'] }, // Ses, cesaret
  'arkadaslik-iliskileri': { iconName: 'FaHeartHandshake', colors: ['#10B981', '#34D399'] }, // Dostluk
  'sosyal-kaygi': { iconName: 'FaWind', colors: ['#F97316', '#FB923C'] }, // Dönüşüm
  
  // Ebeveynlik
  'ebeveynlik-stili': { iconName: 'FaHeart', colors: ['#14B8A6', '#5EEAD4'] }, // Sevgi
  'cocuk-iletisim': { iconName: 'FaBaby', colors: ['#EC4899', '#F472B6'] }, // Çocuk
  'disiplin-yaklasimi': { iconName: 'FaBookOpen', colors: ['#6366F1', '#8B5CF6'] }, // Öğrenme
  'cocuk-gelisim': { iconName: 'FaSprout', colors: ['#10B981', '#34D399'] }, // Büyüme
  'ailenin-birlikteligi': { iconName: 'FaHome', colors: ['#F59E0B', '#FBBF24'] }, // Aile
  
  // Pusula Kids - Mizaç ve Duygu Dünyası
  'mizac-tipi-olcegi': { iconName: 'FaSparkles', colors: ['#EC4899', '#F472B6'] }, // Mizaç Tipi - Doğal karakter
  'duygu-yonetimi-olcegi': { iconName: 'FaHeart', colors: ['#EC4899', '#F472B6'] }, // Duygu Yönetimi
  'empati-tohumlari-olcegi': { iconName: 'FaHeartHandshake', colors: ['#F59E0B', '#FBBF24'] }, // Empati Tohumları
  'durtu-kontrolu-olcegi': { iconName: 'FaZap', colors: ['#8B5CF6', '#A78BFA'] }, // Dürtü Kontrolü
  'hassasiyet-radari-olcegi': { iconName: 'FaEye', colors: ['#10B981', '#34D399'] }, // Hassasiyet Radarı
  
  // Pusula Kids - Sosyal ve Oyun Becerileri
  'oyun-stili-olcegi': { iconName: 'FaGamepad', colors: ['#EC4899', '#F472B6'] }, // Oyun Stili - daha detaylı
  'iletisim-becerileri-olcegi': { iconName: 'FaMessageCircle', colors: ['#3B82F6', '#60A5FA'] }, // İletişim Becerileri
  'paylasma-ve-isbirligi-olcegi': { iconName: 'FaGift', colors: ['#F59E0B', '#FBBF24'] }, // Paylaşma ve İşbirliği
  'liderlik-kirintilari-olcegi': { iconName: 'FaCrown', colors: ['#6366F1', '#8B5CF6'] }, // Liderlik Kırıntıları
  'anlasmazlik-cozme-olcegi': { iconName: 'FaHandshake', colors: ['#10B981', '#34D399'] }, // Anlaşmazlık Çözme
  
  // Pusula Kids - Düşünme ve Öğrenme Stili (Zeka Türleri)
  'sozel-zek-kelimelerin-buyucusu-bu-olcek-cocugunuzun-kelimelerle-dille-ve-hikayelerle-olan-iliskisini-yani-sozel-zek-potansiyelini-anlamaniza-yardimci-olur-sorular': { iconName: 'FaBookOpen', colors: ['#8B5CF6', '#A78BFA'] }, // Sözel Zekâ - Kelimeler
  'mantiksal-zek-minik-bilim-insani-bu-olcek-cocugunuzun-neden-sonuc-iliskisi-kurma-gruplama-siralama-ve-problem-cozme-gibi-mantiksal-matematiksel-zek-potansiyelini-anlamaniza-yardimci-olur-sorular': { iconName: 'FaPuzzle', colors: ['#3B82F6', '#60A5FA'] }, // Mantıksal Zekâ
  'gorsel-meknsal-zek-hayal-gucu-mimari-bu-olcek-cocugunuzun-resimler-renkler-sekiller-ve-uzamsal-iliskiler-araciligiyla-dunyayi-anlama-ve-zihninde-canlandirma-potansiyelini-kesfetmenize-yardimci-olur-sorular': { iconName: 'FaPalette', colors: ['#EC4899', '#F472B6'] }, // Görsel-Mekansal Zekâ
  'muziksel-zek-ritim-koleksiyoncusu-bu-olcek-cocugunuzun-ritim-melodi-ve-seslere-olan-dogal-duyarliligini-yani-muziksel-zek-potansiyelini-anlamaniza-yardimci-olur-sorular': { iconName: 'FaMusic', colors: ['#F59E0B', '#FBBF24'] }, // Müzikal Zekâ
  'bedensel-zek-enerji-atleti-bu-olcek-cocugunuzun-vucudunu-kullanarak-ogrenme-kendini-ifade-etme-ve-problem-cozme-potansiyelini-yani-bedensel-kinestetik-zeksini-anlamaniza-yardimci-olur-sorular': { iconName: 'FaActivity', colors: ['#10B981', '#34D399'] }, // Bedensel Zekâ
  
  // Pusula Kids - Karakter ve Sorumluluk Bilinci
  'sorumluluk-bilinci-olcegi': { iconName: 'FaStar', colors: ['#F59E0B', '#FBBF24'] }, // Sorumluluk Bilinci
  'girisimcilik-ve-cesaret-olcegi': { iconName: 'FaRocket', colors: ['#EC4899', '#F472B6'] }, // Girişimcilik ve Cesaret
  'durustluk-pusulasi-olcegi': { iconName: 'FaCompass', colors: ['#6366F1', '#8B5CF6'] }, // Dürüstlük Pusulası
  'azim-ve-dayaniklilik-olcegi': { iconName: 'FaTarget', colors: ['#10B981', '#34D399'] }, // Azim ve Dayanıklılık
  'yardimseverlik-ve-nezaket-olcegi': { iconName: 'FaHeart', colors: ['#F43F5E', '#FB7185'] }, // Yardımseverlik ve Nezaket
  
  // Pusula Kids - Öz Bakım ve Günlük Yaşam Becerileri
  'kendi-basima-giyinebilirim-olcegi': { iconName: 'FaShirt', colors: ['#F59E0B', '#FBBF24'] }, // Kendi Başıma Giyinebilirim
  'sofranin-minik-gurmesi-olcegi': { iconName: 'FaUtensils', colors: ['#EC4899', '#F472B6'] }, // Sofranın Minik Gurmesi
  'banyodaki-minik-kaptan-olcegi': { iconName: 'FaBath', colors: ['#06B6D4', '#22D3EE'] }, // Banyodaki Minik Kaptan
  'minik-ev-sefi-olcegi': { iconName: 'FaHome', colors: ['#3B82F6', '#60A5FA'] }, // Minik Ev Şefi
  'guvenlik-gozcusu-olcegi': { iconName: 'FaShield', colors: ['#10B981', '#34D399'] }, // Güvenlik Gözcüsü
};

// Icon component'i - Hem Lucide hem de react-icons destekler
export function LucideIconComponent({ 
  iconName, 
  size = 24, 
  color,
  className = ''
}: { 
  iconName: keyof typeof LucideIcons | string; 
  size?: number;
  color?: string;
  className?: string;
}) {
  // Önce Lucide iconlarını kontrol et
  if (iconName in LucideIcons) {
    const IconComponent = LucideIcons[iconName as keyof typeof LucideIcons] as React.ComponentType<{ size?: number; color?: string; className?: string }>;
    if (IconComponent) {
      return <IconComponent size={size} color={color} className={className} />;
    }
  }
  
  // react-icons mapping - Font Awesome 6 (daha zengin iconlar)
  const reactIconMap: { [key: string]: IconType } = {
    'FaHeart': Fa6Icons.FaHeart,
    'FaBrain': Fa6Icons.FaBrain,
    'FaUsers': Fa6Icons.FaUsers,
    'FaCrown': Fa6Icons.FaCrown,
    'FaStar': Fa6Icons.FaStar,
    'FaCompass': Fa6Icons.FaCompass,
    'FaRocket': Fa6Icons.FaRocket,
    'FaTarget': Fa6Icons.FaBullseye,
    'FaClock': Fa6Icons.FaClock,
    'FaHome': Fa6Icons.FaHouse,
    'FaShield': Fa6Icons.FaShield,
    'FaPalette': Fa6Icons.FaPalette,
    'FaMusic': Fa6Icons.FaMusic,
    'FaGamepad': Fa6Icons.FaGamepad,
    'FaBook': Fa6Icons.FaBook,
    'FaHandshake': Fa6Icons.FaHandshake,
    'FaLeaf': Fa6Icons.FaLeaf,
    'FaMoon': Fa6Icons.FaMoon,
    'FaSun': Fa6Icons.FaSun,
    'FaSparkles': Fa6Icons.FaWandMagicSparkles,
    'FaBaby': Fa6Icons.FaBaby,
    'FaShirt': Fa6Icons.FaShirt,
    'FaUtensils': Fa6Icons.FaUtensils,
    'FaDroplet': Fa6Icons.FaDroplet,
    'FaMessage': Fa6Icons.FaMessage,
    'FaGift': Fa6Icons.FaGift,
    'FaPuzzle': Fa6Icons.FaPuzzlePiece,
    'FaMicroscope': Fa6Icons.FaMicroscope,
    'FaZap': Fa6Icons.FaBolt,
    'FaActivity': Fa6Icons.FaChartLine,
    'FaEye': Fa6Icons.FaEye,
    'FaWind': Fa6Icons.FaWind,
    'FaCloud': Fa6Icons.FaCloud,
    'FaMic': Fa6Icons.FaMicrophone,
    'FaSprout': Fa6Icons.FaSeedling,
    'FaScale': Fa6Icons.FaScaleBalanced,
    'FaTrendingUp': Fa6Icons.FaArrowTrendUp,
    'FaRefreshCw': Fa6Icons.FaArrowsRotate,
    'FaAlertCircle': Fa6Icons.FaCircleExclamation,
    'FaFrown': Fa6Icons.FaFaceFrown,
    'FaSmile': Fa6Icons.FaFaceSmile,
    // Theater masks (correct name in react-icons/fa6 is FaMasksTheater)
    'FaMasksTheater': Fa6Icons.FaMasksTheater,
    'FaMeh': Fa6Icons.FaFaceMeh,
    'FaUserPlus': Fa6Icons.FaUserPlus,
    'FaUserCheck': Fa6Icons.FaUserCheck,
    'FaHeartPulse': Fa6Icons.FaHeartPulse,
    'FaHeartHandshake': Fa6Icons.FaHandHoldingHeart,
    'FaSearch': Fa6Icons.FaMagnifyingGlass,
    'FaMusic2': Fa6Icons.FaMusic,
    'FaUtensilsCrossed': Fa6Icons.FaUtensils,
    'FaBath': Fa6Icons.FaBath,
    'FaBriefcase': Fa6Icons.FaBriefcase,
    'FaBookOpen': Fa6Icons.FaBookOpen,
    'FaMessageCircle': Fa6Icons.FaComments,
  };
  
  const ReactIcon = reactIconMap[iconName as string];
  if (ReactIcon) {
    return <ReactIcon size={size} color={color} className={className} />;
  }
  
  // Fallback
  return <LucideIcons.HelpCircle size={size} color={color} className={className} />;
}

// Animasyonlu İkon Bileşeni - Profesyonel iconlar için
interface AnimatedIconProps {
  iconName?: keyof typeof LucideIcons;
  icon?: string; // Fallback için emoji desteği
  colors?: string[];
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  gradient?: string;
}

export function AnimatedIcon({ 
  iconName,
  icon, 
  colors = ['#F59E0B', '#FBBF24'], 
  size = 'md',
  className = '',
  gradient 
}: AnimatedIconProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20',
  };
  
  const iconSizes = {
    sm: 24,
    md: 32,
    lg: 48,
    xl: 64,
  };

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
      
      {/* Profesyonel Icon */}
      <motion.div
        animate={{
          filter: [
            `drop-shadow(0 0 0px ${colors[0]}40)`,
            `drop-shadow(0 0 20px ${colors[0]}80) brightness(1.1)`,
            `drop-shadow(0 0 0px ${colors[0]}40)`,
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative flex items-center justify-center"
        style={{
          color: colors[0],
        }}
      >
        {iconName ? (
          <LucideIconComponent 
            iconName={iconName} 
            size={iconSizes[size]} 
            color={colors[0]}
            className="transition-all"
          />
        ) : (
          <span className="text-3xl">{icon}</span>
        )}
      </motion.div>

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

// Hover efektli ikon (kartlar için) - Beyaz ışık yayılma efekti ile
interface HoverableIconProps extends AnimatedIconProps {
  hoverColors?: string[];
  iconName?: keyof typeof LucideIcons | string;
}

export function HoverableIcon({ 
  iconName,
  icon,
  colors = ['#F59E0B', '#FBBF24'], 
  hoverColors,
  size = 'md',
  className = '',
  gradient 
}: HoverableIconProps) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-18 h-18',
    xl: 'w-22 h-22',
  };
  
  const iconSizes = {
    sm: 28,
    md: 36,
    lg: 52,
    xl: 72,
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
      {/* Beyaz ışık yayılma efekti - hover'da */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl opacity-0 pointer-events-none"
        whileHover={{
          opacity: 0.6,
          scale: 2,
        }}
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)',
        }}
      />
      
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
      
      <motion.div
        whileHover={{
          filter: hoverColors 
            ? `drop-shadow(0 8px 16px ${hoverColors[0]}60) brightness(1.2)`
            : `drop-shadow(0 8px 16px ${colors[0]}60) brightness(1.2)`,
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
        className="relative flex items-center justify-center transition-all"
        style={{
          color: colors[0],
        }}
      >
        {iconName ? (
          <LucideIconComponent 
            iconName={iconName} 
            size={iconSizes[size]} 
            color={colors[0]}
            className="transition-all"
          />
        ) : (
          <span className="text-3xl">{icon}</span>
        )}
      </motion.div>
    </motion.div>
  );
}

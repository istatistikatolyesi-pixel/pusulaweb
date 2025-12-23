// Her test için özel rozet tanımları
// Format: {categoryId}-{scaleId}

export interface TestBadge {
  id: string; // Format: {categoryId}-{scaleId}
  testId: string; // scaleId
  categoryId: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
}

// Pusula Test Rozetleri
export const pusulaTestBadges: { [key: string]: TestBadge } = {
  // AŞK HAYATI & İLİŞKİLER
  'ask-hayati-baglanma-stili': {
    id: 'ask-hayati-baglanma-stili',
    testId: 'baglanma-stili',
    categoryId: 'ask-hayati',
    name: 'Aşk Haritacısı',
    description: 'İlişkilerdeki bağlanma stilini keşfettin. Güvenli bir liman mısın, yoksa özgür bir ruh mu?',
    icon: '💕',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-600',
  },
  'ask-hayati-iliski-saglik': {
    id: 'ask-hayati-iliski-saglik',
    testId: 'iliski-saglik',
    categoryId: 'ask-hayati',
    name: 'İlişki Doktoru',
    description: 'İlişki sağlığını değerlendirdin. Kaleniz taştan mı, kartondan mı öğrendin.',
    icon: '❤️',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-600',
  },
  'ask-hayati-kavga-stili': {
    id: 'ask-hayati-kavga-stili',
    testId: 'kavga-stili',
    categoryId: 'ask-hayati',
    name: 'Barış Elçisi',
    description: 'Tartışma yönetim stilini keşfettin. Köprü mü kuruyorsun, duvar mı örüyorsun?',
    icon: '🤝',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-600',
  },
  'ask-hayati-kiskanclik-radari': {
    id: 'ask-hayati-kiskanclik-radari',
    testId: 'kiskanclik-radari',
    categoryId: 'ask-hayati',
    name: 'Duygu Dedektifi',
    description: 'Kıskançlık radarını ayarladın. Duyguların sevginin mi, kontrol arzusunun mu yansıması?',
    icon: '🔍',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-600',
  },
  'ask-hayati-gelecek-uyumu': {
    id: 'ask-hayati-gelecek-uyumu',
    testId: 'gelecek-uyumu',
    categoryId: 'ask-hayati',
    name: 'Gelecek Pusulacısı',
    description: 'Gelecek uyumunu değerlendirdin. Partnerinle aynı yöne mi bakıyorsunuz?',
    icon: '🗺️',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-600',
  },

  // KARİYER & BAŞARI
  'kariyer-basari-liderlik-potansiyeli': {
    id: 'kariyer-basari-liderlik-potansiyeli',
    testId: 'liderlik-potansiyeli',
    categoryId: 'kariyer-basari',
    name: 'Lider Yolcusu',
    description: 'Liderlik potansiyelini keşfettin. İçindeki CEO\'yu buldun!',
    icon: '👔',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  'kariyer-basari-tukenmislik-alarmi': {
    id: 'kariyer-basari-tukenmislik-alarmi',
    testId: 'tukenmislik-alarmi',
    categoryId: 'kariyer-basari',
    name: 'Enerji Gözlemcisi',
    description: 'Tükenmişlik seviyeni ölçtün. Pilin dolu mu, yoksa kırmızı alarm mı veriyor?',
    icon: '🔋',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  'kariyer-basari-basari-zihniyeti': {
    id: 'kariyer-basari-basari-zihniyeti',
    testId: 'basari-zihniyeti',
    categoryId: 'kariyer-basari',
    name: 'Büyüme Arayıcısı',
    description: 'Başarı zihniyetini keşfettin. Büyümeye mi, sabit kalmaya mı programlısın?',
    icon: '💡',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  'kariyer-basari-erteleme-haritasi': {
    id: 'kariyer-basari-erteleme-haritasi',
    testId: 'erteleme-haritasi',
    categoryId: 'kariyer-basari',
    name: 'Son Dakika Kahramanı',
    description: 'Erteleme haritanı çıkardın. Son dakika sihirbazı mısın, iş bitirici mi?',
    icon: '⏰',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  'kariyer-basari-verimlilik-dnasi': {
    id: 'kariyer-basari-verimlilik-dnasi',
    testId: 'verimlilik-dnasi',
    categoryId: 'kariyer-basari',
    name: 'Verimlilik Ustası',
    description: 'Verimlilik DNA\'nı keşfettin. Hangi çalışma tarzı senin için yaratılmış?',
    icon: '⚙️',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },

  // KİŞİSEL GELİŞİM & FARKINDALIK
  'kisisel-gelisim-ozsaygi-barometresi': {
    id: 'kisisel-gelisim-ozsaygi-barometresi',
    testId: 'ozsaygi-barometresi',
    categoryId: 'kisisel-gelisim',
    name: 'Öz Değer Kaşifi',
    description: 'Özsaygı barometreni ölçtün. İçsel güneşin mi parlıyor, yoksa görünmezlik pelerinin mi var?',
    icon: '✨',
    color: '#F59E0B',
    gradient: 'from-yellow-500 to-amber-600',
  },
  'kisisel-gelisim-duygusal-zeka': {
    id: 'kisisel-gelisim-duygusal-zeka',
    testId: 'duygusal-zeka',
    categoryId: 'kisisel-gelisim',
    name: 'Duygu Ustası',
    description: 'Duygusal zekanı keşfettin. Duygularını ne kadar iyi yönetiyorsun?',
    icon: '🧠',
    color: '#F59E0B',
    gradient: 'from-yellow-500 to-amber-600',
  },
  'kisisel-gelisim-hedef-belirleme': {
    id: 'kisisel-gelisim-hedef-belirleme',
    testId: 'hedef-belirleme',
    categoryId: 'kisisel-gelisim',
    name: 'Hedef Pusulacısı',
    description: 'Hedef belirleme becerilerini değerlendirdin. Net hedefler koyabiliyor musun?',
    icon: '🎯',
    color: '#F59E0B',
    gradient: 'from-yellow-500 to-amber-600',
  },
  'kisisel-gelisim-zaman-yonetimi': {
    id: 'kisisel-gelisim-zaman-yonetimi',
    testId: 'zaman-yonetimi',
    categoryId: 'kisisel-gelisim',
    name: 'Zaman Büyücüsü',
    description: 'Zaman yönetimi becerilerini ölçtün. Zamanını ne kadar iyi kullanıyorsun?',
    icon: '⏳',
    color: '#F59E0B',
    gradient: 'from-yellow-500 to-amber-600',
  },
  'kisisel-gelisim-degisim-uyumu': {
    id: 'kisisel-gelisim-degisim-uyumu',
    testId: 'degisim-uyumu',
    categoryId: 'kisisel-gelisim',
    name: 'Değişim Ustası',
    description: 'Değişime uyum seviyeni keşfettin. Değişimle ne kadar barışıksın?',
    icon: '🔄',
    color: '#F59E0B',
    gradient: 'from-yellow-500 to-amber-600',
  },

  // ZİHİNSEL SAĞLIK & STRES YÖNETİMİ
  'zihinsel-saglik-stres-kaynagi': {
    id: 'zihinsel-saglik-stres-kaynagi',
    testId: 'stres-kaynagi',
    categoryId: 'zihinsel-saglik',
    name: 'Stres Dedektifi',
    description: 'Stres kaynaklarını keşfettin. Teflon zihinli misin, yoksa felaket senaristi mi?',
    icon: '😰',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-600',
  },
  'zihinsel-saglik-stresle-savas': {
    id: 'zihinsel-saglik-stresle-savas',
    testId: 'stresle-savas',
    categoryId: 'zihinsel-saglik',
    name: 'Savaş Sanatçısı',
    description: 'Stresle savaş sanatını öğrendin. Sorunla yüzleşir misin, yoksa kafanı kuma mı gömersin?',
    icon: '🛡️',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-600',
  },
  'zihinsel-saglik-kaygi-seviyesi': {
    id: 'zihinsel-saglik-kaygi-seviyesi',
    testId: 'kaygi-seviyesi',
    categoryId: 'zihinsel-saglik',
    name: 'Sakin Deniz',
    description: 'Kaygı seviyeni ölçtün. Zihnin sakin bir deniz mi, yoksa sürekli alarmda mı?',
    icon: '🌊',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-600',
  },
  'zihinsel-saglik-dusunce-sarmali': {
    id: 'zihinsel-saglik-dusunce-sarmali',
    testId: 'dusunce-sarmali',
    categoryId: 'zihinsel-saglik',
    name: 'Zihin Kaşifi',
    description: 'Düşünce sarmalını keşfettin. Zihin labirentinin bir sakini misin?',
    icon: '🌀',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-600',
  },
  'zihinsel-saglik-hayat-denge': {
    id: 'zihinsel-saglik-hayat-denge',
    testId: 'hayat-denge',
    categoryId: 'zihinsel-saglik',
    name: 'Denge Ustası',
    description: 'Hayat-denge tekerleğini değerlendirdin. Tekerleğin pürüzsüz mü dönüyor?',
    icon: '⚖️',
    color: '#10B981',
    gradient: 'from-green-500 to-emerald-600',
  },

  // SOSYAL HAYAT & İLETİŞİM
  'sosyal-hayat-iletisim-tarzi': {
    id: 'sosyal-hayat-iletisim-tarzi',
    testId: 'iletisim-tarzi',
    categoryId: 'sosyal-hayat',
    name: 'İletişim Ustası',
    description: 'İletişim tarzını keşfettin. Pasif mi, agresif mi, kendinden emin mi?',
    icon: '💬',
    color: '#F97316',
    gradient: 'from-orange-500 to-amber-600',
  },
  'sosyal-hayat-empati-gucu': {
    id: 'sosyal-hayat-empati-gucu',
    testId: 'empati-gucu',
    categoryId: 'sosyal-hayat',
    name: 'Empati Büyücüsü',
    description: 'Empati gücünü ölçtün. Başkalarının ayakkabılarıyla yürüyebilir misin?',
    icon: '🤗',
    color: '#F97316',
    gradient: 'from-orange-500 to-amber-600',
  },
  'sosyal-hayat-hayir-diyebilme': {
    id: 'sosyal-hayat-hayir-diyebilme',
    testId: 'hayir-diyebilme',
    categoryId: 'sosyal-hayat',
    name: 'Sınır Koyucu',
    description: '\'Hayır\' diyebilme sanatını öğrendin. Sınırlarını koruyabiliyor musun?',
    icon: '✋',
    color: '#F97316',
    gradient: 'from-orange-500 to-amber-600',
  },
  'sosyal-hayat-arkadaslik-kalitesi': {
    id: 'sosyal-hayat-arkadaslik-kalitesi',
    testId: 'arkadaslik-kalitesi',
    categoryId: 'sosyal-hayat',
    name: 'Arkadaş Pusulacısı',
    description: 'Arkadaşlık kalitesini değerlendirdin. İlişkilerin ne kadar derin?',
    icon: '👫',
    color: '#F97316',
    gradient: 'from-orange-500 to-amber-600',
  },
  'sosyal-hayat-sosyal-cesaret': {
    id: 'sosyal-hayat-sosyal-cesaret',
    testId: 'sosyal-cesaret',
    categoryId: 'sosyal-hayat',
    name: 'Sosyal Kahraman',
    description: 'Sosyal cesaret seviyeni ölçtün. Yeni insanlarla tanışmaya açık mısın?',
    icon: '🎤',
    color: '#F97316',
    gradient: 'from-orange-500 to-amber-600',
  },

  // EBEVEYNLİK PUSULASI & ÇOCUK GELİŞİMİ
  'ebeveynlik-ebeveynlik-karnesi': {
    id: 'ebeveynlik-ebeveynlik-karnesi',
    testId: 'ebeveynlik-karnesi',
    categoryId: 'ebeveynlik',
    name: 'Ebeveyn Pusulacısı',
    description: 'Ebeveynlik karnenizi gördün. Hangi tip anne/babasın?',
    icon: '👨‍👩‍👧‍👦',
    color: '#14B8A6',
    gradient: 'from-teal-500 to-cyan-600',
  },
  'ebeveynlik-cocuk-mizaci': {
    id: 'ebeveynlik-cocuk-mizaci',
    testId: 'cocuk-mizaci',
    categoryId: 'ebeveynlik',
    name: 'Mizaç Kaşifi',
    description: 'Çocuğunun mizacını keşfettin. Onun fabrika ayarlarını öğrendin.',
    icon: '👶',
    color: '#14B8A6',
    gradient: 'from-teal-500 to-cyan-600',
  },
  'ebeveynlik-disiplin-yaklasimi': {
    id: 'ebeveynlik-disiplin-yaklasimi',
    testId: 'disiplin-yaklasimi',
    categoryId: 'ebeveynlik',
    name: 'Bilge Rehber',
    description: 'Disiplin yaklaşımını değerlendirdin. Nasıl bir rehberlik tarzın var?',
    icon: '📚',
    color: '#14B8A6',
    gradient: 'from-teal-500 to-cyan-600',
  },
  'ebeveynlik-dijital-anne-babalik': {
    id: 'ebeveynlik-dijital-anne-babalik',
    testId: 'dijital-anne-babalik',
    categoryId: 'ebeveynlik',
    name: 'Dijital Rehber',
    description: 'Dijital çağda ebeveynlik yaklaşımını keşfettin. Teknolojiyle nasıl barışıksın?',
    icon: '📱',
    color: '#14B8A6',
    gradient: 'from-teal-500 to-cyan-600',
  },
  'ebeveynlik-ailenin-birlikteligi': {
    id: 'ebeveynlik-ailenin-birlikteligi',
    testId: 'ailenin-birlikteligi',
    categoryId: 'ebeveynlik',
    name: 'Aile Pusulacısı',
    description: 'Aile birlikteliğini değerlendirdin. Aile bağların ne kadar güçlü?',
    icon: '🏠',
    color: '#14B8A6',
    gradient: 'from-teal-500 to-cyan-600',
  },
};

// Pusula Kids için rozetler (kategori bazlı genel rozetler)
export const pusulaKidsCategoryBadges: { [key: string]: TestBadge } = {
  'mizac-duygu-dunyasi-completed': {
    id: 'mizac-duygu-dunyasi-completed',
    testId: 'completed',
    categoryId: 'mizac-duygu-dunyasi',
    name: 'Mizaç Kaşifi',
    description: 'Mizaç ve Duygu Dünyası kategorisini keşfettin. Çocuğunun iç dünyasını anladın.',
    icon: '🌙',
    color: '#6366F1',
    gradient: 'from-indigo-500 to-violet-600',
  },
  'sosyal-oyun-becerileri-completed': {
    id: 'sosyal-oyun-becerileri-completed',
    testId: 'completed',
    categoryId: 'sosyal-oyun-becerileri',
    name: 'Oyun Pusulacısı',
    description: 'Sosyal ve Oyun Becerileri kategorisini keşfettin. Çocuğunun oyun dünyasını anladın.',
    icon: '🎮',
    color: '#F59E0B',
    gradient: 'from-amber-500 to-yellow-600',
  },
  'ogrenme-zeka-gelisim-completed': {
    id: 'ogrenme-zeka-gelisim-completed',
    testId: 'completed',
    categoryId: 'ogrenme-zeka-gelisim',
    name: 'Öğrenme Pusulacısı',
    description: 'Öğrenme ve Zeka Gelişimi kategorisini keşfettin. Çocuğunun öğrenme tarzını anladın.',
    icon: '🧠',
    color: '#10B981',
    gradient: 'from-emerald-500 to-teal-600',
  },
  'baglanma-ebeveynlik-completed': {
    id: 'baglanma-ebeveynlik-completed',
    testId: 'completed',
    categoryId: 'baglanma-ebeveynlik',
    name: 'Bağlanma Ustası',
    description: 'Bağlanma ve Ebeveynlik kategorisini keşfettin. Çocuğunla bağını güçlendirdin.',
    icon: '💝',
    color: '#EC4899',
    gradient: 'from-pink-500 to-rose-600',
  },
  'davranis-duzenleme-completed': {
    id: 'davranis-duzenleme-completed',
    testId: 'completed',
    categoryId: 'davranis-duzenleme',
    name: 'Davranış Pusulacısı',
    description: 'Davranış Düzenleme kategorisini keşfettin. Çocuğunun davranışlarını anladın.',
    icon: '✨',
    color: '#3B82F6',
    gradient: 'from-blue-500 to-indigo-600',
  },
};

// Tüm test rozetlerini birleştir
export const allTestBadges = {
  ...pusulaTestBadges,
  ...pusulaKidsCategoryBadges,
};

// Rozet bulma yardımcı fonksiyonu
export function getTestBadge(categoryId: string, scaleId: string): TestBadge | undefined {
  const badgeId = `${categoryId}-${scaleId}`;
  return allTestBadges[badgeId];
}

// Kategoriye göre rozetleri filtrele
export function getBadgesByCategory(categoryId: string): TestBadge[] {
  return Object.values(allTestBadges).filter(badge => badge.categoryId === categoryId);
}


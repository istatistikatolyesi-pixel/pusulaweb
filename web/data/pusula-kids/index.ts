// Merkezi veri dosyası - Pusula Kids kategorilerini birleştirir
import type { QuizData, Category } from '@/types/quiz';

// JavaScript dosyalarını import et (Next.js bunları destekler)
// @ts-ignore - JavaScript dosyaları için tip kontrolü yok
import kategori1Data from './data-kategori-1';
// @ts-ignore
import kategori2Data from './data-kategori-2';
// @ts-ignore
import kategori3Data from './data-kategori-3';
// @ts-ignore
import kategori4Data from './data-kategori-4';
// @ts-ignore
import kategori5Data from './data-kategori-5';

// Kategori ID'lerini eşleştir
export const quizData = {
  'mizac-duygu-dunyasi': {
    id: 'mizac-duygu-dunyasi',
    ...kategori1Data,
  },
  'sosyal-oyun-becerileri': {
    id: 'sosyal-oyun-becerileri',
    ...kategori2Data,
  },
  'ogrenme-zeka-gelisim': {
    id: 'ogrenme-zeka-gelisim',
    ...kategori3Data,
  },
  'baglanma-ebeveynlik': {
    id: 'baglanma-ebeveynlik',
    ...kategori4Data,
  },
  'davranis-duzenleme': {
    id: 'davranis-duzenleme',
    ...kategori5Data,
  },
} as unknown as QuizData;

// Kategorileri liste olarak da export et
export const categories = Object.values(quizData);

// Yardımcı fonksiyonlar
export function getCategory(id: string): Category | undefined {
  return quizData[id];
}

export function getScale(categoryId: string, scaleId: string) {
  const category = quizData[categoryId];
  if (!category) return undefined;
  return category.scales.find((scale) => scale.id === scaleId);
}


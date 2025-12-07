// Merkezi veri dosyası - Tüm kategorileri birleştirir
import type { QuizData, Category } from '@/types/quiz';

// JavaScript dosyalarını import et (Next.js bunları destekler)
// @ts-ignore - JavaScript dosyaları için tip kontrolü yok
import askHayatiData from './data-ask-hayati';
// @ts-ignore
import kariyerBasariData from './data-kariyer-basari';
// @ts-ignore
import kisiselGelisimData from './data-kisisel-gelisim';
// @ts-ignore
import zihinselSaglikData from './data-zihinsel-saglik';
// @ts-ignore
import sosyalHayatData from './data-sosyal-hayat';
// @ts-ignore
import ebeveynlikData from './data-ebeveynlik';

// Kategori ID'lerini eşleştir
export const quizData: QuizData = {
  'ask-hayati': {
    id: 'ask-hayati',
    ...askHayatiData,
  },
  'kariyer-basari': {
    id: 'kariyer-basari',
    ...kariyerBasariData,
  },
  'kisisel-gelisim': {
    id: 'kisisel-gelisim',
    ...kisiselGelisimData,
  },
  'zihinsel-saglik': {
    id: 'zihinsel-saglik',
    ...zihinselSaglikData,
  },
  'sosyal-hayat': {
    id: 'sosyal-hayat',
    ...sosyalHayatData,
  },
  'ebeveynlik': {
    id: 'ebeveynlik',
    ...ebeveynlikData,
  },
} as QuizData;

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


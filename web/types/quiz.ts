// Type definitions for Quiz data structure

export interface Question {
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
  };
  scores: {
    A: number;
    B: number;
    C: number;
  };
}

export interface ScaleResult {
  title: string;
  content: string; // Kısa içerik (backward compatibility için)
  categoryTitle?: string; // Kategori Başlığınız
  detailedContent?: string; // Genel Değerlendirme (detaylı)
  superPowers?: string[]; // Gizli Süper Güçleriniz / Süper Güçleriniz
  developmentAreas?: string[]; // Gelişim Alanları & Pratik Tavsiyeler
  actionStep?: string; // Harekete Geçirici İlk Adım
}

export interface ScaleResults {
  high: ScaleResult;
  medium: ScaleResult;
  low: ScaleResult;
}

export interface PointRanges {
  high: number;
  medium: number;
}

export interface Scale {
  id: string;
  title: string;
  description: string;
  icon: string;
  questions: Question[];
  results: ScaleResults;
  pointRanges: PointRanges;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  scales: Scale[];
}

export interface QuizData {
  [key: string]: Category;
}


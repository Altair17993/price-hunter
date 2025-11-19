export enum UserPlan {
  FREE = 'GRATIS',
  STANDARD = 'ESTANDAR',
  PREMIUM = 'PREMIUM'
}

export interface UserProfile {
  id: string;
  name: string;
  plan: UserPlan;
  searchCount: number;
  maxFreeSearches: number;
}

export interface ProductOption {
  id: string;
  seller: string;
  price: number;
  quantity: number; // e.g., 1, 6, 12 (pack size)
  unitPrice: number;
  url: string;
  isPrime: boolean;
  deliveryDate?: string;
  isBestValue: boolean;
}

export interface Product {
  id: string;
  name: string;
  originalUrl: string;
  addedAt: number;
  lastSearchAt?: number;
  lastResults?: ProductOption[];
  bestDealUrl?: string;
  aiAnalysis?: string; // Explanation from Gemini
}

export const AFFILIATE_TAG = "racoonaist00-20";
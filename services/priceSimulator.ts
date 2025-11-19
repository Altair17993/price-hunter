import { ProductOption, UserProfile, UserPlan } from '../types';
import { monetizeUrl } from './affiliateService';
import { analyzeDeals } from './geminiService';

// Helper to generate random variation
const randomPrice = (base: number) => parseFloat((base * (0.8 + Math.random() * 0.4)).toFixed(2));

export const simulatePriceSearch = async (
  productName: string, 
  originalUrl: string, 
  user: UserProfile
): Promise<{ options: ProductOption[], analysis: string }> => {
  
  // Check limits
  if (user.plan === UserPlan.FREE && user.searchCount >= user.maxFreeSearches) {
    throw new Error("Límite de búsquedas alcanzado");
  }

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const basePrice = 25.00; // Mock base price
  
  // Generate 3 mocked options
  const options: ProductOption[] = [
    {
      id: crypto.randomUUID(),
      seller: "Amazon EU S.a.r.L.",
      price: randomPrice(basePrice),
      quantity: 1,
      unitPrice: 0, // calc below
      url: monetizeUrl(originalUrl),
      isPrime: true,
      deliveryDate: "Mañana",
      isBestValue: false
    },
    {
      id: crypto.randomUUID(),
      seller: "Vendedor Externo",
      price: randomPrice(basePrice * 0.9), // Slightly cheaper usually but shipping costs
      quantity: 1,
      unitPrice: 0,
      url: monetizeUrl(originalUrl),
      isPrime: false,
      deliveryDate: "3-5 días",
      isBestValue: false
    },
    {
      id: crypto.randomUUID(),
      seller: "Amazon Pack Ahorro",
      price: randomPrice(basePrice * 2.5), // Pack of 3
      quantity: 3,
      unitPrice: 0,
      url: monetizeUrl(originalUrl),
      isPrime: true,
      deliveryDate: "Mañana",
      isBestValue: false
    }
  ];

  // Calculate Unit Prices
  options.forEach(opt => {
    opt.unitPrice = parseFloat((opt.price / opt.quantity).toFixed(2));
  });

  // Determine Best Value (Lowest Unit Price)
  const bestOption = options.reduce((prev, curr) => prev.unitPrice < curr.unitPrice ? prev : curr);
  options.forEach(opt => {
    if (opt.id === bestOption.id) opt.isBestValue = true;
  });

  // Get AI Analysis
  const analysis = await analyzeDeals(productName, bestOption.price, bestOption.quantity);

  return { options, analysis };
};
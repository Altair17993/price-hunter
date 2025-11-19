import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeDeals = async (productName: string, bestPrice: number, packSize: number): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    
    const prompt = `
      Actúa como un experto en ahorros de Amazon. 
      Analiza esta oferta: "${productName}".
      La mejor opción encontrada cuesta ${bestPrice}€ y es un pack de ${packSize} unidades.
      
      Genera una frase muy breve, persuasiva y en Español explicando por qué esta es una buena compra basándote en el precio unitario o la conveniencia. 
      No menciones nada técnico, solo el beneficio para el usuario. Máximo 20 palabras.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Gemini analysis failed", error);
    return "La mejor opción calculada por precio unitario.";
  }
};
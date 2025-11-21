import { GoogleGenAI } from "@google/genai";
import { Product, Movement } from '../types';

const apiKey = process.env.API_KEY || '';

export const getInventoryAnalysis = async (products: Product[], movements: Movement[]): Promise<string> => {
  if (!apiKey) return "عفواً، مفتاح API غير متوفر.";

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Summarize data to avoid token limits
    const lowStock = products.filter(p => p.stock <= p.minStock).map(p => p.name);
    const totalValue = products.reduce((acc, curr) => acc + (curr.stock * curr.cost), 0);
    const productSummary = JSON.stringify({
      totalProducts: products.length,
      totalValueDZD: totalValue,
      lowStockItems: lowStock,
      lastMovementsCount: movements.length
    });

    const prompt = `
      أنت مساعد ذكي لنظام إدارة مخزون يسمى Sytx.
      حلل البيانات التالية وقدم تقريراً موجزاً باللغة العربية للإدارة.
      
      البيانات:
      ${productSummary}
      
      المطلوب:
      1. نظرة عامة على صحة المخزون.
      2. تحذيرات عاجلة بخصوص النواقص.
      3. نصيحة لتحسين رأس المال العامل.
      
      اجعل الإجابة قصيرة، احترافية، ومباشرة.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "لم يتم استلام رد من النظام الذكي.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء تحليل البيانات. يرجى المحاولة لاحقاً.";
  }
};
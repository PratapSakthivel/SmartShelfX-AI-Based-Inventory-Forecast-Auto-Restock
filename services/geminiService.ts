import { GoogleGenAI, Type } from "@google/genai";
import { Product, AIAnalysisResult } from "../types";

const apiKey = process.env.API_KEY || 'YOUR_API_KEY_HERE'; // In a real app, strict env usage
const ai = new GoogleGenAI({ apiKey });

export const getInventoryForecast = async (products: Product[]): Promise<AIAnalysisResult[]> => {
  const model = "gemini-2.5-flash";
  
  // Construct a prompt context based on current inventory
  const inventoryContext = products.map(p => 
    `SKU: ${p.sku}, Name: ${p.name}, Stock: ${p.currentStock}, ReorderLevel: ${p.reorderLevel}, Category: ${p.category}`
  ).join('\n');

  const prompt = `
    Analyze the following inventory data. 
    Act as an expert supply chain AI. 
    For each item, predict the demand for the next 7 days based on general market trends for these categories and the current stock levels.
    Provide a risk assessment (HIGH if stock < reorderLevel, MEDIUM if close, LOW otherwise).
    Provide a short recommendation (e.g., "Restock immediately", "Monitor").

    Inventory Data:
    ${inventoryContext}
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              sku: { type: Type.STRING },
              predictedDemand: { type: Type.NUMBER, description: "Predicted units sold in next 7 days" },
              riskLevel: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH"] },
              recommendation: { type: Type.STRING }
            },
            required: ["sku", "predictedDemand", "riskLevel", "recommendation"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    
    return JSON.parse(text) as AIAnalysisResult[];
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return [];
  }
};
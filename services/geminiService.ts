import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateBingoItems = async (scenario: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a list of exactly 25 short, funny, and observable items for a bingo game based on this scenario: "${scenario}". 
      The items should be things you can see visually. Keep descriptions under 5 words each if possible.
      The tone should be witty and fun.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        }
      }
    });

    // Parse the response.text directly as it is JSON string due to responseSchema
    const items = JSON.parse(response.text || "[]");
    
    if (!Array.isArray(items)) {
        throw new Error("Invalid response format from AI");
    }

    return items.slice(0, 25); // Ensure max 25
  } catch (error) {
    console.error("Error generating bingo items:", error);
    // Fallback items in case of error to prevent crash
    return [
      "Error Loading AI", "Try Again", "Check Internet", "Free Space", "Sad Robot",
      "System Glitch", "API Timeout", "Developer Error", "Bug Found", "Refresh Page",
      "Wifi Down", "Battery Low", "Server Busy", "Coffee Break", "Out of Tokens",
      "Retry Button", "Contact Support", "Blue Screen", "404 Not Found", "Loading...",
      "Wait for it...", "Still Loading...", "Almost there...", "Maybe Later", "Oops"
    ];
  }
};
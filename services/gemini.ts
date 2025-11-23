import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to validate Base64 string from API
const validateBase64 = (data: string): string => {
    // If it already has the prefix, return as is
    if (data.startsWith('data:image')) return data;
    // Otherwise assume it's raw base64 jpeg (Gemini standard usually)
    return `data:image/jpeg;base64,${data}`;
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
            aspectRatio: "16:9",
            numberOfImages: 1
        }
      }
    });

    // Check for inlineData (Base64)
    const part = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
    if (part && part.inlineData && part.inlineData.data) {
      return validateBase64(part.inlineData.data);
    }
    
    // Fallback if no image found (shouldn't happen on success)
    throw new Error("No image data returned from API");
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw error;
  }
};

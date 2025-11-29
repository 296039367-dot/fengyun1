import { GoogleGenAI, Type } from "@google/genai";
import { EncyclopediaEntry, Language } from "../types";

// Initialize the Gemini Client
// CRITICAL: Ensure process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates the text content for the encyclopedia entry.
 */
export const generateEncyclopediaText = async (
  topic: string,
  language: Language
): Promise<EncyclopediaEntry> => {
  const prompt = `Create a detailed, educational encyclopedia entry for the topic: "${topic}".
  The language must be ${language === Language.CHINESE ? 'Simplified Chinese' : 'English'}.
  Structure the response with a title, a brief engaging subtitle, a comprehensive introduction,
  3-5 detailed content sections (e.g., History, Characteristics, Significance), and a list of 4-6 quick facts.
  Assign a relevant emoji icon to each section.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          subtitle: { type: Type.STRING },
          introduction: { type: Type.STRING },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                heading: { type: Type.STRING },
                content: { type: Type.STRING },
                icon: { type: Type.STRING, description: "A single emoji character" },
              },
            },
          },
          quickFacts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                value: { type: Type.STRING },
              },
            },
          },
        },
        required: ["title", "subtitle", "introduction", "sections", "quickFacts"],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("No text returned from Gemini API");
  }

  // Parse JSON response
  try {
    return JSON.parse(text) as EncyclopediaEntry;
  } catch (e) {
    console.error("Failed to parse JSON", text);
    throw new Error("Failed to parse encyclopedia data.");
  }
};

/**
 * Generates an image representation of the topic.
 */
export const generateEncyclopediaImage = async (topic: string): Promise<string> => {
  try {
    const prompt = `A highly detailed, realistic, encyclopedia-style photograph or illustration of ${topic}.
    Clean composition, professional lighting, suitable for an educational article header.
    No text in the image.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        // We do not set responseMimeType for image generation models when using generateContent for images
        // We iterate through parts to find inlineData
      },
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const parts = candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    
    // Fallback if no image generated (though 2.5-flash-image usually generates one)
    return `https://picsum.photos/800/600?blur=2`; // Fallback placeholder
  } catch (error) {
    console.error("Image generation failed:", error);
    return `https://picsum.photos/800/600?grayscale`; // Error placeholder
  }
};
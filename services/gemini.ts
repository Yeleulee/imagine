import { GoogleGenAI } from "@google/genai";

// Ensure API key is present
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-build' });

// Using the mapped model name for "nano banana" / "gemini flash image"
const MODEL_NAME = 'gemini-2.5-flash-image';

/**
 * Generates an image from a text prompt.
 */
export const generateImage = async (prompt: string, aspectRatio: string = "1:1"): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio
        }
      }
    });

    return parseImageResponse(response);
  } catch (error: any) {
    console.error("Error generating image:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};

/**
 * Edits an existing image based on a text prompt.
 * 
 * @param base64Image The base64 data of the image (without the data prefix).
 * @param mimeType The mime type of the image.
 * @param prompt The instruction for editing (e.g., "Add a retro filter").
 */
export const editImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          { text: prompt }
        ]
      }
    });

    return parseImageResponse(response);
  } catch (error: any) {
    console.error("Error editing image:", error);
    throw new Error(error.message || "Failed to edit image.");
  }
};

/**
 * Helper to extract the image data from the Gemini response.
 * Iterate through parts to find the image part.
 */
const parseImageResponse = (response: any): string => {
  const candidates = response.candidates;
  if (!candidates || candidates.length === 0) {
    throw new Error("No candidates returned from Gemini.");
  }

  const parts = candidates[0].content?.parts;
  if (!parts) {
    throw new Error("No content parts returned.");
  }

  for (const part of parts) {
    // Check for inlineData (the image)
    if (part.inlineData && part.inlineData.data) {
      const mimeType = part.inlineData.mimeType || 'image/png';
      return `data:${mimeType};base64,${part.inlineData.data}`;
    }
  }
  
  // If we found text but no image, it might be a refusal or error description from the model
  const textPart = parts.find((p: any) => p.text);
  if (textPart) {
    throw new Error(`Model returned text instead of image: ${textPart.text}`);
  }

  throw new Error("No valid image data found in response.");
};
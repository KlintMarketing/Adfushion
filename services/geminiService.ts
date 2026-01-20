
import { GoogleGenAI } from "@google/genai";
import { UploadedFile } from "../types";

const IMAGE_MODEL_NAME = 'gemini-2.5-flash-image';
const VIDEO_MODEL_NAME = 'veo-3.1-fast-generate-preview';

/**
 * Checks and ensures an API key is selected via the AI Studio dialog.
 */
async function ensureApiKey() {
  const aistudio = (window as any).aistudio;
  if (aistudio) {
    const hasKey = await aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await aistudio.openSelectKey();
      // Proceed assuming success as per race condition rules
    }
  }
}

/**
 * Generates a single image based on inputs.
 */
async function generateSingleImage(
  modelImage: UploadedFile | null,
  productImages: UploadedFile[],
  mainPrompt: string,
  modelPrompt: string,
  productPrompt: string,
  styleModifier: string,
  seed: number
): Promise<string | null> {
  await ensureApiKey();
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const parts: any[] = [];

    if (modelImage) {
      parts.push({
        inlineData: {
          data: modelImage.data,
          mimeType: modelImage.mimeType
        }
      });
    }

    productImages.forEach(img => {
      parts.push({
        inlineData: {
          data: img.data,
          mimeType: img.mimeType
        }
      });
    });

    const productCount = productImages.length;
    let basePrompt = `
      Create a high-quality marketing image.
      
      ${modelImage ? 'The first image provided is the REFERENCE MODEL (Subject).' : ''}
      ${modelPrompt ? `SPECIFIC MODEL INSTRUCTIONS: ${modelPrompt}` : 'Maintain their identity and pose.'}

      ${productCount > 0 ? `The subsequent ${productCount} image(s) are the PRODUCT(S).` : ''}
      ${productPrompt ? `SPECIFIC PRODUCT INSTRUCTIONS: ${productPrompt}` : 'Integrate them accurately into the scene.'}
      
      MAIN SCENE DESCRIPTION: ${mainPrompt}
      
      STYLE DIRECTIVE: ${styleModifier}
      
      CRITICAL RULES:
      - Preserve the identity of the model.
      - Keep product labels text legible and accurate.
      - Ensure high resolution, sharp focus, and correct anatomy.
      - No distorted faces or limbs.
      - Output ONLY the generated image.
    `;
    
    basePrompt += `\n\n(Variation Seed: ${seed})`;

    parts.push({ text: basePrompt });

    const response = await ai.models.generateContent({
      model: IMAGE_MODEL_NAME,
      contents: { parts },
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
}

/**
 * Generates a batch of 4 unique images.
 */
export async function generateImageBatch(
  modelImage: UploadedFile | null,
  productImages: UploadedFile[],
  mainPrompt: string,
  modelPrompt: string,
  productPrompt: string,
  styleModifier: string
): Promise<string[]> {
  const requests = Array.from({ length: 4 }).map((_, index) => {
    const seed = Math.floor(Math.random() * 1000000) + index;
    return generateSingleImage(modelImage, productImages, mainPrompt, modelPrompt, productPrompt, styleModifier, seed);
  });

  const results = await Promise.all(requests);
  return results.filter((img): img is string => img !== null);
}

/**
 * Generates a video using Veo 3.
 */
export async function generateVideo(
  imageBase64: string,
  prompt: string,
  styleModifier: string
): Promise<string> {
  await ensureApiKey();
  const videoAi = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

  try {
    let operation = await videoAi.models.generateVideos({
      model: VIDEO_MODEL_NAME,
      prompt: `${prompt}. Style: ${styleModifier}`,
      image: {
        imageBytes: cleanBase64,
        mimeType: 'image/png', 
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '9:16'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000));
      operation = await videoAi.operations.getVideosOperation({operation: operation});
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("No video URI returned");

    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);

  } catch (error: any) {
    console.error("Veo Generation Error:", error);
    if (error.message?.includes("Requested entity was not found")) {
        const aistudio = (window as any).aistudio;
        if (aistudio) await aistudio.openSelectKey();
        throw new Error("API Key issue detected. Please try again after selecting a key.");
    }
    throw error;
  }
}

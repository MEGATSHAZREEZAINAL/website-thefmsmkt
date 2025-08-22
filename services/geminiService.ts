import { GoogleGenAI } from "@google/genai";
import type { GeneratedContent } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function generateText(prompt: string): Promise<string> {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
}

async function generateImage(prompt: string): Promise<string> {
    const response = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: prompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '1:1',
        },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error('Image generation failed to produce an image.');
    }

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
}


export const generateMarketingContent = async (productDescription: string): Promise<GeneratedContent> => {
    try {
        const marketingCopyPrompt = `You are a world-class marketing copywriter. Based on the product description below, generate a catchy, one-sentence headline and a compelling short paragraph (2-3 sentences) of marketing copy. Format the output as plain text, with the headline on the first line, followed by the paragraph.
        
        Product Description: "${productDescription}"`;

        const imagePromptGeneratorPrompt = `You are an expert AI image prompt engineer. Based on the following product description, create a concise, visually descriptive prompt for an image generation model. The goal is a clean, professional, and appealing product photograph on a minimalist, complementary colored background, with soft lighting. Just return the prompt, no extra text.
        
        Product: "${productDescription}"`;

        const [marketingCopy, imageGenPrompt] = await Promise.all([
            generateText(marketingCopyPrompt),
            generateText(imagePromptGeneratorPrompt)
        ]);
        
        const imageUrl = await generateImage(imageGenPrompt);

        return { marketingCopy, imageUrl };
    } catch (error) {
        console.error("Error in generateMarketingContent:", error);
        throw new Error("Failed to generate marketing content. The AI may be experiencing high traffic. Please try again later.");
    }
};

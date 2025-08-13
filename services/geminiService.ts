
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePostContent = async (title: string): Promise<GenerateContentResponse> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Write a detailed, engaging, and well-structured blog post about "${title}". The post should be in markdown format.`,
    config: {
      temperature: 0.7,
      topP: 1,
      topK: 32,
    },
  });
  return response;
};

export const streamPostContent = async (title: string) => {
    return ai.models.generateContentStream({
        model: 'gemini-2.5-flash',
        contents: `Write a detailed, engaging, and well-structured blog post about "${title}". The post should be in markdown format. Use headings, lists, and bold text to improve readability.`,
        config: {
          temperature: 0.7,
        },
    });
};

export const suggestTitles = async (content: string): Promise<string[]> => {
  if (!content.trim()) return [];
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Based on the following blog post content, suggest 5 creative and SEO-friendly titles. Here is the content:\n\n---\n\n${content.substring(0, 4000)}`,
    config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.OBJECT,
            properties: {
                titles: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING
                    }
                }
            }
        }
    }
  });
  const jsonResponse = JSON.parse(response.text);
  return jsonResponse.titles || [];
};

export const generateSummary = async (content: string): Promise<string> => {
    if (!content.trim()) return "";
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Create a concise, one-paragraph summary (around 50-70 words) for the following blog post:\n\n---\n\n${content.substring(0, 8000)}`,
    });
    return response.text;
};

export const generateImage = async (prompt: string): Promise<string> => {
  const response = await ai.models.generateImages({
    model: 'imagen-3.0-generate-002',
    prompt: `A visually stunning, high-quality blog post header image representing: "${prompt}". Minimalist, professional, digital art style.`,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: '16:9',
    },
  });

  const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
  return `data:image/jpeg;base64,${base64ImageBytes}`;
};

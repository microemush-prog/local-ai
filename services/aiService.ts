import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available as an environment variable
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface FilePayload {
    inlineData: {
        data: string; // base64 encoded string
        mimeType: string;
    };
}

export async function getAiResponse(prompt: string, file?: FilePayload, systemInstruction?: string): Promise<string> {
    try {
        // gemini-2.5-flash is a multimodal model that can handle text and images
        const model = 'gemini-2.5-flash'; 
        
        const contents = file 
            ? { parts: [{ text: prompt }, file] }
            : prompt;

        const response = await ai.models.generateContent({
            model: model,
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API error:", error);
        return "I seem to be having trouble connecting to my core processing unit. Please check the configuration and your connection.";
    }
}

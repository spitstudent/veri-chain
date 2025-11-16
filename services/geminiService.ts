
import { GoogleGenAI, Type } from "@google/genai";
import type { DocumentData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generateId = () => `DOC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

export const generateDocumentData = async (prompt: string): Promise<DocumentData> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Based on the following request, generate the data for a customs document. The request is: "${prompt}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        documentType: { type: Type.STRING, description: 'Type of document (e.g., Bill of Lading, Certificate of Origin).' },
                        issuer: { type: Type.STRING, description: 'The entity issuing the document.' },
                        owner: { type: Type.STRING, description: 'The current owner of the goods.' },
                        origin: { type: Type.STRING, description: 'The country/port of origin.' },
                        destination: { type: Type.STRING, description: 'The country/port of destination.' },
                        contents: { type: Type.STRING, description: 'A brief description of the contents.' },
                    },
                    required: ['documentType', 'issuer', 'owner', 'origin', 'destination', 'contents'],
                },
            },
        });
        
        const jsonText = response.text.trim();
        const parsedData = JSON.parse(jsonText);

        return {
            ...parsedData,
            documentId: generateId(),
            issueDate: new Date().toISOString(),
        };

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate document data from Gemini API.");
    }
};

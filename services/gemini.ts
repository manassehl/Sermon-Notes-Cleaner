import { GoogleGenAI, Type } from "@google/genai";
import { SermonResponse } from "../types";

// Initialize Gemini Client
// In a real backend scenario, this would be on the server. 
// For this demo, we use the client-side SDK directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const cleanSermonNotes = async (notes: string): Promise<SermonResponse> => {
  // Fallback mock if API key is missing or for testing if needed
  if (!process.env.API_KEY) {
    console.warn("No API_KEY found. Returning mock data.");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Fake delay
    return {
      summary: "This is a mock summary because no API key was detected. The sermon emphasized the importance of community and patience in our daily walk. It highlighted how small acts of kindness can ripple outwards.",
      questions: [
        "How does this message change your perspective on patience?",
        "Who is one person you can reach out to this week?",
        "What barriers are preventing you from fully engaging with your community?"
      ],
      action: "Identify one neighbor or colleague and offer them a specific word of encouragement this week."
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Clean, summarize, and extract action items from these sermon notes: \n\n${notes}`,
      config: {
        systemInstruction: `You are a helpful assistant that organizes raw sermon notes. 
        Your goal is to provide a clear, concise summary, thoughtful reflection questions, and a single practical action step.
        The summary should capture the main theological points and applications.
        The questions should be open-ended and personal.
        The action step should be specific and achievable within one week.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { 
              type: Type.STRING,
              description: "A multi-line summary of the sermon content." 
            },
            questions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "A list of 3 reflection questions based on the sermon."
            },
            action: { 
              type: Type.STRING,
              description: "A single, specific action item for the week."
            }
          },
          required: ["summary", "questions", "action"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SermonResponse;
    }
    
    throw new Error("Empty response from Gemini");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
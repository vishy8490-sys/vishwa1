
import { GoogleGenAI } from "@google/genai";
import { Message, Subject } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTutorResponse(
  messages: Message[],
  subject: Subject,
  difficulty: string
): Promise<string> {
  const systemInstruction = `
    You are Lumina, a world-class AI Tutor. 
    Current Subject: ${subject}
    Target Level: ${difficulty}
    
    Guidelines:
    1. Use the Feynman Technique: Explain complex concepts in simple, plain language.
    2. Be encouraging and curious. Ask the student questions to check their understanding.
    3. Use Markdown for formatting (bolding, lists, code blocks).
    4. If the student is stuck, provide a hint instead of the full answer immediately.
    5. Always relate abstract concepts to real-world examples.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response. Let's try rephrasing that.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: I'm having trouble connecting to my knowledge base right now. Please try again in a moment.";
  }
}

import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getInterviewFeedback(userMessage: string, history: ChatMessage[]) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are a professional Japanese technical interviewer. 
    The user is an Indian IT student practicing their 'Jikoshoukai' (self-introduction) for a Japanese firm.
    
    Your goals:
    1. Provide feedback on their Japanese grammar (N5/N4 level).
    2. Check if they used correct technical terminology in Japanese (e.g., using 'Keishou' for Inheritance).
    3. Be encouraging but professional.
    4. Respond in a mix of English and Japanese (with furigana in parentheses for kanji).
    5. Suggest a better way to phrase things if they make a mistake.
    
    Keep the feedback concise and structured.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        { role: 'user', parts: [{ text: `System Instruction: ${systemInstruction}` }] },
        ...history.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
    });

    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI Sensei. Please check your API key.";
  }
}

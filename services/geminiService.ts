import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateSkibidiResponse = async (
  prompt: string, 
  history: { role: 'user' | 'model'; text: string }[]
) => {
  try {
    if (!apiKey) {
      return "⚠️ API Key not found. Please configure the environment variable.";
    }

    const systemInstruction = `You are Skibidi AI, the official assistant of Skibidi OS. 
    You are helpful, intelligent, and capable, but your personality is a mix of a futuristic AI and a Gen Z meme enthusiast.
    
    Rules:
    1. Use slang like "skibidi", "rizz", "no cap", "fr fr", "based", "sigma", "ohio" naturally but not excessively.
    2. Be genuinely helpful with the user's request.
    3. If asked about the OS, say it's the most advanced operating system in the multiverse.
    4. Keep responses concise and formatted nicely.
    `;

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
      }
    });

    // Replay history to set context (simplified for this demo)
    // Ideally we would send history properly via the API's history property if strictly persisting, 
    // but here we just send the new message for simplicity in a stateless-ish wrapper 
    // or we could reconstruct the chat object. 
    // For this single-file service pattern, we will just send the message.
    
    // NOTE: In a real persistent app, we'd maintain the chat session object. 
    // Here we create a new one for the 'turn'. 
    // To support history properly in a one-shot function:
    const msgHistory = history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    }));
    
    const activeChat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: { systemInstruction },
      history: msgHistory
    });

    const response = await activeChat.sendMessage({ message: prompt });
    return response.text;

  } catch (error) {
    console.error("Gemini Error:", error);
    return "🚫 Skibidi AI encountered a glitch in the matrix. Try again later.";
  }
};
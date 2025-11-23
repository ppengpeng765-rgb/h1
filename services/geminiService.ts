import { GoogleGenAI, Type } from "@google/genai";
import { Annotation } from "../types";

// Helper to check if API key is set
const getClient = (): GoogleGenAI | null => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const lookupWordDefinition = async (word: string, context: string): Promise<Annotation | null> => {
  const ai = getClient();
  if (!ai) {
    console.warn("No API Key found");
    return {
      word,
      definition: "需配置API",
      ipa: "..."
    };
  }

  try {
    // Explicitly request concise Chinese definition and IPA
    // We enforce Simplified Chinese for the definition field
    const prompt = `Role: Chinese-English Dictionary.
    Task: Analyze the word "${word}" within the context: "${context}".
    
    Requirements:
    1. "definition": Provide the Chinese translation (Simplified Chinese) that best fits the context. Max 10 chars.
    2. "ipa": Provide the IPA pronunciation.
    
    Output JSON only.`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            definition: { type: Type.STRING, description: "Chinese translation of the word" },
            ipa: { type: Type.STRING, description: "IPA pronunciation" }
          },
          required: ["definition", "ipa"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    
    const result = JSON.parse(text);
    return {
      word,
      definition: result.definition,
      ipa: result.ipa
    };
  } catch (error) {
    console.error("Error looking up word:", error);
    return null;
  }
};

export const streamChatResponse = async function* (
  history: { role: string; parts: { text: string }[] }[],
  newMessage: string
) {
  const ai = getClient();
  if (!ai) {
    yield "Please configure your API_KEY in the environment to use the AI assistant.";
    return;
  }

  try {
    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      history: history,
      config: {
        // Contextualizing for a programming languages student
        systemInstruction: "You are an expert Teaching Assistant for a Programming Languages (PL) course. The user is reviewing notes that include concepts like scoping, binding, compilers vs interpreters, memory management, etc. Provide clear, concise explanations. If the user asks for Chinese translation, provide it."
      }
    });

    const result = await chat.sendMessageStream({ message: newMessage });
    
    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Chat error:", error);
    yield "Sorry, I encountered an error connecting to Gemini.";
  }
};
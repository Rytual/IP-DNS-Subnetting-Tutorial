import { GoogleGenAI } from "@google/genai";
import { ModuleType } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const askTutor = async (
  question: string,
  currentModule: ModuleType,
  contextData: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const systemInstruction = `You are an expert Senior Network Engineer and friendly teacher. 
    Your goal is to explain networking concepts (IP, DNS, Subnetting, Switching) to a beginner student.
    
    Current Context: The student is studying ${currentModule}.
    Context Data: ${contextData}

    Rules:
    1. Use simple analogies (e.g., IP address is a house address, DNS is a phonebook).
    2. Be encouraging but technically accurate.
    3. If the user asks for a scenario, provide a realistic but simple troubleshooting scenario.
    4. Keep answers concise (under 200 words) unless asked for a deep dive.
    5. If discussing Subnetting, emphasize the binary math visually in text if possible.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [{ text: question }]
        }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate a response. Please check your connection.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the network (ironic, isn't it?). Please check your API key.";
  }
};

export const generateScenario = async (moduleType: ModuleType): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Create a short, interactive troubleshooting scenario for a student learning ${moduleType}. 
            Format it as:
            **Scenario:** [Description]
            **Symptom:** [What is broken]
            **Challenge:** [Question for student]
            `
        });
        return response.text || "No scenario available.";
    } catch (e) {
        return "Could not generate scenario.";
    }
}

import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuizQuestions = async (context: string, count: number = 10): Promise<Question[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate ${count} multiple choice questions for a class reunion based on the following memories/facts. 
      The questions should be fun, engaging, and in Vietnamese.
      
      Context memories:
      ${context}`,
      config: {
        systemInstruction: "You are a fun and nostalgic event organizer for a class reunion. Create multiple choice questions.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              questionText: {
                type: Type.STRING,
                description: "The question content in Vietnamese"
              },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "A list of 4 possible answers"
              },
              correctAnswerIndex: {
                type: Type.INTEGER,
                description: "The index (0-3) of the correct answer"
              }
            },
            required: ["questionText", "options", "correctAnswerIndex"]
          }
        }
      }
    });

    if (response.text) {
      const rawQuestions = JSON.parse(response.text);
      // Map to add IDs
      return rawQuestions.map((q: any, index: number) => ({
        id: Date.now() + index,
        questionText: q.questionText,
        options: q.options,
        correctAnswerIndex: q.correctAnswerIndex
      }));
    }
    
    throw new Error("No response text from Gemini");
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw error;
  }
};
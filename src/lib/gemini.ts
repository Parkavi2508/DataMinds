import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  sentiment: "Positive" | "Negative" | "Neutral";
  confidence: number;
  emotion: string;
  sarcasm: boolean;
  language: string;
  aspects: { aspect: string; sentiment: string }[];
  insights: {
    pros: string[];
    cons: string[];
    summary: string;
    actionable: string;
  };
  chatbotResponse: string;
}

export async function analyzeReview(text: string): Promise<AnalysisResult> {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        role: "user",
        parts: [{ text: `Analyze the following customer review and provide a detailed sentiment analysis in JSON format.
        Review: "${text}"
        
        Requirements:
        1. Detect sentiment (Positive, Negative, Neutral).
        2. Provide a confidence score (0-1).
        3. Detect the primary emotion (joy, anger, sadness, etc.).
        4. Detect if sarcasm is present.
        5. Detect the language.
        6. Perform Aspect-Based Sentiment Analysis (ABSA) for common product aspects.
        7. Generate pros, cons, a summary, and an actionable insight.
        8. Provide a helpful chatbot response based on the sentiment and emotion.` }]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sentiment: { type: Type.STRING },
          confidence: { type: Type.NUMBER },
          emotion: { type: Type.STRING },
          sarcasm: { type: Type.BOOLEAN },
          language: { type: Type.STRING },
          aspects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                aspect: { type: Type.STRING },
                sentiment: { type: Type.STRING }
              }
            }
          },
          insights: {
            type: Type.OBJECT,
            properties: {
              pros: { type: Type.ARRAY, items: { type: Type.STRING } },
              cons: { type: Type.ARRAY, items: { type: Type.STRING } },
              summary: { type: Type.STRING },
              actionable: { type: Type.STRING }
            }
          },
          chatbotResponse: { type: Type.STRING }
        },
        required: ["sentiment", "confidence", "emotion", "sarcasm", "language", "aspects", "insights", "chatbotResponse"]
      }
    }
  });

  const response = await model;
  return JSON.parse(response.text || "{}");
}

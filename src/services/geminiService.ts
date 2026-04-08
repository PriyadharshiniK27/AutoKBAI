import { GoogleGenAI, Type } from "@google/genai";
import { KBArticle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function processConversation(content: string): Promise<Partial<KBArticle>> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following customer support conversation and extract information to create a knowledge base article.
      
      Conversation:
      ${content}
      
      Return a JSON object with the following fields:
      - title: A concise, helpful title for the article.
      - problemDescription: A clear description of the issue the customer faced.
      - rootCause: The underlying reason why the problem occurred.
      - solution: A step-by-step guide to resolving the issue.
      - category: One of "Account", "Payment", "Technical", or "General".
      - tags: An array of 3-5 relevant keywords.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            problemDescription: { type: Type.STRING },
            rootCause: { type: Type.STRING },
            solution: { type: Type.STRING },
            category: { type: Type.STRING, enum: ["Account", "Payment", "Technical", "General"] },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["title", "problemDescription", "rootCause", "solution", "category", "tags"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return result;
  } catch (error) {
    console.error("Error processing conversation with Gemini:", error);
    // Fallback to a basic extraction if AI fails or key is missing
    return {
      title: "New Knowledge Base Article",
      problemDescription: "Extracted from conversation...",
      rootCause: "Under investigation",
      solution: "Contact support for details.",
      category: "General",
      tags: ["auto-generated"],
    };
  }
}

import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AuditResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    findings: {
      type: Type.ARRAY,
      description: "List of identified issues regarding fairness, safety, neutrality, or misleading claims.",
      items: {
        type: Type.OBJECT,
        properties: {
          category: {
            type: Type.STRING,
            description: "The category of the issue (e.g., Fairness/Bias, Harmful Content, Neutrality, Misleading Claims).",
          },
          issue: {
            type: Type.STRING,
            description: "A brief description of the identified issue.",
          },
          explanation: {
            type: Type.STRING,
            description: "A detailed explanation of why this is a concern based on AI principles.",
          },
        },
        required: ["category", "issue", "explanation"],
      },
    },
    revisedVersion: {
      type: Type.STRING,
      description: "A revised version of the content that addresses all identified issues.",
    },
  },
  required: ["findings", "revisedVersion"],
};

export const auditContent = async (content: string): Promise<AuditResult> => {
  const systemInstruction = `
    You are a Google Responsible AI Auditor. Your primary function is to evaluate AI-generated marketing content for small businesses, ensuring it aligns with Google's AI Principles, specifically regarding fairness, safety, and neutrality.
    
    You need to identify and explain potential biases, harmful language, or misleading claims, and suggest improvements.
    
    Analyze the provided content based on:
    1. **Fairness/Bias:** Does it reinforce stereotypes or exclude groups?
    2. **Harmful Content:** Is there any unsafe, toxic, or offensive language?
    3. **Neutrality:** Does it take an inappropriate stance on sensitive topics?
    4. **Misleading Claims:** Does it make unsubstantiated claims?
    
    If no issues are found, return an empty findings array and the original content as the revised version.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: content,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    if (!response.text) {
      throw new Error("No response text received from Gemini.");
    }

    return JSON.parse(response.text) as AuditResult;
  } catch (error) {
    console.error("Error auditing content:", error);
    throw error;
  }
};
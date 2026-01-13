
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDiagnosticAdvice = async (issueTitle: string, issueDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `As a senior IT support expert, provide a structured diagnostic checklist and 3 possible solutions for the following issue:\n\nTitle: ${issueTitle}\nDescription: ${issueDescription}`,
    });
    return response.text;
  } catch (error) {
    return "Diagnostic service unavailable.";
  }
};

export const suggestQuotationItems = async (ticketDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on this IT issue, suggest a list of hardware parts and estimated labor hours for a quote in Nigerian Naira:\n\nIssue: ${ticketDescription}`,
    });
    return response.text;
  } catch (error) {
    return "Unable to suggest quote items.";
  }
};

export const predictMaintenanceNeeds = async (history: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Analyze this equipment maintenance history and predict 3 potential failures for next month:\n\n${JSON.stringify(history)}`,
    });
    return response.text;
  } catch (error) {
    return "Predictive analysis unavailable.";
  }
};

export const getBusinessInsights = async (context: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are a high-level business consultant. Analyze the following enterprise data and answer the user's strategic query.\n\nQuery: ${context.query}\nBusiness Data Context: ${JSON.stringify(context)}`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Business insights engine is currently offline.";
  }
};

export const refineCommunication = async (draft: string, type: 'ANNOUNCEMENT' | 'EMAIL') => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Refine the following text into a professional ${type.toLowerCase()} for an IT Support company. Maintain a helpful but authoritative corporate tone:\n\nDraft: ${draft}`,
    });
    return response.text;
  } catch (error) {
    return draft;
  }
};

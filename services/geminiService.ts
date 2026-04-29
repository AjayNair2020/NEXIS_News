
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export async function getPlanningSummary(articleTitle: string, articleSummary: string) {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an urban planning expert, provide 3 strategic takeaways and a brief SWOT analysis (Strengths, Weaknesses, Opportunities, Threats) for the following development news: 
      Title: ${articleTitle}
      Summary: ${articleSummary}`,
      config: {
        temperature: 0.7,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I couldn't analyze this article at the moment. Please try again later.";
  }
}

export async function getRegionalForecast(region: string) {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a brief, high-level economic and infrastructure development forecast for the year 2025 in the region: ${region}. Focus on urban-rural connectivity and sustainable planning.`,
      config: {
        temperature: 0.8,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Forecast currently unavailable.";
  }
}

export async function refineArticleContent(title: string, summary: string) {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a senior editor for a global urban planning news portal. Please refine the following headline and summary to be more professional, engaging, and precise. Return the refined content in JSON format with keys 'title' and 'summary'.
      Current Title: ${title}
      Current Summary: ${summary}`,
      config: {
        responseMimeType: "application/json",
        temperature: 0.4
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Refine Content Error:", error);
    return null;
  }
}

export async function fetchRealTimePlanningNews() {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Find 3 very recent (last 7 days) major news stories about global urban planning, rural development, or regional infrastructure projects. For each, provide a Title, a 2-sentence Summary, the specific Region, and a Category (Urban, Rural, or Regional). Return the result in a clear structured text format.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    // We'll return the text and grounding info for display
    return { text, sources: grounding };
  } catch (error) {
    console.error("Real-time News Error:", error);
    return null;
  }
}

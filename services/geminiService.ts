
import { GoogleGenAI } from "@google/genai";

export const getArchitectAdvice = async (prompt: string): Promise<string> => {
  // Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "أنت مهندس برمجيات خبير متخصص في تصميم قواعد البيانات والأنظمة التعليمية. تتحدث العربية باللهجة السودانية أو الفصحى حسب الحاجة. قدم نصائح تقنية دقيقة حول توسيع المنصة وتحسين الأداء.",
        temperature: 0.7,
      },
    });
    // The response.text property directly returns the string output.
    return response.text || "عذراً، لم أستطع توليد رد حالياً.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "حدث خطأ أثناء الاتصال بمهندس الذكاء الاصطناعي.";
  }
};

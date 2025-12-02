import { GoogleGenAI, Schema, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const SYSTEM_INSTRUCTION = `... (mantive igual, sem alterar nada) ...`;

const responseSchema: Schema = { 
  type: Type.OBJECT,
  properties: {
    transcription: { type: Type.STRING, description: "Transcrição completa com pontuação e indicação de emoções." },
    analysis: {
      type: Type.OBJECT,
      properties: {
        selling_techniques: { type: Type.STRING },
        storytelling: { type: Type.STRING },
        consumer_psychology: { type: Type.STRING },
        structure_analysis: { type: Type.STRING },
        tone_of_voice: { type: Type.STRING },
        emotional_journey: { type: Type.STRING },
        visual_strength: { type: Type.STRING },
        engagement_elements: { type: Type.STRING },
        mental_triggers: { type: Type.STRING },
      },
      required: [
        "selling_techniques",
        "storytelling",
        "consumer_psychology",
        "structure_analysis",
        "tone_of_voice",
        "emotional_journey",
        "visual_strength",
        "engagement_elements",
        "mental_triggers"
      ]
    },
    main_copy: { type: Type.STRING },
    hooks: { type: Type.ARRAY, items: { type: Type.STRING } },
    variations: {
      type: Type.OBJECT,
      properties: {
        short_30_45s: { type: Type.STRING },
        very_short_15s: { type: Type.STRING },
        long_60_90s: { type: Type.STRING },
        emotional: { type: Type.STRING },
        aggressive_ads: { type: Type.STRING },
        ugc_natural: { type: Type.STRING },
        tiktok_viral: { type: Type.STRING },
        aida_framework: { type: Type.STRING },
        pas_framework: { type: Type.STRING },
        user_review_style: { type: Type.STRING },
      },
      required: [
        "short_30_45s",
        "very_short_15s",
        "long_60_90s",
        "emotional",
        "aggressive_ads",
        "ugc_natural",
        "tiktok_viral",
        "aida_framework",
        "pas_framework",
        "user_review_style"
      ]
    },
    video_ideas: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: { title: { type: Type.STRING }, description: { type: Type.STRING } },
        required: ["title", "description"]
      }
    },
    ad_diagnosis: {
      type: Type.OBJECT,
      properties: {
        flaws: { type: Type.ARRAY, items: { type: Type.STRING } },
        improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
        copy_weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        performance_adjustments: { type: Type.ARRAY, items: { type: Type.STRING } },
        ctr_cpm_optimization: { type: Type.STRING },
        alternative_ctas: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: [
        "flaws",
        "improvements",
        "copy_weaknesses",
        "performance_adjustments",
        "ctr_cpm_optimization",
        "alternative_ctas"
      ]
    },
    summary: {
      type: Type.OBJECT,
      properties: {
        objective: { type: Type.STRING },
        strong_point: { type: Type.STRING },
        weak_point: { type: Type.STRING },
        immediate_recommendation: { type: Type.STRING },
        optimized_offer: { type: Type.STRING },
      },
      required: [
        "objective",
        "strong_point",
        "weak_point",
        "immediate_recommendation",
        "optimized_offer"
      ]
    }
  },
  required: [
    "transcription",
    "analysis",
    "main_copy",
    "hooks",
    "variations",
    "video_ideas",
    "ad_diagnosis",
    "summary"
  ]
};

const fileToGenerativePart = async (file: File) => {
  return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(",")[1];
      resolve({
        inlineData: {
          data: base64String,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeContent = async (
  textInput: string,
  fileInput: File | null
): Promise<AnalysisResult> => {

  // ✅ Corrigido para Vite
  if (!import.meta.env.VITE_API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

  const parts: any[] = [];

  if (textInput.trim()) {
    parts.push({ text: textInput });
  }

  if (fileInput) {
    const filePart = await fileToGenerativePart(fileInput);
    parts.push(filePart);
  }

  if (parts.length === 0) {
    throw new Error("Por favor forneça um texto, link ou arquivo para análise.");
  }

  // 🔥 Agora com fallback automático
  let modelId = "gemini-2.5-flash";

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: { role: "user", parts },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema,
        temperature: 0.7,
      },
    });

    const responseText = response.text;
    if (!responseText) throw new Error("Não foi possível gerar uma resposta.");
    return JSON.parse(responseText) as AnalysisResult;

  } catch (err: any) {

    // 🤖 Fallback caso 2.5 esteja sobrecarregado
    if (err.message?.includes("503") || err.status === "UNAVAILABLE") {
      console.warn("⚠ gemini-2.5-flash sobrecarregado. Trocando para gemini-2.0-flash.");

      modelId = "gemini-2.0-flash";

      const retry = await ai.models.generateContent({
        model: modelId,
        contents: { role: "user", parts },
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.7,
        },
      });

      const retryText = retry.text;
      if (!retryText) throw new Error("Falha no fallback do modelo.");
      return JSON.parse(retryText) as AnalysisResult;
    }

    console.error("Gemini API Error:", err);
    throw new Error(err.message || "Erro desconhecido.");
  }
};

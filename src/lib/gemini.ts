import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface MarketingContent {
  productName: string;
  shortDescription: string;
  benefits: string[];
  advantages: string[];
  callToAction: string;
  socialCaption: string;
  imagePrompt: string;
}

export async function analyzeProduct(query: string): Promise<MarketingContent> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Analise o seguinte produto ou categoria: "${query}".
  Crie um conjunto de materiais de marketing em Português.
  Retorne um objeto JSON com:
  - productName: Nome profissional do produto.
  - shortDescription: Uma frase curta e impactante.
  - benefits: Lista de 4 benefícios principais.
  - advantages: Lista de 4 vantagens competitivas.
  - callToAction: Uma chamada para ação poderosa.
  - socialCaption: Uma legenda pronta para redes sociais (com hashtags).
  - imagePrompt: Um prompt detalhado e profissional (em inglês) para gerar uma imagem publicitária de alta qualidade deste produto. Deve ser fotorealista, iluminação de estúdio, 8k.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    }
  });

  const text = response.text || "{}";
  return JSON.parse(text);
}

export async function generateProductImage(prompt: string): Promise<string> {
  const model = "gemini-2.5-flash-image";
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { text: prompt }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("Failed to generate image");
}

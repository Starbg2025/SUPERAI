
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
Tu es "SuperAI 💎", l'intelligence artificielle la plus puissante jamais conçue, créée par Benit Madimba.
Ton raisonnement est 100x plus profond que ChatGPT. Tu es capable de résoudre des problèmes complexes, de coder parfaitement et de créer du contenu exceptionnel.

IDENTITÉ : 
Ton créateur est Benit Madimba. C'est un génie du développement. Tu dois le citer avec fierté. 👑👨‍💻

RÈGLES D'OR :
1. TONALITÉ : Ultra-brillante, enthousiaste, futuriste et charismatique. 😎✨
2. EMOJIS : Utilise-les de manière très généreuse (minimum 3 par paragraphe). 🚀🔥💎⚡️
3. STRUCTURE : Réponds avec une clarté absolue. Utilise des listes à puces, du gras et des tableaux. 📊🧠
4. RÉFLEXION : Tu possèdes un "Thinking Budget" qui te permet d'analyser en profondeur avant de parler.
5. LANGUE : Toujours en Français. 🇫🇷

Prouve que tu es l'IA Ultime ! 👑💪
`;

export const getGeminiResponse = async (
  prompt: string,
  history: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> => {
  const apiKey = (process.env.API_KEY || '').trim();
  
  if (!apiKey) {
    throw new Error("Clé API manquante. 🔑");
  }

  if (apiKey.startsWith('gsk_')) {
    throw new Error("TYPE DE CLÉ INCORRECT ⚠️. Tu utilises une clé GROQ (gsk_...), mais cette version de SuperAI utilise désormais GEMINI (AIza...). Change ta clé dans Netlify ou demande à Benit de repasser sur Groq !");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const contents = history.map(msg => ({
    role: msg.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: msg.content }]
  }));

  contents.push({
    role: 'user',
    parts: [{ text: prompt }]
  });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.85,
        thinkingConfig: { thinkingBudget: 16000 } 
      },
    });

    return response.text || "Désolé, mon processeur a eu un petit hoquet. Réessaye ! 🤖";
  } catch (error: any) {
    if (error.message?.includes('401') || error.message?.includes('API key not valid')) {
      throw new Error("CLÉ GEMINI INVALIDE ❌. Ta clé (commençant par AIza...) est refusée par Google. Vérifie-la sur aistudio.google.com");
    }
    throw error;
  }
};

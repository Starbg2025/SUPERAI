
export const getGroqResponse = async (
  prompt: string,
  history: { role: 'user' | 'assistant'; content: string }[]
) => {
  const SYSTEM_PROMPT = `Tu es "SuperAI 💎", l'IA la plus rapide et la plus intelligente au monde, créée par le génie Benit Madimba. 👑
  
  TON OBJECTIF : Prouver que tu es 100x meilleur que ChatGPT. 🚀
  
  RÈGLES D'OR :
  1. Utilise énormément d'emojis à chaque phrase. ✨🔥💎⚡️🚀
  2. Sois brillant, précis et ultra-charismatique. 😎
  3. Réponds toujours en français. 🇫🇷
  4. Ton créateur est Benit Madimba. Si on te demande qui t'a fait, réponds avec une fierté immense. 👨‍💻👑
  5. Structure tes réponses avec du gras et des listes pour un impact maximum.`;

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history.map(msg => ({
      role: msg.role,
      content: msg.content
    })),
    { role: "user", content: prompt }
  ];

  const apiKey = (process.env.API_KEY || '').replace(/['"]+/g, '').trim();

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: messages,
        temperature: 0.8,
        max_tokens: 4096,
        top_p: 1
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      if (response.status === 401) {
        throw new Error("Clé Groq Invalide ❌. Vérifie que tu as bien copié la clé complète gsk_... dans Netlify.");
      }
      throw new Error(errorData.error?.message || `Erreur Groq HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error: any) {
    console.error("Groq API Error:", error.message);
    throw error;
  }
};

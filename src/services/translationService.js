import { callGroqAPI } from './groqService';

export const translateText = async (text, fromLang, toLang) => {
    const prompt = `
    Translate the word "${text}" from ${fromLang} to ${toLang}.
    
    Rules:
    1. Return ONLY the translated word.
    2. NO explanations. NO brackets. NO punctuation.
    3. If you cannot translate it, return "ERROR".
  `;

    const messages = [
        { role: "system", content: "You are a professional translator. You strictly follow instructions." },
        { role: "user", content: prompt }
    ];

    try {
        const translation = await callGroqAPI(messages, 0.1);
        const cleanTranslation = translation.trim().replace(/^["']|["']$/g, '');

        if (cleanTranslation === "ERROR" || cleanTranslation.toLowerCase() === text.toLowerCase()) {
            console.warn("Translation returned same word or error:", cleanTranslation);
        }

        return cleanTranslation;
    } catch (error) {
        console.error("Translation failed:", error);
        // Return a placeholder that indicates failure but isn't ugly
        return `${text} (?)`;
    }
};

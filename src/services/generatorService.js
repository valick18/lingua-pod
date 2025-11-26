import { callGroqAPI } from './groqService';

export const generateMonologue = async (words, targetLang, nativeLang, options = {}) => {
    const { topic, useMyWords } = options;

    // If using "My Words" mode and no words exist, warn user
    if (useMyWords && (!words || words.length === 0)) {
        return {
            title: "Introduction",
            text: `Welcome to your first lesson in ${targetLang}. Add some words to get started!`,
            nativeText: `Welcome to your first lesson. Add some words to get started!`
        };
    }

    const wordList = useMyWords
        ? words.map(w => `${w.original} -> ${w.translation}`).join(", ")
        : "Select 5-7 interesting words related to the topic.";

    const date = new Date().toLocaleDateString();
    const topicPrompt = topic ? `Topic: "${topic}"` : "Topic: General / Daily Life";
    const modePrompt = useMyWords
        ? `Vocabulary to teach (MUST use these): ${wordList}`
        : `Vocabulary to teach: Select 5-7 interesting words related to the topic "${topic || 'General'}".`;

    try {
        const prompt = `
      Create a short podcast episode script for a language learner.
      Target Language: ${targetLang}
      Native Language: ${nativeLang}
      ${topicPrompt}
      ${modePrompt}
      
      Requirements:
      1. The 'text' should be a monologue PURELY in ${targetLang}. No other languages.
      2. The 'nativeText' should be a translation of the monologue into ${nativeLang}.
      3. The content should be engaging, like a radio host speaking.
      4. Use the vocabulary words naturally in sentences.
      5. Output MUST be valid JSON with keys: 'title', 'text', 'nativeText'.
    `;

        const messages = [
            { role: "system", content: "You are a creative podcast script writer. You output JSON only." },
            { role: "user", content: prompt }
        ];

        const response = await callGroqAPI(messages, 0.7);

        // Parse JSON from response
        // Sometimes LLMs add markdown code blocks, strip them
        const jsonStr = response.replace(/```json/g, '').replace(/```/g, '').trim();
        const result = JSON.parse(jsonStr);

        return {
            title: result.title || `Episode: ${topic || date}`,
            text: result.text,
            nativeText: result.nativeText
        };

    } catch (error) {
        console.error("Generation failed:", error);
        // Fallback
        return {
            title: "Error Generating Episode",
            text: "Sorry, we could not generate the episode at this time. Please check your API key.",
            nativeText: "Error details: " + error.message
        };
    }
};

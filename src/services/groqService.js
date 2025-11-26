const API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const getApiKey = () => {
    // Check both standard Vite env and the one we exposed in config
    return import.meta.env.GROQ_API_KEY || import.meta.env.VITE_GROQ_API_KEY;
};

export const callGroqAPI = async (messages, temperature = 0.7) => {
    const apiKey = getApiKey();

    if (!apiKey) {
        throw new Error('Missing Groq API Key. Please check your .env file.');
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant', // Updated to supported model
                messages: messages,
                temperature: temperature,
                max_tokens: 1024
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Groq API Error: ${errorData.error?.message || response.statusText}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Groq Service Error:', error);
        throw error;
    }
};

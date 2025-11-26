export const speakText = (text, langCode = 'en-US') => {
    return new Promise((resolve, reject) => {
        if (!window.speechSynthesis) {
            reject("Speech synthesis not supported");
            return;
        }

        // Cancel any current speaking
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        // Try to find a voice for the language
        // Note: langCode should be like 'en-US', 'es-ES', 'uk-UA'
        // Browser support varies wildly.
        const voices = window.speechSynthesis.getVoices();
        const voice = voices.find(v => v.lang.includes(langCode));

        if (voice) {
            utterance.voice = voice;
        }

        utterance.lang = langCode;
        utterance.rate = 0.9; // Slightly slower for learning

        utterance.onend = () => {
            resolve();
        };

        utterance.onerror = (e) => {
            reject(e);
        };

        window.speechSynthesis.speak(utterance);
    });
};

export const stopSpeaking = () => {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
};

export const getAvailableVoices = () => {
    return window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
};

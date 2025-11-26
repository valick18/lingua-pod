import React, { useState } from 'react';
import { translateText } from '../services/translationService';

const WordInput = ({ onAddWord, nativeLang, targetLang }) => {
    const [input, setInput] = useState('');
    const [isTranslating, setIsTranslating] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setIsTranslating(true);
        try {
            const translation = await translateText(input, nativeLang, targetLang);
            onAddWord({
                id: Date.now(),
                original: input,
                translation: translation,
                date: new Date().toISOString()
            });
            setInput('');
        } catch (error) {
            console.error("Translation failed", error);
        } finally {
            setIsTranslating(false);
        }
    };

    return (
        <div style={{
            backgroundColor: 'var(--surface-light)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            marginTop: 'var(--spacing-md)'
        }}>
            <form onSubmit={handleSubmit}>
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={`Type in ${nativeLang}...`}
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-md)',
                            paddingRight: '50px',
                            backgroundColor: 'rgba(0,0,0,0.2)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: 'var(--radius-md)',
                            color: 'white',
                            fontSize: '16px'
                        }}
                        disabled={isTranslating}
                    />
                    <button
                        type="submit"
                        disabled={isTranslating || !input.trim()}
                        style={{
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            opacity: input.trim() ? 1 : 0.5,
                            transition: 'all 0.2s'
                        }}
                    >
                        {isTranslating ? '...' : '➜'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default WordInput;

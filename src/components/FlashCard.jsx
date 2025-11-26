import React from 'react';
import { speakText } from '../services/ttsService';

const FlashCard = ({ word, onDelete, targetLang }) => {

    const handlePlay = () => {
        // Map targetLang to code, default to en-US if missing
        // Ideally this mapping should be in a shared utility
        const langMap = {
            'English': 'en-US',
            'German': 'de-DE',
            'Spanish': 'es-ES',
            'French': 'fr-FR',
            'Italian': 'it-IT',
            'Ukrainian': 'uk-UA'
        };
        const code = langMap[targetLang] || 'en-US';
        speakText(word.translation, code).catch(e => console.error(e));
    };

    return (
        <div style={{
            backgroundColor: 'var(--surface-light)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--spacing-sm)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderLeft: '4px solid var(--secondary-color)'
        }}>
            <div style={{ flex: 1 }}>
                <div style={{ fontSize: '18px', fontWeight: 600, color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>{word.translation}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>—</span>
                    <span style={{ fontSize: '16px', color: 'var(--primary-light)' }}>{word.original}</span>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button
                    onClick={handlePlay}
                    style={{
                        color: 'var(--success-color)',
                        fontSize: '20px',
                        padding: '4px'
                    }}
                    title="Listen"
                >
                    🔊
                </button>

                {onDelete && (
                    <button
                        onClick={() => onDelete(word.id)}
                        style={{
                            color: 'var(--danger-color)',
                            fontSize: '20px',
                            padding: '4px',
                            opacity: 0.8
                        }}
                        title="Delete"
                    >
                        🗑️
                    </button>
                )}
            </div>
        </div>
    );
};

export default FlashCard;

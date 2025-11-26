import React, { useState, useEffect } from 'react';
import { generateMonologue } from '../services/generatorService';
import { speakText, stopSpeaking } from '../services/ttsService';

const Podcast = ({ words, targetLang, nativeLang }) => {
    const [script, setScript] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isPlayingTarget, setIsPlayingTarget] = useState(false);
    const [isPlayingNative, setIsPlayingNative] = useState(false);

    // New State for Customization
    const [topic, setTopic] = useState('');
    const [useMyWords, setUseMyWords] = useState(true);

    // Map targetLang name to code (simple mapping for demo)
    const getLangCode = (langName) => {
        const map = {
            'English': 'en-US',
            'Spanish': 'es-ES',
            'French': 'fr-FR',
            'German': 'de-DE',
            'Italian': 'it-IT',
            'Ukrainian': 'uk-UA',
        };
        return map[langName] || 'en-US';
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        try {
            const result = await generateMonologue(words, targetLang, nativeLang, {
                topic,
                useMyWords
            });
            setScript(result);
        } catch (error) {
            console.error("Generation failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handlePlayTarget = () => {
        if (!script) return;
        stopSpeaking();
        setIsPlayingNative(false);
        setIsPlayingTarget(true);
        speakText(script.text, getLangCode(targetLang))
            .then(() => setIsPlayingTarget(false))
            .catch(() => setIsPlayingTarget(false));
    };

    const handlePlayNative = () => {
        if (!script) return;
        stopSpeaking();
        setIsPlayingTarget(false);
        setIsPlayingNative(true);
        speakText(script.nativeText, getLangCode(nativeLang))
            .then(() => setIsPlayingNative(false))
            .catch(() => setIsPlayingNative(false));
    };

    const handleStop = () => {
        stopSpeaking();
        setIsPlayingTarget(false);
        setIsPlayingNative(false);
    };

    useEffect(() => {
        return () => stopSpeaking(); // Cleanup on unmount
    }, []);

    return (
        <div className="fade-in" style={{ padding: 'var(--spacing-md)' }}>
            {!script ? (
                <div style={{ textAlign: 'center', marginTop: 'var(--spacing-xl)' }}>
                    <div style={{ fontSize: '64px', marginBottom: 'var(--spacing-md)' }}>🎧</div>
                    <h2 style={{ color: 'white', marginBottom: 'var(--spacing-md)' }}>Ready to Listen?</h2>

                    {/* Customization Controls */}
                    <div style={{
                        maxWidth: '400px',
                        margin: '0 auto var(--spacing-xl)',
                        textAlign: 'left',
                        backgroundColor: 'var(--surface-light)',
                        padding: 'var(--spacing-md)',
                        borderRadius: 'var(--radius-lg)'
                    }}>
                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                            <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '14px' }}>
                                Topic (Optional)
                            </label>
                            <input
                                type="text"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="e.g. Travel, Food, Business..."
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    borderRadius: 'var(--radius-md)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    backgroundColor: 'rgba(0,0,0,0.2)',
                                    color: 'white'
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '14px' }}>
                                Vocabulary Source
                            </label>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button
                                    onClick={() => setUseMyWords(true)}
                                    style={{
                                        flex: 1,
                                        padding: '10px',
                                        borderRadius: 'var(--radius-md)',
                                        border: useMyWords ? '1px solid var(--primary-color)' : '1px solid transparent',
                                        backgroundColor: useMyWords ? 'rgba(var(--primary-rgb), 0.2)' : 'rgba(255,255,255,0.05)',
                                        color: useMyWords ? 'var(--primary-light)' : 'var(--text-secondary)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    🔒 My Words
                                </button>
                                <button
                                    onClick={() => setUseMyWords(false)}
                                    style={{
                                        flex: 1,
                                        padding: '10px',
                                        borderRadius: 'var(--radius-md)',
                                        border: !useMyWords ? '1px solid var(--primary-color)' : '1px solid transparent',
                                        backgroundColor: !useMyWords ? 'rgba(var(--primary-rgb), 0.2)' : 'rgba(255,255,255,0.05)',
                                        color: !useMyWords ? 'var(--primary-light)' : 'var(--text-secondary)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    🎲 Free Talk
                                </button>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={isLoading}
                        style={{
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            padding: '16px 32px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '18px',
                            fontWeight: 600,
                            boxShadow: 'var(--shadow-glow)',
                            opacity: isLoading ? 0.7 : 1
                        }}
                    >
                        {isLoading ? 'Generating...' : 'Generate Episode'}
                    </button>
                </div>
            ) : (
                <div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 'var(--spacing-lg)'
                    }}>
                        <h2 style={{ color: 'white' }}>{script.title}</h2>
                        <button
                            onClick={() => setScript(null)}
                            style={{ color: 'var(--text-secondary)', fontSize: '14px' }}
                        >
                            Close
                        </button>
                    </div>

                    <div style={{
                        backgroundColor: 'var(--surface-light)',
                        padding: 'var(--spacing-lg)',
                        borderRadius: 'var(--radius-lg)',
                        marginBottom: 'var(--spacing-lg)',
                        position: 'relative'
                    }}>
                        <div style={{ marginBottom: 'var(--spacing-md)' }}>
                            <h3 style={{ color: 'var(--primary-light)', fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>Target Language</h3>
                            <p style={{ color: 'white', lineHeight: '1.6', fontSize: '18px' }}>{script.text}</p>
                        </div>

                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 'var(--spacing-md)' }}>
                            <h3 style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', marginBottom: '8px' }}>Native Translation</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{script.nativeText}</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                        {/* Target Language Play */}
                        <button
                            onClick={isPlayingTarget ? handleStop : handlePlayTarget}
                            style={{
                                backgroundColor: isPlayingTarget ? 'var(--danger-color)' : 'var(--success-color)',
                                color: 'var(--background-dark)',
                                padding: '12px 24px',
                                borderRadius: 'var(--radius-full)',
                                fontSize: '16px',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                            }}
                        >
                            <span>{isPlayingTarget ? '⏹ Stop' : '▶ Listen (Target)'}</span>
                        </button>

                        {/* Native Language Play */}
                        <button
                            onClick={isPlayingNative ? handleStop : handlePlayNative}
                            style={{
                                backgroundColor: isPlayingNative ? 'var(--danger-color)' : 'var(--surface-light)',
                                color: 'white',
                                padding: '12px 24px',
                                borderRadius: 'var(--radius-full)',
                                fontSize: '16px',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                            }}
                        >
                            <span>{isPlayingNative ? '⏹ Stop' : '▶ Listen (Native)'}</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Podcast;

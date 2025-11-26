import React, { useState } from 'react';

const LanguageSelection = ({ onComplete }) => {
    const [nativeLang, setNativeLang] = useState('');
    const [targetLang, setTargetLang] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (nativeLang && targetLang) {
            onComplete({ nativeLang, targetLang });
        }
    };

    const inputStyle = {
        width: '100%',
        padding: 'var(--spacing-md)',
        backgroundColor: 'var(--surface-light)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 'var(--radius-md)',
        color: 'var(--text-primary)',
        marginBottom: 'var(--spacing-lg)',
        fontSize: 'var(--font-size-md)',
        outline: 'none'
    };

    return (
        <div style={{
            padding: 'var(--spacing-xl)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            height: '100vh',
            background: 'linear-gradient(135deg, var(--background-dark) 0%, #1a1a2e 100%)'
        }}>
            <h1 style={{
                fontSize: '32px',
                marginBottom: 'var(--spacing-sm)',
                background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Welcome to LinguaPod
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xl)' }}>
                Start your language learning journey.
            </p>

            <form onSubmit={handleSubmit}>
                <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', color: 'var(--text-secondary)' }}>
                    I speak...
                </label>
                <input
                    type="text"
                    placeholder="e.g. Ukrainian"
                    value={nativeLang}
                    onChange={(e) => setNativeLang(e.target.value)}
                    style={inputStyle}
                    required
                />

                <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', color: 'var(--text-secondary)' }}>
                    I want to learn...
                </label>
                <input
                    type="text"
                    placeholder="e.g. English"
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    style={inputStyle}
                    required
                />

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: 'var(--spacing-md)',
                        backgroundColor: 'var(--primary-color)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        fontSize: 'var(--font-size-md)',
                        fontWeight: '600',
                        boxShadow: 'var(--shadow-glow)',
                        marginTop: 'var(--spacing-md)'
                    }}
                >
                    Get Started
                </button>
            </form>
        </div>
    );
};

export default LanguageSelection;

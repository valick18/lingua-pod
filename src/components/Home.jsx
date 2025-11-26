import React from 'react';
import WordInput from './WordInput';
import FlashCard from './FlashCard';

const Home = ({ addWord, nativeLang, targetLang, recentWords, onDeleteWord }) => {
    return (
        <div className="fade-in" style={{ padding: 'var(--spacing-md)' }}>
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                <h2 style={{
                    fontSize: '24px',
                    marginBottom: 'var(--spacing-xs)',
                    color: 'white'
                }}>
                    Add New Words
                </h2>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Build your vocabulary list.
                </p>
                <WordInput
                    onAddWord={addWord}
                    nativeLang={nativeLang}
                    targetLang={targetLang}
                />
            </div>

            {recentWords.length > 0 && (
                <div>
                    <h3 style={{
                        fontSize: '18px',
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--text-secondary)',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                    }}>
                        Recently Added
                    </h3>
                    {recentWords.map(word => (
                        <FlashCard
                            key={word.id}
                            word={word}
                            onDelete={onDeleteWord}
                            targetLang={targetLang}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;

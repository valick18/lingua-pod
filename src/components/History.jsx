import React from 'react';
import FlashCard from './FlashCard';

const History = ({ words, onDeleteWord, targetLang }) => {
    if (!words || words.length === 0) {
        return (
            <div className="fade-in" style={{
                padding: 'var(--spacing-xl)',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                marginTop: 'var(--spacing-xl)'
            }}>
                <div style={{ fontSize: '48px', marginBottom: 'var(--spacing-md)' }}>📭</div>
                <p>No words added yet.</p>
                <p style={{ fontSize: '14px' }}>Go to the Learn tab to add some!</p>
            </div>
        );
    }

    return (
        <div className="fade-in" style={{ padding: 'var(--spacing-md)' }}>
            <h2 style={{
                fontSize: '24px',
                marginBottom: 'var(--spacing-lg)',
                color: 'white'
            }}>
                Your Collection ({words.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {words.map(word => (
                    <FlashCard
                        key={word.id}
                        word={word}
                        onDelete={onDeleteWord}
                        targetLang={targetLang}
                    />
                ))}
            </div>
        </div>
    );
};

export default History;

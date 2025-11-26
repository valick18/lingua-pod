import React from 'react';

const Navigation = ({ currentView, setView }) => {
    const navItems = [
        { id: 'home', icon: '📝', label: 'Learn' },
        { id: 'history', icon: '📚', label: 'History' },
        { id: 'podcast', icon: '🎧', label: 'Podcast' },
    ];

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: '480px',
            backgroundColor: 'rgba(30, 30, 36, 0.9)',
            backdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            padding: 'var(--spacing-sm) var(--spacing-md)',
            display: 'flex',
            justifyContent: 'space-around',
            zIndex: 100
        }}>
            {navItems.map(item => (
                <button
                    key={item.id}
                    onClick={() => setView(item.id)}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        color: currentView === item.id ? 'var(--primary-color)' : 'var(--text-secondary)',
                        transition: 'color 0.3s ease'
                    }}
                >
                    <span style={{ fontSize: '24px' }}>{item.icon}</span>
                    <span style={{ fontSize: '10px', fontWeight: 500 }}>{item.label}</span>
                </button>
            ))}
        </nav>
    );
};

export default Navigation;

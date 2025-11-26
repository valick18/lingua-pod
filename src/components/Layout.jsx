import React from 'react';

const Layout = ({ children }) => {
    return (
        <div style={{
            maxWidth: '480px',
            margin: '0 auto',
            minHeight: '100vh',
            backgroundColor: 'var(--background-dark)',
            position: 'relative',
            boxShadow: '0 0 50px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {children}
        </div>
    );
};

export default Layout;

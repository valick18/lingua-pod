import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Navigation from './components/Navigation';
import LanguageSelection from './components/LanguageSelection';
import Home from './components/Home';
import History from './components/History';
import Podcast from './components/Podcast';

function App() {
  const [userSettings, setUserSettings] = useState(null);
  const [currentView, setCurrentView] = useState('home');

  const [words, setWords] = useState([]);

  useEffect(() => {
    const savedSettings = localStorage.getItem('linguaPodSettings');
    if (savedSettings) {
      setUserSettings(JSON.parse(savedSettings));
    }
    const savedWords = localStorage.getItem('linguaPodWords');
    if (savedWords) {
      setWords(JSON.parse(savedWords));
    }
  }, []);

  const handleOnboardingComplete = (settings) => {
    localStorage.setItem('linguaPodSettings', JSON.stringify(settings));
    setUserSettings(settings);
  };

  const addWord = (newWord) => {
    // Ensure word has targetLang
    const wordWithLang = { ...newWord, targetLang: userSettings.targetLang };
    const updatedWords = [wordWithLang, ...words];
    setWords(updatedWords);
    localStorage.setItem('linguaPodWords', JSON.stringify(updatedWords));
  };

  const deleteWord = (id) => {
    const updatedWords = words.filter(w => w.id !== id);
    setWords(updatedWords);
    localStorage.setItem('linguaPodWords', JSON.stringify(updatedWords));
  };

  const changeLanguage = () => {
    // Reset settings to trigger onboarding again, but keep words
    // Or just clear settings to allow re-selection
    setUserSettings(null);
    localStorage.removeItem('linguaPodSettings');
  };

  if (!userSettings) {
    return <LanguageSelection onComplete={handleOnboardingComplete} />;
  }

  // Filter words by current target language
  // Handle legacy words without targetLang (assume they match current if only one lang used before)
  const filteredWords = words.filter(w =>
    !w.targetLang || w.targetLang.toLowerCase() === userSettings.targetLang.toLowerCase()
  );

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home
          addWord={addWord}
          nativeLang={userSettings.nativeLang}
          targetLang={userSettings.targetLang}
          recentWords={filteredWords.slice(0, 3)}
          onDeleteWord={deleteWord}
        />;
      case 'history':
        return <History
          words={filteredWords}
          onDeleteWord={deleteWord}
          targetLang={userSettings.targetLang}
        />;
      case 'podcast':
        return <Podcast
          words={filteredWords}
          targetLang={userSettings.targetLang}
          nativeLang={userSettings.nativeLang}
        />;
      default:
        return <Home />;
    }
  };

  return (
    <Layout>
      <div style={{ flex: 1, paddingBottom: '80px' }}>
        <header style={{
          padding: 'var(--spacing-md)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--primary-light)' }}>LinguaPod</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)', background: 'var(--surface-light)', padding: '4px 8px', borderRadius: '12px' }}>
              {userSettings.nativeLang} → {userSettings.targetLang}
            </div>
            <button
              onClick={changeLanguage}
              style={{ fontSize: '12px', color: 'var(--primary-color)', textDecoration: 'underline' }}
            >
              Change
            </button>
          </div>
        </header>
        {renderView()}
      </div>
      <Navigation currentView={currentView} setView={setCurrentView} />
    </Layout>
  );
}

export default App;

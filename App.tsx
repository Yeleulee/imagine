import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import MainApp from './components/MainApp';

type ViewState = 'landing' | 'auth' | 'app';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  
  // In a real app, you would check for a session token here
  // For now, we simulate "auth" simply by state
  
  const handleLogin = () => {
    setView('app');
  };

  const handleLogout = () => {
    setView('landing');
  };

  const navigateToAuth = () => {
    setView('auth');
  };

  const navigateToLanding = () => {
    setView('landing');
  };

  return (
    <>
      {view === 'landing' && (
        <LandingPage onGetStarted={navigateToAuth} />
      )}
      
      {view === 'auth' && (
        <AuthScreen onLogin={handleLogin} onBack={navigateToLanding} />
      )}
      
      {view === 'app' && (
        <MainApp onLogout={handleLogout} />
      )}
    </>
  );
};

export default App;
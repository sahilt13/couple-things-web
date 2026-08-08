import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TheProblem from './components/TheProblem';
import TheSolution from './components/TheSolution';
import AppScreenshots from './components/ScreenshotsPlaceholder';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import WaveDivider from './components/WaveDivider';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';

function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPath === '/privacy') {
    return (
      <div className="app-container" style={{ position: 'relative' }}>
        <Header />
        <PrivacyPolicy onNavigateHome={() => navigateTo('/')} />
        <Footer 
          onNavigatePrivacy={() => navigateTo('/privacy')} 
          onNavigateTerms={() => navigateTo('/terms')} 
        />
      </div>
    );
  }

  if (currentPath === '/terms') {
    return (
      <div className="app-container" style={{ position: 'relative' }}>
        <Header />
        <TermsOfService onNavigateHome={() => navigateTo('/')} />
        <Footer 
          onNavigatePrivacy={() => navigateTo('/privacy')} 
          onNavigateTerms={() => navigateTo('/terms')} 
        />
      </div>
    );
  }

  return (
    <div className="app-container" style={{ position: 'relative' }}>
      <Header />
      <HeroSection />
      
      <WaveDivider topColor="var(--bg-primary)" bottomColor="var(--bg-secondary)" />
      
      <div style={{ backgroundColor: 'var(--bg-secondary)', paddingBottom: '40px' }}>
        <TheProblem />
      </div>

      <WaveDivider topColor="var(--bg-secondary)" bottomColor="var(--bg-primary)" />
      
      <TheSolution />
      
      <WaveDivider topColor="var(--bg-primary)" bottomColor="var(--bg-secondary)" />
      
      <div style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <AppScreenshots />
      </div>

      <WaveDivider topColor="var(--bg-secondary)" bottomColor="var(--bg-primary)" />
      
      <CallToAction />
      <Footer 
        onNavigatePrivacy={() => navigateTo('/privacy')} 
        onNavigateTerms={() => navigateTo('/terms')} 
      />
    </div>
  );
}

export default App;

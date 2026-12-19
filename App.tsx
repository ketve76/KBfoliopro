import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Capabilities from './components/Capabilities';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import ResumeModal from './components/ResumeModal';
import PrivacyPolicy from './components/PrivacyPolicy';
import LegalNotice from './components/LegalNotice';
import AmbientEffects from './components/AmbientEffects';
import { useLanguage } from './i18n/LanguageContext';

function App() {
  const { lang } = useLanguage();
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showLegal, setShowLegal] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [demoRequestProject, setDemoRequestProject] = useState<string | null>(null);

  const openPrivacy = useCallback(() => setShowPrivacy(true), []);
  const openLegal = useCallback(() => setShowLegal(true), []);
  const openResume = useCallback(() => setShowResume(true), []);
  const openAI = useCallback(() => setChatOpen(true), []);

  const handleRequestDemo = useCallback((projectTitle: string) => {
    setDemoRequestProject(projectTitle);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const clearDemoRequest = useCallback(() => setDemoRequestProject(null), []);

  return (
    <div className="bg-[#05070D] min-h-screen text-slate-100 antialiased relative">
      <AmbientEffects />
      {/* Skip to main content link for keyboard accessibility */}
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-zinc-100 focus:text-zinc-950 focus:font-semibold focus:text-sm"
      >
        {lang === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}
      </a>

      <Navbar onOpenResume={openResume} />

      <main id="main-content" className="no-print">
        <Hero onOpenResume={openResume} onOpenAI={openAI} />
        <Capabilities />
        <Projects onRequestDemo={handleRequestDemo} />
        <Journey />
        <Contact
          onShowPrivacy={openPrivacy}
          demoRequestProject={demoRequestProject}
          onClearDemoRequest={clearDemoRequest}
        />
      </main>

      <Footer onShowPrivacy={openPrivacy} onShowLegal={openLegal} />

      <AIChat isOpen={chatOpen} onOpenChange={setChatOpen} />
      <ResumeModal open={showResume} onClose={() => setShowResume(false)} />
      <PrivacyPolicy open={showPrivacy} onClose={() => setShowPrivacy(false)} />
      <LegalNotice open={showLegal} onClose={() => setShowLegal(false)} />
    </div>
  );
}

export default App;

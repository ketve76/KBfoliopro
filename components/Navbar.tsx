import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolio';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'expertise', label: { fr: 'Expertise', en: 'Expertise' } },
  { id: 'architecture', label: { fr: 'Architecture IA', en: 'AI Systems' } },
  { id: 'projects', label: { fr: 'Projets', en: 'Case Studies' } },
  { id: 'journey', label: { fr: 'Parcours', en: 'Experience' } },
  { id: 'contact', label: { fr: 'Contact', en: 'Contact' } },
];

const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { lang, setLang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('overview');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['overview', ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="no-print fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl transition-all duration-300 relative overflow-hidden ${
          scrolled || isOpen
            ? 'bg-[#090D16]/85 backdrop-blur-2xl border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_42px_-16px_rgba(0,0,0,0.85)]'
            : 'bg-[#090D16]/55 backdrop-blur-xl border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
        }`}
      >
        {/* Top specular hairline sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent"
        />

        <nav
          aria-label={lang === 'fr' ? 'Navigation principale' : 'Primary navigation'}
          className="px-4 sm:px-5 h-14 flex items-center justify-between gap-4"
        >
          {/* Brand */}
          <a
            href="#overview"
            onClick={(e) => scrollTo(e, 'overview')}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#162036] to-[#090D16] border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] flex items-center justify-center font-mono text-xs font-semibold tracking-tight text-white group-hover:border-sky-400/60 transition-colors">
              K<span className="text-sky-400">B</span>
            </span>
            <span className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-slate-100">
              {PERSONAL_INFO.name}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id)}
                  className={`px-3 py-1.5 rounded-lg text-[13px] transition-all ${
                    isActive
                      ? 'text-white bg-white/[0.09] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {t(item.label)}
                </a>
              );
            })}
          </div>

          {/* Right utility controls */}
          <div className="hidden md:flex items-center gap-2">
            <div
              role="group"
              aria-label={lang === 'fr' ? 'Sélection de la langue' : 'Language selector'}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#05070D]/80 border border-white/[0.09]"
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded-md transition-all cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-gradient-to-b from-white to-slate-200 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded-md transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-gradient-to-b from-white to-slate-200 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-100 bg-white/[0.06] border border-white/[0.12] hover:border-sky-400/50 hover:bg-sky-400/10 transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
            >
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>{lang === 'fr' ? 'CV' : 'Resume'}</span>
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <div
              role="group"
              aria-label={lang === 'fr' ? 'Sélection de la langue' : 'Language selector'}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#05070D]/80 border border-white/[0.09]"
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2 py-1 text-[11px] font-mono font-medium rounded-md ${
                  lang === 'fr' ? 'bg-white text-slate-950' : 'text-slate-400'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1 text-[11px] font-mono font-medium rounded-md ${
                  lang === 'en' ? 'bg-white text-slate-950' : 'text-slate-400'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                isOpen
                  ? lang === 'fr'
                    ? 'Fermer le menu'
                    : 'Close menu'
                  : lang === 'fr'
                    ? 'Ouvrir le menu'
                    : 'Open menu'
              }
              className="p-2 rounded-lg text-slate-200 hover:text-white bg-white/[0.05] border border-white/[0.1]"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu drawer */}
        {isOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden border-t border-white/[0.08] px-3 pt-2 pb-4 bg-[#070B13]/95"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? 'text-white bg-white/[0.09]'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {t(item.label)}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-white bg-sky-400/12 border border-sky-400/30"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>{lang === 'fr' ? 'Consulter / Imprimer le CV' : 'View / Print Resume'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolio';

interface FooterProps {
  onShowPrivacy: () => void;
  onShowLegal: () => void;
}

const Footer: React.FC<FooterProps> = ({ onShowPrivacy, onShowLegal }) => {
  const { lang } = useLanguage();

  return (
    <footer className="no-print border-t border-white/[0.07] bg-[#09090B] pt-10 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-xs text-zinc-400">
          <span className="font-mono font-semibold text-zinc-200">
            K<span className="text-sky-400">B</span>
          </span>
          <span className="text-zinc-700" aria-hidden="true">·</span>
          <span>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}.{' '}
            {lang === 'fr' ? 'Montréal, Québec.' : 'Montréal, Québec.'}
          </span>
        </div>

        <nav
          aria-label={lang === 'fr' ? 'Liens légaux' : 'Legal links'}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400"
        >
          <button
            type="button"
            onClick={onShowLegal}
            className="hover:text-zinc-100 transition-colors cursor-pointer"
          >
            {lang === 'fr' ? 'Mentions légales' : 'Legal Notice'}
          </button>
          <button
            type="button"
            onClick={onShowPrivacy}
            className="hover:text-zinc-100 transition-colors cursor-pointer"
          >
            {lang === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy'}
          </button>
          <a
            href={PERSONAL_INFO.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-zinc-100 transition-colors"
          >
            {lang === 'fr' ? 'Code source' : 'Source Code'}
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;

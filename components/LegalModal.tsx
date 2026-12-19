import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const LegalModal: React.FC<Props> = ({ open, onClose, title, children }) => {
  const { lang } = useLanguage();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[100] bg-[#03050A]/88 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="bg-[#0D121F] border border-white/[0.13] rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-[#0D121F]/95 backdrop-blur border-b border-white/[0.08] px-6 py-4 flex justify-between items-center z-10">
          <h2 id="legal-modal-title" className="text-xl font-semibold text-white">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'fr' ? 'Fermer' : 'Close'}
            className="text-slate-400 hover:text-white p-2 rounded-lg border border-white/[0.1] hover:border-white/[0.25] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6 text-slate-300 text-sm leading-relaxed space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default LegalModal;

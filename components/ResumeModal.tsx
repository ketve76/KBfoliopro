import React, { useEffect } from 'react';
import { Printer, X, Mail, MapPin, Linkedin, Github } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, PERSONAL_INFO, PROJECTS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm print-only-container"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111114] border border-white/[0.12] shadow-2xl animate-modal-in print-only-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden on print) */}
        <div className="no-print sticky top-0 z-10 bg-[#111114]/95 backdrop-blur border-b border-white/[0.08] px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 id="resume-modal-title" className="text-base font-semibold text-zinc-50">
              {lang === 'fr' ? 'Curriculum Vitae — Synthèse Exécutive' : 'Executive Resume'}
            </h2>
            <p className="text-xs text-zinc-400">
              {lang === 'fr'
                ? 'Format optimisé pour lecture rapide et impression PDF'
                : 'Formatted for clean reading and ATS-friendly PDF print'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-50 text-zinc-950 text-xs font-semibold hover:bg-white transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'fr' ? 'Imprimer / PDF' : 'Print / Save PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'fr' ? 'Fermer le CV' : 'Close resume'}
              className="p-2 rounded-lg text-zinc-400 hover:text-white border border-white/[0.1] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 sm:p-8 space-y-6 text-zinc-200 print:text-zinc-900">
          {/* Header */}
          <div className="pb-5 border-b border-white/[0.1] print:border-zinc-300 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-50 print:text-black">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm sm:text-base font-medium text-sky-400 print:text-sky-700 mt-1">
                {t(PERSONAL_INFO.roleTitle)} · {lang === 'fr' ? 'Architecture IA' : 'AI Systems Architecture'}
              </p>
            </div>
            <div className="text-xs text-zinc-400 print:text-zinc-700 space-y-1.5 font-mono">
              <p className="flex items-center gap-1.5 sm:justify-end">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{t(PERSONAL_INFO.location)}</span>
              </p>
              <p className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{PERSONAL_INFO.email}</span>
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:justify-end">
                <span className="inline-flex items-center gap-1">
                  <Linkedin className="w-3.5 h-3.5 shrink-0" /> linkedin.com/in/kevin-brunez-434121263
                </span>
                <span className="inline-flex items-center gap-1">
                  <Github className="w-3.5 h-3.5 shrink-0" /> github.com/ketve76
                </span>
              </p>
            </div>
          </div>

          {/* Core Summary */}
          <p className="text-sm leading-relaxed text-zinc-300 print:text-zinc-800">
            {lang === 'fr'
              ? "Profil hybride Stratégie RH → Data & BI → Orchestration IA. Analyste gouvernance de données et intelligence d'affaires au Bureau de l'efficience organisationnelle (rattaché à la Direction générale de l'OIQ), je pilote la gouvernance des données et la culture BI tout en concevant des systèmes multi-LLM (Claude, Gemini, modèles locaux) et des produits SaaS de bout en bout. Bilingue français / anglais."
              : 'Hybrid Strategic HR → Data & BI → AI Orchestration specialist. Data Governance & Business Intelligence Analyst in the Office of Organizational Efficiency (reporting to Executive Management at OIQ), I drive data governance and BI adoption while architecting multi-LLM systems (Claude, Gemini, local open-weights models) and full-stack SaaS applications. Bilingual French / English.'}
          </p>

          {/* Experience */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-sky-700 mb-3">
              {lang === 'fr' ? 'Expérience Professionnelle' : 'Professional Experience'}
            </h3>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                    <p className="text-sm font-semibold text-zinc-100 print:text-black">
                      {t(exp.role)}{' '}
                      <span className="font-normal text-zinc-400 print:text-zinc-600">
                        — {t(exp.company)}
                      </span>
                    </p>
                    <span className="font-mono text-xs text-zinc-400 print:text-zinc-600 whitespace-nowrap shrink-0">
                      {t(exp.period)}
                    </span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-zinc-300 print:text-zinc-800">
                    {t(exp.highlights).slice(0, 3).map((hl, i) => (
                      <li key={i}>{hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-sky-700 mb-3">
              {lang === 'fr' ? 'Produits & Réalisations' : 'Selected Products'}
            </h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="p-3 rounded-lg bg-[#09090B] print:bg-zinc-50 border border-white/[0.08] print:border-zinc-200"
                >
                  <p className="text-xs font-semibold text-zinc-100 print:text-black">
                    {project.title}
                  </p>
                  <p className="text-[11px] text-zinc-400 print:text-zinc-700 mt-1 leading-snug">
                    {t(project.tagline)}
                  </p>
                  <p className="font-mono text-[10px] text-sky-400 print:text-sky-700 mt-2">
                    {project.tech.slice(0, 4).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-sky-700 mb-2.5">
                {lang === 'fr' ? 'Formation' : 'Education'}
              </h3>
              <ul className="space-y-2 text-xs">
                {EDUCATION.map((edu) => (
                  <li key={edu.school}>
                    <p className="font-semibold text-zinc-100 print:text-black">{t(edu.degree)}</p>
                    <p className="text-zinc-400 print:text-zinc-700">
                      {edu.school} · {edu.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-sky-400 print:text-sky-700 mb-2.5">
                {lang === 'fr' ? 'Certifications' : 'Certifications'}
              </h3>
              <ul className="space-y-1.5 text-xs">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title} className="flex justify-between gap-2">
                    <span className="text-zinc-200 print:text-black font-medium">{cert.title}</span>
                    <span className="font-mono text-zinc-400 print:text-zinc-600 shrink-0">
                      {t(cert.date)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;

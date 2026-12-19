import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Lock,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PROJECTS } from '../data/portfolio';
import { Project, ProjectStatus } from '../types';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';

interface ProjectsProps {
  onRequestDemo: (projectTitle: string) => void;
}

const PROJECT_ACCENTS: Record<
  string,
  { halo: string; spotlight: string; chromeLabel: string }
> = {
  worthpilot: {
    halo: 'from-emerald-400/20 via-sky-400/15 to-transparent',
    spotlight: 'rgba(52, 211, 153, 0.14)',
    chromeLabel: 'worthpilot.app · private-beta',
  },
  'crypto-signal': {
    halo: 'from-indigo-500/25 via-sky-500/15 to-transparent',
    spotlight: 'rgba(129, 140, 248, 0.16)',
    chromeLabel: 'war-room.local · quant-terminal',
  },
  canadeals: {
    halo: 'from-rose-500/20 via-amber-400/12 to-transparent',
    spotlight: 'rgba(56, 189, 248, 0.14)',
    chromeLabel: 'canadeals.netlify.app',
  },
};

const Projects: React.FC<ProjectsProps> = ({ onRequestDemo }) => {
  const { lang, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setActiveSlide(0);
  };

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    setActiveSlide(0);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProject();
      } else if (e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % selectedProject.screenshots.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveSlide((prev) =>
          prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, closeProject]);

  const renderStatusBadge = (status: ProjectStatus) => {
    if (status === 'live') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#05070D]/90 backdrop-blur-md text-emerald-300 border border-emerald-400/40 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          {lang === 'fr' ? 'En production' : 'Live'}
        </span>
      );
    }
    if (status === 'private-beta') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#05070D]/90 backdrop-blur-md text-amber-300 border border-amber-400/40 shadow-sm">
          <Lock className="w-3 h-3" />
          {lang === 'fr' ? 'Bêta privée' : 'Private Beta'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#05070D]/90 backdrop-blur-md text-slate-100 border border-white/25 shadow-sm">
        <Shield className="w-3 h-3" />
        {lang === 'fr' ? 'Propriétaire' : 'Proprietary'}
      </span>
    );
  };

  const featuredProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);
  const featuredAccent = PROJECT_ACCENTS[featuredProject.id] ?? PROJECT_ACCENTS.worthpilot;

  return (
    <section id="projects" className="py-20 lg:py-28 border-b border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
              <span className="w-5 h-px bg-sky-400/70" aria-hidden="true" />
              {lang === 'fr' ? 'Études de cas' : 'Selected Case Studies'}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.1] text-white mb-4">
              {lang === 'fr' ? (
                <>
                  Produits conçus et livrés{' '}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                    de bout en bout.
                  </span>
                </>
              ) : (
                <>
                  Products architected &amp; shipped{' '}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                    end to end.
                  </span>
                </>
              )}
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              {lang === 'fr'
                ? 'Trois systèmes concrets — SaaS finance personnelle IA, terminal quantitatif macro/crypto et plateforme communautaire — présentés avec leur architecture et leur statut réel.'
                : 'Three real systems — an AI personal finance SaaS, a macro/crypto quant terminal, and a community platform — documented with their architecture and real-world status.'}
            </p>
          </div>
        </Reveal>

        {/* FEATURED BENTO HERO CARD (12 cols split) with orbiting liquid border */}
        <Reveal delayMs={60}>
          <div className="mb-6 liquid-border-emerald rounded-3xl shadow-[0_30px_80px_-28px_rgba(2,6,23,0.95)]">
            <SpotlightCard
              as="article"
              spotlightColor={featuredAccent.spotlight}
              className="rounded-[23px] !border-0 overflow-hidden"
            >
              <div className="grid lg:grid-cols-12 items-stretch">
                {/* Product Window Stage */}
                <div className="lg:col-span-7 relative p-5 sm:p-7 flex flex-col justify-center bg-[#070B14] border-b lg:border-b-0 lg:border-r border-white/[0.08] overflow-hidden">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-20 -left-16 w-80 h-80 rounded-full bg-gradient-to-br ${featuredAccent.halo} blur-[70px]`}
                  />

                  <button
                    type="button"
                    onClick={() => openProject(featuredProject)}
                    aria-label={`${lang === 'fr' ? 'Ouvrir l’étude de cas' : 'Open case study'}: ${featuredProject.title}`}
                    className="group relative z-10 rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0B101D] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.85)] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {/* Minimalist Window Chrome */}
                    <div className="h-8 px-3.5 bg-[#0D1322] border-b border-white/[0.08] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      </div>
                      <span className="font-mono text-[10px] text-slate-400 truncate">
                        {featuredAccent.chromeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-sky-300 shrink-0">
                        <Images className="w-3 h-3" />
                        {featuredProject.screenshots.length}
                      </span>
                    </div>

                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#05070D]">
                      <img
                        src={featuredProject.coverImage}
                        alt={`${featuredProject.title} — ${t(featuredProject.tagline)}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                </div>

                {/* Narrative Column */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-400/12 border border-sky-400/30 font-mono text-[10px] uppercase tracking-wider text-sky-300">
                          <Sparkles className="w-3 h-3" />
                          {lang === 'fr' ? 'Produit phare' : 'Featured Product'}
                        </span>
                        {renderStatusBadge(featuredProject.status)}
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                        {featuredProject.year}
                      </span>
                    </div>

                    <p className="font-mono text-xs text-sky-400 mb-1.5">
                      {t(featuredProject.category)}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-3">
                      {featuredProject.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mb-4">
                      {t(featuredProject.summary)}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {t(featuredProject.impact)}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-1.5">
                      {featuredProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#05070D]/85 border border-white/[0.08] font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openProject(featuredProject)}
                        className="btn-sheen inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-b from-white to-slate-200 text-slate-950 text-xs sm:text-sm font-semibold hover:to-white transition-all cursor-pointer"
                      >
                        <span>{lang === 'fr' ? 'Explorer l’étude de cas' : 'Explore case study'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestDemo(featuredProject.title)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.11] hover:border-sky-400/45 text-xs sm:text-sm font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5 text-amber-300" />
                        <span>{lang === 'fr' ? 'Demander une démo' : 'Request demo'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>

        {/* SECONDARY BENTO PAIR (2 x 6 cols) */}
        <div className="grid md:grid-cols-2 gap-6">
          {secondaryProjects.map((project, idx) => {
            const accent = PROJECT_ACCENTS[project.id] ?? PROJECT_ACCENTS.canadeals;
            return (
              <Reveal key={project.id} delayMs={120 + idx * 90}>
                <SpotlightCard
                  as="article"
                  tilt
                  tiltMaxDeg={2}
                  spotlightColor={accent.spotlight}
                  className="group h-full rounded-2xl overflow-hidden flex flex-col"
                >
                  {/* Framed App Stage */}
                  <div className="relative p-4 sm:p-5 bg-[#070B14] border-b border-white/[0.08] overflow-hidden">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-16 -right-12 w-64 h-64 rounded-full bg-gradient-to-br ${accent.halo} blur-[64px]`}
                    />

                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`${lang === 'fr' ? 'Ouvrir l’étude de cas' : 'Open case study'}: ${project.title}`}
                      className="relative z-10 w-full rounded-xl overflow-hidden border border-white/[0.11] bg-[#0B101D] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.85)] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <div className="h-7 px-3 bg-[#0D1322] border-b border-white/[0.08] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-white/15" />
                          <span className="w-2 h-2 rounded-full bg-white/15" />
                          <span className="w-2 h-2 rounded-full bg-white/15" />
                        </div>
                        <span className="font-mono text-[10px] text-slate-400 truncate">
                          {accent.chromeLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-sky-300 shrink-0">
                          <Images className="w-3 h-3" />
                          {project.screenshots.length}
                        </span>
                      </div>

                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#05070D] relative">
                        <img
                          src={project.coverImage}
                          alt={`${project.title} — ${t(project.tagline)}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="absolute top-2.5 left-2.5 z-10">
                          {renderStatusBadge(project.status)}
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="font-mono text-[11px] text-sky-400 truncate">
                          {t(project.category)}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold text-white tracking-tight mb-2.5">
                        {project.title}
                      </h3>

                      <p className="text-sm text-slate-400 leading-relaxed mb-5">
                        {t(project.summary)}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md bg-[#05070D]/85 border border-white/[0.08] font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-sky-300 transition-colors cursor-pointer"
                        >
                          <span>{lang === 'fr' ? 'Voir l’étude de cas' : 'View case study'}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${lang === 'fr' ? 'Visiter' : 'Visit'} ${project.title}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/12 border border-emerald-400/30 text-xs font-mono text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onRequestDemo(project.title)}
                            className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
                          >
                            <Lock className="w-3 h-3" />
                            <span>{lang === 'fr' ? 'Démo' : 'Demo'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="no-print fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-[#03050A]/88 backdrop-blur-md"
            onClick={closeProject}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-5xl max-h-[92vh] bg-[#0D121F] border border-white/[0.13] rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row animate-modal-in">
            <button
              type="button"
              onClick={closeProject}
              aria-label={lang === 'fr' ? 'Fermer la fenêtre' : 'Close dialog'}
              className="absolute top-3.5 right-3.5 z-30 p-2 rounded-lg bg-[#05070D]/90 text-slate-300 hover:text-white border border-white/[0.14] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Column: Gallery */}
            <div className="w-full lg:w-[56%] bg-[#05070D] flex flex-col border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <div className="relative h-64 sm:h-80 lg:flex-1 flex items-center justify-center p-3 sm:p-5">
                <img
                  src={selectedProject.screenshots[activeSlide]?.src ?? selectedProject.coverImage}
                  alt={t(
                    selectedProject.screenshots[activeSlide]?.caption ?? selectedProject.tagline
                  )}
                  className="max-w-full max-h-full object-contain rounded-lg border border-white/[0.08]"
                />

                {selectedProject.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) =>
                          prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1
                        )
                      }
                      aria-label={lang === 'fr' ? 'Image précédente' : 'Previous screenshot'}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#05070D]/85 border border-white/[0.14] text-slate-200 hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % selectedProject.screenshots.length)
                      }
                      aria-label={lang === 'fr' ? 'Image suivante' : 'Next screenshot'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#05070D]/85 border border-white/[0.14] text-slate-200 hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-4 py-2.5 border-t border-white/[0.08] flex items-center justify-between gap-3 bg-[#090D16]">
                <p className="text-xs text-slate-300 leading-snug">
                  {t(selectedProject.screenshots[activeSlide]?.caption ?? selectedProject.tagline)}
                </p>
                <span className="font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
                  {activeSlide + 1} / {selectedProject.screenshots.length}
                </span>
              </div>

              {selectedProject.screenshots.length > 1 && (
                <div className="px-4 py-3 border-t border-white/[0.08] flex items-center gap-2.5 overflow-x-auto bg-[#05070D]">
                  {selectedProject.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`${lang === 'fr' ? 'Capture' : 'Screenshot'} ${idx + 1}`}
                      className={`relative w-20 h-12 shrink-0 rounded-md overflow-hidden border transition-all cursor-pointer ${
                        activeSlide === idx
                          ? 'border-sky-400 ring-1 ring-sky-400/50 opacity-100'
                          : 'border-white/[0.1] opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img src={shot.src} alt="" className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Structured Case Study */}
            <div className="w-full lg:w-[44%] p-6 sm:p-7 overflow-y-auto space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3 pr-8">
                  {renderStatusBadge(selectedProject.status)}
                  <span className="font-mono text-[11px] text-slate-400">
                    {selectedProject.year}
                  </span>
                </div>

                <h3
                  id="case-study-modal-title"
                  className="text-2xl font-semibold tracking-tight text-white mb-1.5"
                >
                  {selectedProject.title}
                </h3>
                <p className="font-mono text-xs text-sky-400">{t(selectedProject.category)}</p>
              </div>

              {selectedProject.status === 'private-beta' && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 leading-relaxed">
                  {lang === 'fr'
                    ? 'Application actuellement en bêta privée sur un cercle restreint. Une démonstration complète est disponible sur demande.'
                    : 'Currently in private beta with a closed pilot group. A live walkthrough is available upon request.'}
                </div>
              )}

              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                    {lang === 'fr' ? 'Problème adressé' : 'Problem Statement'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{t(selectedProject.problem)}</p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                    {lang === 'fr' ? 'Architecture & Solution' : 'Architecture & Solution'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    {t(selectedProject.architecture)}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                    {lang === 'fr' ? 'Statut & Résultat' : 'Status & Outcome'}
                  </h4>
                  <p className="text-slate-300 leading-relaxed">{t(selectedProject.impact)}</p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                  {lang === 'fr' ? 'Fonctionnalités clés' : 'Key Capabilities'}
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features[lang].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                  {lang === 'fr' ? 'Stack technique' : 'Technology Stack'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#05070D] border border-white/[0.09] font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row gap-2.5">
                {selectedProject.liveUrl ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-b from-white to-slate-200 text-slate-950 text-sm font-semibold hover:to-white transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{lang === 'fr' ? 'Ouvrir l’application' : 'Open live app'}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      closeProject();
                      onRequestDemo(title);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-b from-white to-slate-200 text-slate-950 text-sm font-semibold hover:to-white transition-all cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{lang === 'fr' ? 'Demander une démo' : 'Request a demo'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;

import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Lock,
  Shield,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PROJECTS } from '../data/portfolio';
import { Project, ProjectStatus } from '../types';

interface ProjectsProps {
  onRequestDemo: (projectTitle: string) => void;
}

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

  // Keyboard navigation (Escape, ArrowLeft, ArrowRight) + scroll lock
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
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#09090B]/90 backdrop-blur-sm text-emerald-300 border border-emerald-400/40 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          {lang === 'fr' ? 'En production' : 'Live'}
        </span>
      );
    }
    if (status === 'private-beta') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#09090B]/90 backdrop-blur-sm text-amber-300 border border-amber-400/40 shadow-sm">
          <Lock className="w-3 h-3" />
          {lang === 'fr' ? 'Bêta privée' : 'Private Beta'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-[#09090B]/90 backdrop-blur-sm text-zinc-100 border border-white/25 shadow-sm">
        <Shield className="w-3 h-3" />
        {lang === 'fr' ? 'Propriétaire' : 'Proprietary'}
      </span>
    );
  };

  return (
    <section id="projects" className="py-20 lg:py-24 border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
            {lang === 'fr' ? 'Études de cas' : 'Selected Case Studies'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-50 mb-4">
            {lang === 'fr'
              ? 'Produits conçus et livrés de bout en bout.'
              : 'Products architected and shipped end to end.'}
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            {lang === 'fr'
              ? 'Trois systèmes concrets — SaaS finance personnelle IA, terminal d’analyse de marchés et plateforme communautaire — présentés avec leur architecture et leur statut réel.'
              : 'Three real systems — an AI personal finance SaaS, a market analytics terminal, and a community platform — documented with their architecture and real-world status.'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-white/[0.18] overflow-hidden transition-all"
            >
              {/* Clean framed screenshot — no permanent zoom cropping */}
              <button
                type="button"
                onClick={() => openProject(project)}
                aria-label={`${lang === 'fr' ? 'Ouvrir l’étude de cas' : 'Open case study'}: ${project.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090B] border-b border-white/[0.07] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <img
                  src={project.coverImage}
                  alt={`${project.title} — ${t(project.tagline)}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 z-10">
                  {renderStatusBadge(project.status)}
                </div>

                {project.screenshots.length > 1 && (
                  <div className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#09090B]/85 border border-white/[0.12] text-[11px] font-mono text-zinc-200">
                    <Images className="w-3 h-3 text-sky-400" />
                    <span>{project.screenshots.length}</span>
                  </div>
                )}
              </button>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-mono text-[11px] text-sky-400 truncate">
                      {t(project.category)}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 tabular-nums whitespace-nowrap shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-zinc-50 tracking-tight mb-2.5">
                    {project.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                    {t(project.tagline)}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#09090B] border border-white/[0.07] font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-2 py-0.5 rounded bg-[#09090B] border border-white/[0.07] font-mono text-[11px] text-zinc-400">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-100 hover:text-sky-400 transition-colors cursor-pointer"
                    >
                      <span>{lang === 'fr' ? 'Voir l’étude de cas' : 'View case study'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${lang === 'fr' ? 'Visiter' : 'Visit'} ${project.title}`}
                        className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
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
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            onClick={closeProject}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-5xl max-h-[92vh] bg-[#111114] border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden flex flex-col lg:flex-row animate-modal-in">
            {/* Close button */}
            <button
              type="button"
              onClick={closeProject}
              aria-label={lang === 'fr' ? 'Fermer la fenêtre' : 'Close dialog'}
              className="absolute top-3.5 right-3.5 z-30 p-2 rounded-lg bg-[#09090B]/90 text-zinc-300 hover:text-white border border-white/[0.12] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Column: Gallery */}
            <div className="w-full lg:w-[56%] bg-[#09090B] flex flex-col border-b lg:border-b-0 lg:border-r border-white/[0.08]">
              <div className="relative h-64 sm:h-80 lg:flex-1 flex items-center justify-center p-3 sm:p-5">
                <img
                  src={selectedProject.screenshots[activeSlide]?.src ?? selectedProject.coverImage}
                  alt={t(
                    selectedProject.screenshots[activeSlide]?.caption ?? selectedProject.tagline
                  )}
                  className="max-w-full max-h-full object-contain rounded-lg border border-white/[0.06]"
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
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#09090B]/85 border border-white/[0.14] text-zinc-200 hover:text-white cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev + 1) % selectedProject.screenshots.length)
                      }
                      aria-label={lang === 'fr' ? 'Image suivante' : 'Next screenshot'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-[#09090B]/85 border border-white/[0.14] text-zinc-200 hover:text-white cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption + Counter */}
              <div className="px-4 py-2.5 border-t border-white/[0.07] flex items-center justify-between gap-3 bg-[#0C0C0F]">
                <p className="text-xs text-zinc-300 leading-snug">
                  {t(selectedProject.screenshots[activeSlide]?.caption ?? selectedProject.tagline)}
                </p>
                <span className="font-mono text-[11px] text-zinc-400 shrink-0 tabular-nums">
                  {activeSlide + 1} / {selectedProject.screenshots.length}
                </span>
              </div>

              {/* Thumbnail Strip */}
              {selectedProject.screenshots.length > 1 && (
                <div className="px-4 py-3 border-t border-white/[0.07] flex items-center gap-2.5 overflow-x-auto bg-[#09090B]">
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
                      <img
                        src={shot.src}
                        alt=""
                        className="w-full h-full object-cover object-top"
                      />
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
                  <span className="font-mono text-[11px] text-zinc-400">
                    {selectedProject.year}
                  </span>
                </div>

                <h3
                  id="case-study-modal-title"
                  className="text-2xl font-semibold tracking-tight text-zinc-50 mb-1.5"
                >
                  {selectedProject.title}
                </h3>
                <p className="font-mono text-xs text-sky-400">{t(selectedProject.category)}</p>
              </div>

              {selectedProject.status === 'private-beta' && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-200 leading-relaxed">
                  {lang === 'fr'
                    ? 'Application actuellement en bêta privée sur un cercle restreint. Une démonstration complète est disponible sur demande.'
                    : 'Currently in private beta with a closed pilot group. A live walkthrough is available upon request.'}
                </div>
              )}

              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                    {lang === 'fr' ? 'Problème adressé' : 'Problem Statement'}
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">{t(selectedProject.problem)}</p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                    {lang === 'fr' ? 'Architecture & Solution' : 'Architecture & Solution'}
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">
                    {t(selectedProject.architecture)}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                    {lang === 'fr' ? 'Statut & Résultat' : 'Status & Outcome'}
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">{t(selectedProject.impact)}</p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                  {lang === 'fr' ? 'Fonctionnalités clés' : 'Key Capabilities'}
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features[lang].map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">
                  {lang === 'fr' ? 'Stack technique' : 'Technology Stack'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#09090B] border border-white/[0.08] font-mono text-xs text-zinc-200"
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
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-50 text-zinc-950 text-sm font-semibold hover:bg-white transition-colors"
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
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-50 text-zinc-950 text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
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

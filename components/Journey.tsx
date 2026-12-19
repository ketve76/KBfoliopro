import React, { useState, useEffect, useRef } from 'react';
import { Award, BookOpen, ChevronDown, GraduationCap, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/portfolio';
import { ExperienceType } from '../types';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';

const Journey: React.FC = () => {
  const { lang, t } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'oiq-coord': true,
    'builder-ai': true,
  });
  const timelineRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateRail = () => {
      const container = timelineRef.current;
      const fill = railFillRef.current;
      if (!container || !fill) return;
      const rect = container.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.68;
      const progress = Math.min(1, Math.max(0.08, (viewportAnchor - rect.top) / rect.height));
      fill.style.transform = `scaleY(${progress})`;
    };

    updateRail();
    window.addEventListener('scroll', updateRail, { passive: true });
    window.addEventListener('resize', updateRail, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateRail);
      window.removeEventListener('resize', updateRail);
    };
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTypeTag = (type: ExperienceType) => {
    if (type === 'independent') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-sky-400/12 border border-sky-400/30 font-mono text-[10px] uppercase tracking-wider text-sky-300">
          {lang === 'fr' ? 'Indépendant' : 'Independent'}
        </span>
      );
    }
    if (type === 'international') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-400/12 border border-indigo-400/30 font-mono text-[10px] uppercase tracking-wider text-indigo-300">
          {lang === 'fr' ? 'International' : 'International'}
        </span>
      );
    }
    return null;
  };

  return (
    <section
      id="journey"
      className="py-20 lg:py-28 bg-[#070B13] border-b border-white/[0.08] relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
              <span className="w-5 h-px bg-sky-400/70" aria-hidden="true" />
              {lang === 'fr' ? 'Parcours & Références' : 'Experience & Credentials'}
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.1] text-white mb-4">
              {lang === 'fr' ? (
                <>
                  De la direction RH stratégique à la{' '}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                    gouvernance Data &amp; IA.
                  </span>
                </>
              ) : (
                <>
                  From strategic HR leadership to{' '}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                    Data &amp; AI governance.
                  </span>
                </>
              )}
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              {lang === 'fr'
                ? 'Un parcours progressif mêlant enjeux de direction générale, gestion de crise, déploiement BI et ingénierie logicielle autodidacte.'
                : 'A deliberate progression combining executive alignment, crisis management, organization-wide BI delivery, and self-taught software engineering.'}
            </p>
          </div>
        </Reveal>

        {/* Kinetic Left-Rail Timeline with scroll-linked luminous fill */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-9 mb-20 space-y-5">
          {/* Static subtle base track */}
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[2px] bg-white/[0.08] rounded-full overflow-hidden"
          >
            <div
              ref={railFillRef}
              style={{ transform: 'scaleY(0.15)' }}
              className="w-full h-full origin-top bg-gradient-to-b from-sky-400 via-cyan-300 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-transform duration-150 ease-out"
            />
          </div>

          {EXPERIENCES.map((exp, idx) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            const isCurrent = idx < 2;
            return (
              <Reveal key={exp.id} delayMs={idx * 55}>
                <div className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 sm:-left-9 top-7 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 flex items-center justify-center ${
                      isCurrent
                        ? 'bg-[#070B13] border-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.75)]'
                        : 'bg-[#070B13] border-slate-600'
                    }`}
                  >
                    {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />}
                  </span>

                  <SpotlightCard
                    spotlightColor={
                      isCurrent ? 'rgba(56, 189, 248, 0.14)' : 'rgba(129, 140, 248, 0.11)'
                    }
                    className="rounded-2xl p-5 sm:p-6"
                  >
                    <div className="grid md:grid-cols-12 gap-4 md:gap-6 items-start">
                      {/* Left Rail Meta */}
                      <div className="md:col-span-4 space-y-1.5">
                        <p className="font-mono text-xs sm:text-sm text-slate-200 tabular-nums">
                          {t(exp.period)}
                        </p>
                        <p className="text-xs text-slate-400">{t(exp.location)}</p>
                        <div className="pt-1 flex flex-wrap gap-1.5">
                          {isCurrent && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-400/30 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              {lang === 'fr' ? 'Actuel' : 'Current'}
                            </span>
                          )}
                          {renderTypeTag(exp.type)}
                        </div>
                      </div>

                      {/* Right Details */}
                      <div className="md:col-span-8">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                              {t(exp.role)}
                            </h3>
                            <p className="text-sm font-medium text-sky-300 mt-0.5">
                              {t(exp.company)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleExpand(exp.id)}
                            aria-expanded={isExpanded}
                            aria-label={
                              isExpanded
                                ? lang === 'fr'
                                  ? `Masquer les détails pour ${t(exp.role)}`
                                  : `Collapse details for ${t(exp.role)}`
                                : lang === 'fr'
                                  ? `Afficher les détails pour ${t(exp.role)}`
                                  : `Expand details for ${t(exp.role)}`
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#05070D]/80 border border-white/[0.1] hover:border-sky-400/40 text-xs font-mono text-slate-300 shrink-0 transition-colors cursor-pointer"
                          >
                            <span className="hidden sm:inline">
                              {isExpanded
                                ? lang === 'fr'
                                  ? 'Réduire'
                                  : 'Less'
                                : lang === 'fr'
                                  ? 'Détails'
                                  : 'Details'}
                            </span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        <p className="text-sm text-slate-400 leading-relaxed mt-3">
                          {t(exp.summary)}
                        </p>

                        {isExpanded && (
                          <ul className="mt-4 space-y-2 pt-4 border-t border-white/[0.07]">
                            {t(exp.highlights).map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                              >
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-0.5 rounded-md bg-[#05070D]/85 border border-white/[0.08] font-mono text-[11px] text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Credentials Bento Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Education */}
          <Reveal>
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <GraduationCap className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {lang === 'fr' ? 'Formation académique' : 'Academic Education'}
                </h3>
              </div>

              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <SpotlightCard key={edu.school} className="p-5 rounded-2xl">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                      <h4 className="text-base font-semibold text-white">{t(edu.degree)}</h4>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-sky-300 font-medium mb-2">{edu.school}</p>
                    <p className="text-sm text-slate-400 leading-relaxed">{t(edu.details)}</p>
                  </SpotlightCard>
                ))}

                <div className="p-5 rounded-2xl bg-[#05070D]/60 border border-dashed border-white/[0.14] flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-400 leading-relaxed">
                    <p className="text-slate-100 font-medium mb-1">
                      {lang === 'fr'
                        ? 'Veille continue & autodidacte technique'
                        : 'Continuous Research & Lifelong Self-Teaching'}
                    </p>
                    <p>
                      {lang === 'fr'
                        ? 'Suivi actif de Mila (Institut québécois d’IA), architecture d’agents autonomes, serveurs MCP, marchés financiers et tokenomics.'
                        : 'Active follower of Mila (Québec AI Institute), autonomous agent architectures, custom MCP servers, financial markets, and tokenomics.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Certifications */}
          <Reveal delayMs={90}>
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Award className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {lang === 'fr' ? 'Certifications professionnelles' : 'Professional Certificates'}
                </h3>
              </div>

              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => {
                  const isMeta = cert.category === 'frontend';
                  return (
                    <SpotlightCard
                      key={cert.title}
                      spotlightColor={
                        isMeta ? 'rgba(56, 189, 248, 0.14)' : 'rgba(251, 191, 36, 0.12)'
                      }
                      className="p-4 sm:p-5 rounded-2xl"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border ${
                              isMeta
                                ? 'bg-sky-500/12 border-sky-400/30 text-sky-300'
                                : 'bg-amber-500/12 border-amber-400/30 text-amber-300'
                            }`}
                          >
                            <ShieldCheck className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-sm sm:text-base font-semibold text-white leading-snug">
                              {cert.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                              {t(cert.issuer)}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs text-slate-400 shrink-0 tabular-nums">
                          {t(cert.date)}
                        </span>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Journey;

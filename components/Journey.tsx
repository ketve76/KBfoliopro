import React, { useState } from 'react';
import { Award, BookOpen, ChevronDown, GraduationCap, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/portfolio';
import { ExperienceType } from '../types';

const Journey: React.FC = () => {
  const { lang, t } = useLanguage();
  // First 2 roles expanded by default so recruiters immediately see current impact without extra clicks
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'oiq-coord': true,
    'builder-ai': true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTypeTag = (type: ExperienceType) => {
    if (type === 'independent') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded bg-sky-400/10 border border-sky-400/25 font-mono text-[10px] uppercase tracking-wider text-sky-300">
          {lang === 'fr' ? 'Indépendant' : 'Independent'}
        </span>
      );
    }
    if (type === 'international') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.1] font-mono text-[10px] uppercase tracking-wider text-zinc-300">
          {lang === 'fr' ? 'International' : 'International'}
        </span>
      );
    }
    return null;
  };

  return (
    <section id="journey" className="py-20 lg:py-24 bg-[#0C0C0F] border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
            {lang === 'fr' ? 'Parcours & Références' : 'Experience & Credentials'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-50 mb-4">
            {lang === 'fr'
              ? 'De la direction RH stratégique à la gouvernance Data & IA.'
              : 'From strategic HR leadership to Data & AI governance.'}
          </h2>
          <p className="text-zinc-400 text-base leading-relaxed">
            {lang === 'fr'
              ? 'Un parcours progressif mêlant enjeux de direction générale, gestion de crise, déploiement BI et ingénierie logicielle autodidacte.'
              : 'A deliberate progression combining executive alignment, crisis management, organization-wide BI delivery, and self-taught software engineering.'}
          </p>
        </div>

        {/* Clean Scannable Left-Rail Experience List */}
        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07] mb-16">
          {EXPERIENCES.map((exp) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            return (
              <div key={exp.id} className="py-7 lg:py-8">
                <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-start">
                  {/* Left Rail: Period & Location */}
                  <div className="md:col-span-4 space-y-1.5">
                    <p className="font-mono text-xs sm:text-sm text-zinc-300 tabular-nums">
                      {t(exp.period)}
                    </p>
                    <p className="text-xs text-zinc-400">{t(exp.location)}</p>
                    <div className="pt-1">{renderTypeTag(exp.type)}</div>
                  </div>

                  {/* Right Content Column */}
                  <div className="md:col-span-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-zinc-50 tracking-tight">
                          {t(exp.role)}
                        </h3>
                        <p className="text-sm font-medium text-sky-400 mt-0.5">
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
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111114] border border-white/[0.09] hover:border-white/[0.2] text-xs font-mono text-zinc-300 shrink-0 transition-colors cursor-pointer"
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

                    <p className="text-sm text-zinc-400 leading-relaxed mt-3">
                      {t(exp.summary)}
                    </p>

                    {isExpanded && (
                      <ul className="mt-4 space-y-2 pt-4 border-t border-white/[0.06]">
                        {t(exp.highlights).map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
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
                          className="px-2.5 py-0.5 rounded bg-[#111114] border border-white/[0.07] font-mono text-[11px] text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Credentials Grid: Education & Certifications */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Education */}
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <GraduationCap className="w-5 h-5 text-sky-400" />
              <h3 className="text-lg font-semibold text-zinc-50 tracking-tight">
                {lang === 'fr' ? 'Formation académique' : 'Academic Education'}
              </h3>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.school}
                  className="p-5 rounded-xl bg-[#111114] border border-white/[0.08]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="text-base font-semibold text-zinc-100">{t(edu.degree)}</h4>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-sky-400 font-medium mb-2">{edu.school}</p>
                  <p className="text-sm text-zinc-400 leading-relaxed">{t(edu.details)}</p>
                </div>
              ))}

              {/* Continuous research note */}
              <div className="p-5 rounded-xl bg-[#09090B]/70 border border-dashed border-white/[0.12] flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                <div className="text-sm text-zinc-400 leading-relaxed">
                  <p className="text-zinc-200 font-medium mb-1">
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

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-2.5 mb-6">
              <Award className="w-5 h-5 text-sky-400" />
              <h3 className="text-lg font-semibold text-zinc-50 tracking-tight">
                {lang === 'fr' ? 'Certifications professionnelles' : 'Professional Certificates'}
              </h3>
            </div>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="p-4 sm:p-5 rounded-xl bg-[#111114] border border-white/[0.08] flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#09090B] border border-white/[0.08] flex items-center justify-center shrink-0 mt-0.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-semibold text-zinc-100 leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">{t(cert.issuer)}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-zinc-400 shrink-0 tabular-nums">
                    {t(cert.date)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;

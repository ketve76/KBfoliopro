import React from 'react';
import { ArrowRight, FileText, Github, Linkedin, MapPin, MessageSquare } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { HERO_COPY, PERSONAL_INFO, PROFILE_PHOTO_URL } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
  onOpenAI: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenAI }) => {
  const { lang, t } = useLanguage();

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="overview"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden border-b border-white/[0.07]"
    >
      {/* Subtle architectural backdrop — zero noise over typography */}
      <div className="absolute inset-0 bg-hero-spotlight pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-executive-grid [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,black,transparent)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111114] border border-white/[0.09] text-xs text-zinc-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono tracking-tight">{t(PERSONAL_INFO.availability)}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-[-0.035em] leading-[1.08] text-zinc-50">
                {t(HERO_COPY.headline)}
              </h1>

              <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                {t(HERO_COPY.subheadline)}
              </p>
            </div>

            {/* Primary CTAs — guaranteed above the fold */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => scrollTo(e, 'projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-50 text-zinc-950 text-sm font-semibold hover:bg-white transition-colors shadow-sm"
              >
                <span>{t(HERO_COPY.ctaPrimary)}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#111114] text-zinc-100 text-sm font-medium border border-white/[0.12] hover:border-white/[0.25] hover:bg-[#16161B] transition-colors"
              >
                <span>{t(HERO_COPY.ctaSecondary)}</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>{t(HERO_COPY.ctaResume)}</span>
              </button>
            </div>

            {/* Direct social links */}
            <div className="flex items-center gap-4 pt-1 text-xs text-zinc-400">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn — Kevin Brunez"
                className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-zinc-700" aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub — ketve76"
                className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/ketve76</span>
              </a>
            </div>
          </div>

          {/* Right Executive Profile Card (clean monogram ready for real headshot) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#111114] border border-white/[0.09] p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
              <div className="flex items-center gap-4 pb-5 border-b border-white/[0.07]">
                {PROFILE_PHOTO_URL ? (
                  <img
                    src={PROFILE_PHOTO_URL}
                    alt={PERSONAL_INFO.name}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-xl object-cover border border-white/[0.12] shrink-0"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1A1A20] via-[#131318] to-[#0C0C0F] border border-white/[0.12] flex flex-col items-center justify-center shrink-0 relative overflow-hidden"
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
                    <span className="font-mono text-xl font-semibold tracking-tight text-zinc-100">
                      K<span className="text-sky-400">B</span>
                    </span>
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-base font-semibold text-zinc-50 truncate">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-sm text-sky-400 font-medium leading-snug">
                    {t(PERSONAL_INFO.roleTitle)}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span>{t(PERSONAL_INFO.shortLocation)} · OIQ</span>
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-white/[0.06] text-sm">
                {HERO_COPY.profileCardRows.map((row, idx) => (
                  <div key={idx} className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-mono text-zinc-400 shrink-0">{t(row.label)}</dt>
                    <dd className="text-xs sm:text-sm text-zinc-100 font-medium text-right">
                      {t(row.value)}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={onOpenAI}
                className="mt-4 w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#09090B] border border-white/[0.08] hover:border-sky-400/40 text-xs text-zinc-300 hover:text-zinc-50 transition-colors cursor-pointer group"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
                  <span>{t(HERO_COPY.askAiPrompt)}</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
              </button>
            </div>
          </div>
        </div>

        {/* Executive Proof Bar */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/[0.07] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_COPY.proofMetrics.map((metric, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-50 tabular-nums">
                {lang === 'fr' ? metric.value : metric.valueEn}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 leading-snug">
                {t(metric.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

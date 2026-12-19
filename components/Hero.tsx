import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { HERO_COPY, PERSONAL_INFO, PROFILE_PHOTO_URL } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';
import HeroDotField from './HeroDotField';
import Magnetic from './Magnetic';

interface HeroProps {
  onOpenResume: () => void;
  onOpenAI: () => void;
}

const STACK_MARQUEE = [
  'Power BI · DAX',
  'Data Governance',
  'SQL & ETL',
  'Claude Opus / Sonnet',
  'Gemini 2.5 Flash',
  'Gemma 4 · Qwen Local',
  'MCP Servers',
  'Claude Agent SDK',
  'React 19 · TypeScript',
  'Python Analytics',
  'Supabase · RLS',
  'n8n Automation',
  'Tokenomics & On-Chain',
];

const getMontrealTime = (): string => {
  try {
    return new Intl.DateTimeFormat('fr-CA', {
      timeZone: 'America/Toronto',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
};

const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenAI }) => {
  const { lang, t } = useLanguage();
  const [montrealTime, setMontrealTime] = useState<string>(getMontrealTime);

  useEffect(() => {
    const id = window.setInterval(() => setMontrealTime(getMontrealTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="overview"
      className="relative pt-28 pb-12 sm:pt-32 sm:pb-14 lg:pt-36 lg:pb-16 overflow-hidden border-b border-white/[0.08]"
    >
      {/* Volumetric Aurora + Interactive Cursor-Illuminated Precision Dot Matrix */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="animate-aurora-slow absolute -top-44 left-[8%] w-[640px] h-[440px] rounded-full bg-sky-500/[0.16] blur-[130px]" />
        <div className="animate-aurora-reverse absolute -top-32 right-[4%] w-[560px] h-[420px] rounded-full bg-indigo-500/[0.16] blur-[140px]" />
        <div className="absolute bottom-[-220px] left-1/2 -translate-x-1/2 w-[780px] h-[280px] rounded-full bg-cyan-400/[0.06] blur-[120px]" />
        <HeroDotField />
        <div className="absolute inset-0 bg-film-grain opacity-[0.03]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Column with staggered blur-to-sharp entrance */}
          <div className="lg:col-span-7 space-y-6">
            <div
              style={{ animationDelay: '0ms' }}
              className="animate-hero-in inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0D1322]/85 backdrop-blur-md border border-sky-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_24px_-8px_rgba(56,189,248,0.5)] text-xs text-slate-200"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-mono tracking-tight">{t(PERSONAL_INFO.availability)}</span>
            </div>

            <div className="space-y-4">
              <h1
                style={{ animationDelay: '90ms' }}
                className="animate-hero-in text-4xl sm:text-5xl lg:text-[3.7rem] font-semibold tracking-[-0.035em] leading-[1.05]"
              >
                <span className="text-metallic block">
                  {lang === 'fr' ? 'Data, Gouvernance' : 'Data, Governance'}
                </span>
                <span className="block mt-1">
                  <span className="font-[family-name:var(--font-serif)] italic font-normal text-[1.12em] tracking-[-0.015em] text-luminous-accent">
                    {lang === 'fr' ? '& Systèmes IA.' : '& AI Systems.'}
                  </span>
                </span>
              </h1>

              <p
                style={{ animationDelay: '170ms' }}
                className="animate-hero-in text-base sm:text-[17px] text-slate-300/90 leading-relaxed max-w-2xl"
              >
                {t(HERO_COPY.subheadline)}
              </p>
            </div>

            {/* Primary CTAs — Magnetic + Light Sheen */}
            <div
              style={{ animationDelay: '250ms' }}
              className="animate-hero-in flex flex-wrap items-center gap-3 pt-1"
            >
              <Magnetic>
                <a
                  href="#projects"
                  onClick={(e) => scrollTo(e, 'projects')}
                  className="btn-sheen group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-b from-white to-slate-200 text-slate-950 text-sm font-semibold hover:to-white transition-all shadow-[0_1px_2px_rgba(0,0,0,0.4),0_0_32px_-6px_rgba(56,189,248,0.6)]"
                >
                  <span>{t(HERO_COPY.ctaPrimary)}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </Magnetic>

              <Magnetic strength={0.16}>
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, 'contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] text-slate-100 text-sm font-medium border border-white/[0.12] hover:border-sky-400/50 hover:bg-white/[0.09] transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  <span>{t(HERO_COPY.ctaSecondary)}</span>
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>{t(HERO_COPY.ctaResume)}</span>
              </button>
            </div>

            {/* Direct social links */}
            <div
              style={{ animationDelay: '320ms' }}
              className="animate-hero-in flex items-center gap-4 pt-1 text-xs text-slate-400"
            >
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn — Kevin Brunez"
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <span className="text-slate-700" aria-hidden="true">·</span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub — ketve76"
                className="inline-flex items-center gap-1.5 hover:text-sky-300 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/ketve76</span>
              </a>
            </div>
          </div>

          {/* Right Column: Orbiting Liquid-Border + 3D Tilt Executive Bento Card */}
          <div style={{ animationDelay: '220ms' }} className="animate-hero-in lg:col-span-5">
            <div className="liquid-border rounded-2xl shadow-[0_28px_72px_-24px_rgba(2,6,23,0.95),0_0_54px_-24px_rgba(56,189,248,0.4)]">
              <SpotlightCard
                tilt
                tiltMaxDeg={3.5}
                spotlightColor="rgba(56, 189, 248, 0.2)"
                className="rounded-[15px] !border-0 p-6"
              >
                {/* Top status telemetry bar */}
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    <span>{t(PERSONAL_INFO.shortLocation)} · OIQ</span>
                  </span>
                  {montrealTime && (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] font-mono text-[11px] text-slate-300 tabular-nums">
                      <Clock className="w-3 h-3 text-sky-400" />
                      <span>{montrealTime} MTL</span>
                    </span>
                  )}
                </div>

                {/* Identity block */}
                <div className="flex items-center gap-4 pb-5 border-b border-white/[0.08]">
                  {PROFILE_PHOTO_URL ? (
                    <img
                      src={PROFILE_PHOTO_URL}
                      alt={PERSONAL_INFO.name}
                      width={64}
                      height={64}
                      className="w-16 h-16 rounded-2xl object-cover border border-white/[0.16] shrink-0 shadow-lg"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400/20 via-[#151D31] to-indigo-500/20 border border-sky-400/30 flex items-center justify-center shrink-0 relative overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_28px_-8px_rgba(56,189,248,0.5)]"
                    >
                      <span className="font-mono text-xl font-semibold tracking-tight text-white">
                        K<span className="text-sky-400">B</span>
                      </span>
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-white truncate">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-sm text-sky-300 font-medium leading-snug">
                      {t(PERSONAL_INFO.roleTitle)}
                    </p>
                  </div>
                </div>

                {/* Key-Value Executive Specs */}
                <dl className="divide-y divide-white/[0.06] text-sm">
                  {HERO_COPY.profileCardRows.map((row, idx) => (
                    <div key={idx} className="py-3 flex items-baseline justify-between gap-4">
                      <dt className="text-xs font-mono text-slate-400 shrink-0">{t(row.label)}</dt>
                      <dd className="text-xs sm:text-sm text-slate-100 font-medium text-right">
                        {t(row.value)}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Luminous AI Assistant CTA inside card */}
                <button
                  type="button"
                  onClick={onOpenAI}
                  className="mt-4 w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-400/[0.14] via-indigo-400/[0.11] to-sky-400/[0.07] border border-sky-400/30 hover:border-sky-400/60 text-xs font-medium text-slate-100 transition-all cursor-pointer group"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-sky-400 group-hover:rotate-12 transition-transform" />
                    <span>{t(HERO_COPY.askAiPrompt)}</span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-300 group-hover:translate-x-1 transition-transform" />
                </button>
              </SpotlightCard>
            </div>
          </div>
        </div>

        {/* 4-Tile Bento Proof Metrics Bar with micro-tilt */}
        <div
          style={{ animationDelay: '360ms' }}
          className="animate-hero-in mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
        >
          {HERO_COPY.proofMetrics.map((metric, idx) => (
            <SpotlightCard
              key={idx}
              tilt
              tiltMaxDeg={2.5}
              spotlightColor={
                idx % 2 === 0 ? 'rgba(56, 189, 248, 0.16)' : 'rgba(129, 140, 248, 0.16)'
              }
              className="rounded-xl p-4 sm:p-5"
            >
              <p className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-tight text-white tabular-nums">
                {lang === 'fr' ? metric.value : metric.valueEn}
              </p>
              <p className="text-xs sm:text-[13px] text-slate-400 leading-snug mt-1">
                {t(metric.label)}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* Subtle Kinetic Stack Marquee (edge-faded, pauses on hover) */}
        <div
          aria-hidden="true"
          className="marquee-wrapper mt-10 pt-6 border-t border-white/[0.06] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="animate-marquee-smooth gap-3">
            {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.07] font-mono text-[11px] text-slate-400 whitespace-nowrap"
              >
                <span className="w-1 h-1 rounded-full bg-sky-400/70" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

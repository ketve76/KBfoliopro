import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Check,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CAPABILITY_PILLARS, MCP_INTEGRATIONS, ROUTING_TIERS } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';
import Magnetic from './Magnetic';

const PILLAR_ICONS = [BarChart3, Cpu, Blocks];
const PILLAR_SPOTLIGHTS = [
  'rgba(56, 189, 248, 0.16)',
  'rgba(129, 140, 248, 0.17)',
  'rgba(52, 211, 153, 0.14)',
];

const TIER_TELEMETRY: Record<
  'local' | 'fast' | 'reasoning',
  {
    costScore: number;
    latencyScore: number;
    depthScore: number;
    accentText: string;
    barClass: string;
    shortNode: { fr: string; en: string };
  }
> = {
  local: {
    costScore: 100,
    latencyScore: 86,
    depthScore: 68,
    accentText: 'text-emerald-300',
    barClass: 'from-emerald-400 to-teal-300',
    shortNode: { fr: 'Local · Gemma 4 / Qwen', en: 'Local · Gemma 4 / Qwen' },
  },
  fast: {
    costScore: 84,
    latencyScore: 96,
    depthScore: 85,
    accentText: 'text-sky-300',
    barClass: 'from-sky-400 to-cyan-300',
    shortNode: { fr: 'Cloud Fast · Sonnet / Flash', en: 'Cloud Fast · Sonnet / Flash' },
  },
  reasoning: {
    costScore: 52,
    latencyScore: 64,
    depthScore: 98,
    accentText: 'text-indigo-300',
    barClass: 'from-indigo-400 to-sky-400',
    shortNode: { fr: 'Deep · Claude Opus + MCP', en: 'Deep · Claude Opus + MCP' },
  },
};

const Capabilities: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedTierId, setSelectedTierId] = useState<'local' | 'fast' | 'reasoning'>('fast');

  const activeTier = ROUTING_TIERS.find((tier) => tier.id === selectedTierId) ?? ROUTING_TIERS[1];
  const telemetry = TIER_TELEMETRY[activeTier.id];

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* PART 1: CORE EXPERTISE */}
      <section id="expertise" className="py-20 lg:py-28 border-b border-white/[0.08] relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-14">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
                <span className="w-5 h-px bg-sky-400/70" aria-hidden="true" />
                {lang === 'fr' ? 'Domaines d’expertise' : 'Core Capabilities'}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.1] text-white mb-4">
                {lang === 'fr' ? (
                  <>
                    Un pont opérationnel entre gouvernance métier et{' '}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                      ingénierie IA.
                    </span>
                  </>
                ) : (
                  <>
                    An operational bridge between business governance and{' '}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                      AI engineering.
                    </span>
                  </>
                )}
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                {lang === 'fr'
                  ? 'Issue d’un parcours RH stratégique puis BI à l’OIQ, mon approche privilégie l’adoption terrain, la fiabilité des données et le retour sur investissement mesurable.'
                  : 'Built on a Strategic HR and OIQ Business Intelligence foundation, my approach prioritizes real adoption, data reliability, and measurable ROI.'}
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {CAPABILITY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Layers;
              return (
                <Reveal key={pillar.number} delayMs={idx * 90}>
                  <SpotlightCard
                    as="article"
                    tilt
                    tiltMaxDeg={2.5}
                    spotlightColor={PILLAR_SPOTLIGHTS[idx]}
                    className="h-full rounded-2xl p-6 sm:p-7"
                  >
                    <div className="h-full flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-400/18 to-indigo-500/12 border border-sky-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] flex items-center justify-center text-sky-300">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-slate-400">
                            {pillar.number}
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight mb-3">
                          {t(pillar.title)}
                        </h3>

                        <p className="text-sm text-slate-400 leading-relaxed mb-6">
                          {t(pillar.description)}
                        </p>

                        <ul className="space-y-2.5 mb-6 pt-5 border-t border-white/[0.07]">
                          {t(pillar.deliverables).map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                            >
                              <Check className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-[#05070D]/80 border border-white/[0.08] font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 2: LIVING HYBRID AI ARCHITECTURE */}
      <section
        id="architecture"
        className="py-20 lg:py-28 bg-[#070B13] border-b border-white/[0.08] relative overflow-hidden"
      >
        {/* Subtle volumetric indigo/cyan wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[360px] bg-gradient-to-b from-indigo-500/[0.09] via-sky-500/[0.05] to-transparent blur-[110px]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
                <span className="w-5 h-px bg-sky-400/70" aria-hidden="true" />
                {lang === 'fr' ? 'Architecture IA Hybride' : 'Hybrid AI Architecture'}
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] leading-[1.1] text-white mb-4">
                {lang === 'fr' ? (
                  <>
                    Le bon modèle pour chaque tâche :{' '}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                      coût, latence, confidentialité.
                    </span>
                  </>
                ) : (
                  <>
                    The right model for every task:{' '}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                      cost, latency, privacy.
                    </span>
                  </>
                )}
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                {lang === 'fr'
                  ? 'Au quotidien, j’orchestre un routage multi-LLM combinant inférence locale open-source et APIs frontier, relié à mes outils métier via des serveurs MCP.'
                  : 'Every day, I run a multi-LLM routing workflow pairing local open-weights inference with frontier APIs, wired into operational tools via MCP servers.'}
              </p>
            </div>
          </Reveal>

          {/* Animated Visual Routing Pipeline Schematic */}
          <Reveal delayMs={80}>
            <div className="mb-6 p-4 sm:p-5 rounded-2xl glass-panel flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4">
              {/* Node 1: Input */}
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#05070D]/90 border border-white/[0.09] shrink-0">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {lang === 'fr' ? 'Entrée' : 'Input'}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-white">
                    {lang === 'fr' ? 'Tâche / Workflow / Donnée' : 'Task / Workflow / Dataset'}
                  </p>
                </div>
              </div>

              {/* Animated SVG Data Bus 1 */}
              <div className="hidden md:flex flex-1 items-center" aria-hidden="true">
                <svg viewBox="0 0 120 12" className="w-full h-3 overflow-visible">
                  <line x1="0" y1="6" x2="120" y2="6" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                  <line
                    x1="0"
                    y1="6"
                    x2="120"
                    y2="6"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="animate-dash-stream"
                  />
                </svg>
              </div>

              {/* Node 2: Router */}
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500/[0.16] to-indigo-500/[0.16] border border-sky-400/40 shrink-0 shadow-[0_0_28px_-10px_rgba(56,189,248,0.65)]">
                <Sparkles className="w-4 h-4 text-sky-300 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                    {lang === 'fr' ? 'Routage actif' : 'Active Router'}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {lang === 'fr' ? 'Coût × Sensibilité × Complexité' : 'Cost × Privacy × Complexity'}
                  </p>
                </div>
              </div>

              {/* Animated SVG Data Bus 2 */}
              <div className="hidden md:flex flex-1 items-center" aria-hidden="true">
                <svg viewBox="0 0 120 12" className="w-full h-3 overflow-visible">
                  <line x1="0" y1="6" x2="120" y2="6" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                  <line
                    x1="0"
                    y1="6"
                    x2="120"
                    y2="6"
                    stroke="#818CF8"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="animate-dash-stream"
                  />
                </svg>
              </div>

              {/* Node 3: Active Destination */}
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#05070D]/90 border border-white/[0.14] shrink-0">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-400" />
                </span>
                <div>
                  <p className={`font-mono text-[10px] uppercase tracking-wider ${telemetry.accentText}`}>
                    {lang === 'fr' ? 'Cible sélectionnée' : 'Selected Target'}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-white">
                    {t(telemetry.shortNode)}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive 3-tier routing board */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Tier selector list */}
            <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="AI Routing Tiers">
              {ROUTING_TIERS.map((tier) => {
                const active = tier.id === activeTier.id;
                const tierMeta = TIER_TELEMETRY[tier.id];
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`text-left p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                      active
                        ? 'bg-gradient-to-b from-[#131C30] to-[#0B101D] border-sky-400/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_36px_-16px_rgba(56,189,248,0.45)]'
                        : 'bg-[#0B101B]/70 border-white/[0.08] hover:border-white/[0.18] hover:bg-[#101728]/80'
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-gradient-to-b from-sky-400 to-indigo-400"
                      />
                    )}
                    <p
                      className={`font-mono text-[11px] uppercase tracking-wider mb-1.5 ${
                        active ? tierMeta.accentText : 'text-slate-400'
                      }`}
                    >
                      {t(tier.tierLabel)}
                    </p>
                    <p className="font-[family-name:var(--font-display)] text-base font-semibold text-white mb-2.5">
                      {t(tier.title)}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tier.models.map((model) => (
                        <span
                          key={model}
                          className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.07] text-slate-200"
                        >
                          {model}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Tier Deep-Dive Panel */}
            <SpotlightCard
              role="tabpanel"
              spotlightColor="rgba(129, 140, 248, 0.14)"
              className="lg:col-span-7 rounded-2xl p-6 sm:p-8"
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-5 mb-6 border-b border-white/[0.08]">
                    <div>
                      <span
                        className={`font-mono text-xs uppercase tracking-wider ${telemetry.accentText}`}
                      >
                        {t(activeTier.tierLabel)}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold text-white mt-1">
                        {t(activeTier.title)}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[#05070D]/90 border border-white/[0.09] font-mono text-xs text-slate-200">
                        {t(activeTier.latencyProfile)}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-sky-400/12 border border-sky-400/30 font-mono text-xs text-sky-300">
                        {t(activeTier.costProfile)}
                      </span>
                    </div>
                  </div>

                  {/* Animated Telemetry Bars */}
                  <div className="grid sm:grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-[#05070D]/75 border border-white/[0.07]">
                    {[
                      {
                        label: lang === 'fr' ? 'Efficience coût' : 'Cost Efficiency',
                        value: telemetry.costScore,
                      },
                      {
                        label: lang === 'fr' ? 'Vitesse / Latence' : 'Speed / Latency',
                        value: telemetry.latencyScore,
                      },
                      {
                        label: lang === 'fr' ? 'Profondeur IA' : 'Reasoning Depth',
                        value: telemetry.depthScore,
                      },
                    ].map((bar) => (
                      <div key={bar.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-slate-400">{bar.label}</span>
                          <span className="text-slate-200 tabular-nums">{bar.value}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                          <div
                            style={{ width: `${bar.value}%` }}
                            className={`h-full rounded-full bg-gradient-to-r ${telemetry.barClass} transition-all duration-500 ease-out`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3.5">
                    {lang === 'fr' ? 'Cas d’usage routés sur ce niveau' : 'Workloads routed to this tier'}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {t(activeTier.useCases).map((useCase, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                        <span>{useCase}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* MCP & Tooling Layer */}
                <div className="pt-6 border-t border-white/[0.08]">
                  <div className="flex items-center gap-2 mb-3">
                    <Workflow className="w-4 h-4 text-sky-400" />
                    <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      {lang === 'fr'
                        ? 'Couche MCP & Automatisation connectée'
                        : 'Connected MCP & Automation Layer'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {MCP_INTEGRATIONS.map((tool) => (
                      <div
                        key={tool.name}
                        className="px-3 py-2.5 rounded-xl bg-[#05070D]/80 border border-white/[0.08] hover:border-sky-400/35 transition-colors"
                      >
                        <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80" />
                          <span>{tool.name}</span>
                        </p>
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">
                          {t(tool.role)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Advisory Strip with Liquid Emerald-Sky Border + Magnetic CTA */}
          <Reveal delayMs={120}>
            <div className="mt-10 liquid-border-emerald rounded-2xl shadow-[0_24px_60px_-24px_rgba(2,6,23,0.9)]">
              <div className="rounded-[15px] bg-[#0B101B]/95 backdrop-blur-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0 shadow-[0_0_24px_-8px_rgba(52,211,153,0.6)]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {lang === 'fr'
                        ? 'Disponible pour mandats conseil & missions ciblées'
                        : 'Available for targeted advisory & freelance engagements'}
                    </h3>
                    <p className="text-sm text-slate-400 mt-0.5">
                      {lang === 'fr'
                        ? 'Audit gouvernance BI / Power BI, architecture multi-LLM & automatisation, ou prototypage SaaS.'
                        : 'Power BI & data governance audits, multi-LLM workflow architecture, or rapid SaaS prototyping.'}
                    </p>
                  </div>
                </div>
                <Magnetic>
                  <a
                    href="#contact"
                    onClick={scrollToContact}
                    className="btn-sheen inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-b from-white to-slate-200 text-slate-950 text-sm font-semibold hover:to-white transition-all whitespace-nowrap shrink-0 shadow-[0_0_24px_-8px_rgba(255,255,255,0.45)]"
                  >
                    <span>{lang === 'fr' ? 'Discuter d’un mandat' : 'Discuss a project'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Capabilities;

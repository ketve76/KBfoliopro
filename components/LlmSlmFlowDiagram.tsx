import React, { useState, useEffect } from 'react';
import { Cpu, Globe, Lock, ShieldCheck, Sparkles, Workflow, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type TierId = 'local' | 'fast' | 'reasoning';
type FlowScenario = 'all' | TierId;

interface LlmSlmFlowDiagramProps {
  selectedTier: TierId;
  onSelectTier: (tier: TierId) => void;
}

const SCENARIOS: Array<{
  id: FlowScenario;
  label: { fr: string; en: string };
  inputExample: { fr: string; en: string };
  decision: { fr: string; en: string };
  outcome: { fr: string; en: string };
  accentClass: string;
}> = [
  {
    id: 'all',
    label: { fr: 'Flux hybride complet', en: 'Full Hybrid Flow' },
    inputExample: {
      fr: 'Routage dynamique continu selon sensibilité, volume et complexité',
      en: 'Continuous dynamic routing by sensitivity, volume, and complexity',
    },
    decision: {
      fr: 'SLM local pour le volume/privé · LLM cloud calibré pour le reste',
      en: 'Local SLM for volume/private · Calibrated cloud LLMs for the rest',
    },
    outcome: {
      fr: '−65 à −80 % de coûts API · 0 fuite sur données sensibles',
      en: '65–80% lower API spend · Zero egress on sensitive data',
    },
    accentClass: 'text-sky-300',
  },
  {
    id: 'local',
    label: { fr: 'SLM Local (Privé / Batch)', en: 'Local SLM (Private / Batch)' },
    inputExample: {
      fr: 'Ex. : Nettoyage & classification de 500 lignes / documents internes',
      en: 'e.g. Cleaning & classifying 500 internal records / private docs',
    },
    decision: {
      fr: 'Sensibilité haute + volume répétitif → inférence locale LM Studio',
      en: 'High sensitivity + batch volume → local LM Studio inference',
    },
    outcome: {
      fr: '0 $ coût API · 100 % hors cloud · Gemma 4 / Qwen',
      en: '$0 API cost · 100% on-device · Gemma 4 / Qwen',
    },
    accentClass: 'text-emerald-300',
  },
  {
    id: 'fast',
    label: { fr: 'LLM Rapide (Prod / Dev)', en: 'Fast LLM (Prod / Dev)' },
    inputExample: {
      fr: 'Ex. : Assistant WorthPilot, dev quotidien React/SQL, webhooks n8n',
      en: 'e.g. WorthPilot advisor, daily React/SQL dev, n8n webhooks',
    },
    decision: {
      fr: 'Latence critique + qualité élevée → Claude Sonnet / Haiku · Gemini Flash',
      en: 'Low latency + high quality → Claude Sonnet / Haiku · Gemini Flash',
    },
    outcome: {
      fr: 'Réponse < 1,2 s · Ratio qualité / coût optimal en production',
      en: '< 1.2s response · Optimal production cost-to-quality ratio',
    },
    accentClass: 'text-sky-300',
  },
  {
    id: 'reasoning',
    label: { fr: 'LLM Frontier (Architecture)', en: 'Frontier LLM (Architecture)' },
    inputExample: {
      fr: 'Ex. : Conception gouvernance BI, audit sécurité, agent autonome MCP',
      en: 'e.g. BI governance architecture, security audit, MCP autonomous agent',
    },
    decision: {
      fr: 'Raisonnement multi-étapes critique → Claude Opus + Claude Agent SDK',
      en: 'Critical multi-step reasoning → Claude Opus + Claude Agent SDK',
    },
    outcome: {
      fr: 'Précision maximale réservée aux décisions à fort levier',
      en: 'Maximum reasoning reserved strictly for high-leverage tasks',
    },
    accentClass: 'text-indigo-300',
  },
];

const LlmSlmFlowDiagram: React.FC<LlmSlmFlowDiagramProps> = ({
  selectedTier,
  onSelectTier,
}) => {
  const { lang, t } = useLanguage();
  const [scenario, setScenario] = useState<FlowScenario>('all');
  const [userInteracted, setUserInteracted] = useState(false);

  // Subtle auto-demo cycle until user clicks a scenario or node
  useEffect(() => {
    if (userInteracted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const order: FlowScenario[] = ['all', 'local', 'fast', 'reasoning'];
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % order.length;
      const next = order[idx];
      setScenario(next);
      if (next !== 'all') onSelectTier(next);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [userInteracted, onSelectTier]);

  const handleSelectScenario = (next: FlowScenario) => {
    setUserInteracted(true);
    setScenario(next);
    if (next !== 'all') onSelectTier(next);
  };

  const handleClickNode = (tier: TierId) => {
    setUserInteracted(true);
    setScenario(tier);
    onSelectTier(tier);
  };

  const isLocalActive = scenario === 'all' || scenario === 'local';
  const isFastActive = scenario === 'all' || scenario === 'fast';
  const isDeepActive = scenario === 'all' || scenario === 'reasoning';

  const activeScenario = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0];

  return (
    <div className="mb-8 rounded-3xl p-[1px] bg-gradient-to-br from-sky-400/25 via-indigo-400/20 to-emerald-400/20 shadow-[0_26px_70px_-24px_rgba(2,6,23,0.95)]">
      <div className="rounded-[23px] bg-[#080C16]/95 backdrop-blur-2xl p-5 sm:p-7 overflow-hidden relative">
        {/* Subtle inner radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[220px] bg-gradient-to-b from-sky-500/[0.11] via-indigo-500/[0.06] to-transparent blur-[80px]"
        />

        {/* Header + Interactive Scenario Filter Pills */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/[0.08]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400 flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
              </span>
              {lang === 'fr'
                ? 'Schéma animé · Optimisation LLM Cloud vs SLM Local'
                : 'Animated Flow · Cloud LLM vs Local SLM Optimization'}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {lang === 'fr'
                ? 'Cliquez sur un scénario ou un nœud pour inspecter le routage des requêtes et l’impact coût / confidentialité.'
                : 'Select a scenario or node to inspect how workloads route across local SLMs and cloud LLMs.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'fr' ? 'Scénarios de routage IA' : 'AI Routing Scenarios'}
            className="flex flex-wrap gap-1.5"
          >
            {SCENARIOS.map((item) => {
              const active = scenario === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] transition-all cursor-pointer border ${
                    active
                      ? 'bg-white text-slate-950 border-white font-semibold shadow-sm'
                      : 'bg-[#05070D]/80 text-slate-300 border-white/[0.09] hover:border-sky-400/45 hover:text-white'
                  }`}
                >
                  {t(item.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP ANIMATED SVG CIRCUIT (md+) */}
        <div className="relative z-10 hidden md:block">
          <div className="relative w-full aspect-[1000/335]">
            {/* Animated Bézier SVG Pipes + Glowing Traveling Orbs */}
            <svg
              viewBox="0 0 1000 335"
              fill="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <filter id="orb-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <linearGradient id="grad-in" x1="185" y1="167" x2="315" y2="167" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(148,163,184,0.25)" />
                  <stop offset="100%" stopColor="rgba(56,189,248,0.85)" />
                </linearGradient>

                <linearGradient id="grad-local" x1="455" y1="167" x2="575" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>

                <linearGradient id="grad-fast" x1="455" y1="167" x2="575" y2="167" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>

                <linearGradient id="grad-deep" x1="455" y1="167" x2="575" y2="276" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#818CF8" />
                </linearGradient>

                {/* Path definitions for traveling orbs */}
                <path id="p-in-1" d="M 186 72 C 245 72, 255 152, 314 158" />
                <path id="p-in-2" d="M 186 167 L 314 167" />
                <path id="p-in-3" d="M 186 262 C 245 262, 255 182, 314 176" />

                <path id="p-out-local" d="M 456 156 C 512 150, 514 58, 574 58" />
                <path id="p-out-fast" d="M 456 167 L 574 167" />
                <path id="p-out-deep" d="M 456 178 C 512 184, 514 276, 574 276" />

                <path id="p-merge-local" d="M 776 58 C 824 58, 822 152, 858 158" />
                <path id="p-merge-fast" d="M 776 167 L 858 167" />
                <path id="p-merge-deep" d="M 776 276 C 824 276, 822 182, 858 176" />
              </defs>

              {/* Base subtle pipes (Inputs -> Router) */}
              <use href="#p-in-1" stroke={isLocalActive ? 'rgba(52,211,153,0.45)' : 'rgba(255,255,255,0.08)'} strokeWidth={isLocalActive ? 1.8 : 1.2} />
              <use href="#p-in-2" stroke={isFastActive ? 'rgba(56,189,248,0.5)' : 'rgba(255,255,255,0.08)'} strokeWidth={isFastActive ? 1.8 : 1.2} />
              <use href="#p-in-3" stroke={isDeepActive ? 'rgba(129,140,248,0.45)' : 'rgba(255,255,255,0.08)'} strokeWidth={isDeepActive ? 1.8 : 1.2} />

              {/* Router -> 3 Model Tiers */}
              <use
                href="#p-out-local"
                stroke={isLocalActive ? 'url(#grad-local)' : 'rgba(255,255,255,0.07)'}
                strokeWidth={isLocalActive ? 2.4 : 1.2}
                strokeDasharray={isLocalActive ? '6 6' : undefined}
                className={isLocalActive ? 'animate-dash-stream' : undefined}
              />
              <use
                href="#p-out-fast"
                stroke={isFastActive ? 'url(#grad-fast)' : 'rgba(255,255,255,0.07)'}
                strokeWidth={isFastActive ? 2.4 : 1.2}
                strokeDasharray={isFastActive ? '6 6' : undefined}
                className={isFastActive ? 'animate-dash-stream' : undefined}
              />
              <use
                href="#p-out-deep"
                stroke={isDeepActive ? 'url(#grad-deep)' : 'rgba(255,255,255,0.07)'}
                strokeWidth={isDeepActive ? 2.4 : 1.2}
                strokeDasharray={isDeepActive ? '6 6' : undefined}
                className={isDeepActive ? 'animate-dash-stream' : undefined}
              />

              {/* 3 Model Tiers -> Optimized Output */}
              <use href="#p-merge-local" stroke={isLocalActive ? 'rgba(52,211,153,0.55)' : 'rgba(255,255,255,0.07)'} strokeWidth={isLocalActive ? 2 : 1.2} />
              <use href="#p-merge-fast" stroke={isFastActive ? 'rgba(56,189,248,0.6)' : 'rgba(255,255,255,0.07)'} strokeWidth={isFastActive ? 2 : 1.2} />
              <use href="#p-merge-deep" stroke={isDeepActive ? 'rgba(129,140,248,0.55)' : 'rgba(255,255,255,0.07)'} strokeWidth={isDeepActive ? 2 : 1.2} />

              {/* Traveling Light Orbs: Local SLM Branch (Emerald) */}
              {isLocalActive && (
                <>
                  <circle r="3.5" fill="#34D399" filter="url(#orb-glow)">
                    <animateMotion dur="2.1s" repeatCount="indefinite">
                      <mpath href="#p-in-1" />
                    </animateMotion>
                  </circle>
                  <circle r="4" fill="#34D399" filter="url(#orb-glow)">
                    <animateMotion dur="1.9s" begin="0.4s" repeatCount="indefinite">
                      <mpath href="#p-out-local" />
                    </animateMotion>
                  </circle>
                  <circle r="3.5" fill="#34D399" filter="url(#orb-glow)">
                    <animateMotion dur="1.8s" begin="1.0s" repeatCount="indefinite">
                      <mpath href="#p-merge-local" />
                    </animateMotion>
                  </circle>
                </>
              )}

              {/* Traveling Light Orbs: Fast Cloud LLM Branch (Sky) */}
              {isFastActive && (
                <>
                  <circle r="3.5" fill="#38BDF8" filter="url(#orb-glow)">
                    <animateMotion dur="1.8s" begin="0.2s" repeatCount="indefinite">
                      <mpath href="#p-in-2" />
                    </animateMotion>
                  </circle>
                  <circle r="4" fill="#38BDF8" filter="url(#orb-glow)">
                    <animateMotion dur="1.6s" begin="0.5s" repeatCount="indefinite">
                      <mpath href="#p-out-fast" />
                    </animateMotion>
                  </circle>
                  <circle r="3.5" fill="#38BDF8" filter="url(#orb-glow)">
                    <animateMotion dur="1.6s" begin="0.9s" repeatCount="indefinite">
                      <mpath href="#p-merge-fast" />
                    </animateMotion>
                  </circle>
                </>
              )}

              {/* Traveling Light Orbs: Frontier Cloud LLM Branch (Indigo) */}
              {isDeepActive && (
                <>
                  <circle r="3.5" fill="#818CF8" filter="url(#orb-glow)">
                    <animateMotion dur="2.4s" begin="0.3s" repeatCount="indefinite">
                      <mpath href="#p-in-3" />
                    </animateMotion>
                  </circle>
                  <circle r="4" fill="#818CF8" filter="url(#orb-glow)">
                    <animateMotion dur="2.2s" begin="0.8s" repeatCount="indefinite">
                      <mpath href="#p-out-deep" />
                    </animateMotion>
                  </circle>
                  <circle r="3.5" fill="#818CF8" filter="url(#orb-glow)">
                    <animateMotion dur="2.0s" begin="1.3s" repeatCount="indefinite">
                      <mpath href="#p-merge-deep" />
                    </animateMotion>
                  </circle>
                </>
              )}
            </svg>

            {/* STAGE 1: 3 INPUT SOURCES (left: 0% -> 18.6%) */}
            <div className="absolute left-0 top-0 bottom-0 w-[18.6%] flex flex-col justify-between py-5">
              <button
                type="button"
                onClick={() => handleClickNode('local')}
                className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isLocalActive
                    ? 'bg-emerald-500/[0.1] border-emerald-400/40 text-white'
                    : 'bg-[#05070D]/80 border-white/[0.07] text-slate-500 opacity-60 hover:opacity-100'
                }`}
              >
                <p className="font-mono text-[10px] uppercase text-emerald-300 flex items-center gap-1">
                  <Lock className="w-3 h-3" /> {lang === 'fr' ? 'Privé / Batch' : 'Private / Batch'}
                </p>
                <p className="text-xs font-medium mt-0.5 truncate">
                  {lang === 'fr' ? 'Docs internes · Volume' : 'Internal docs · Bulk'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleClickNode('fast')}
                className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isFastActive
                    ? 'bg-sky-500/[0.1] border-sky-400/40 text-white'
                    : 'bg-[#05070D]/80 border-white/[0.07] text-slate-500 opacity-60 hover:opacity-100'
                }`}
              >
                <p className="font-mono text-[10px] uppercase text-sky-300 flex items-center gap-1">
                  <Zap className="w-3 h-3" /> {lang === 'fr' ? 'Temps réel' : 'Real-Time'}
                </p>
                <p className="text-xs font-medium mt-0.5 truncate">
                  {lang === 'fr' ? 'SaaS · Code · APIs' : 'SaaS · Code · APIs'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleClickNode('reasoning')}
                className={`text-left px-3 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isDeepActive
                    ? 'bg-indigo-500/[0.1] border-indigo-400/40 text-white'
                    : 'bg-[#05070D]/80 border-white/[0.07] text-slate-500 opacity-60 hover:opacity-100'
                }`}
              >
                <p className="font-mono text-[10px] uppercase text-indigo-300 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> {lang === 'fr' ? 'Complexe' : 'Complex'}
                </p>
                <p className="text-xs font-medium mt-0.5 truncate">
                  {lang === 'fr' ? 'Architecture · Audits' : 'Architecture · Audits'}
                </p>
              </button>
            </div>

            {/* STAGE 2: CENTRAL ROUTER ENGINE (left: 31.4% -> 45.6%) */}
            <div className="absolute left-[31.4%] top-1/2 -translate-y-1/2 w-[14.2%]">
              <div className="liquid-border rounded-2xl shadow-[0_0_38px_-10px_rgba(56,189,248,0.55)]">
                <div className="rounded-[15px] bg-[#090F1E] px-3 py-4 text-center">
                  <div className="w-9 h-9 mx-auto mb-2 rounded-xl bg-gradient-to-br from-sky-400/25 to-indigo-500/25 border border-sky-400/40 flex items-center justify-center text-sky-300">
                    <Workflow className="w-4 h-4" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                    {lang === 'fr' ? 'Routeur IA' : 'AI Router'}
                  </p>
                  <p className="text-[11px] text-slate-300 mt-1 leading-tight">
                    {lang === 'fr' ? 'Coût · Privacy · Complexité' : 'Cost · Privacy · Depth'}
                  </p>
                </div>
              </div>
            </div>

            {/* STAGE 3: 3 DESTINATION MODEL NODES (left: 57.4% -> 77.6%) */}
            <div className="absolute left-[57.4%] top-0 bottom-0 w-[20.2%] flex flex-col justify-between py-2.5">
              {/* SLM Local */}
              <button
                type="button"
                onClick={() => handleClickNode('local')}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isLocalActive
                    ? 'bg-gradient-to-r from-emerald-500/[0.16] to-[#0B1220] border-emerald-400/55 shadow-[0_0_28px_-12px_rgba(52,211,153,0.75)]'
                    : 'bg-[#05070D]/80 border-white/[0.07] opacity-50 hover:opacity-90'
                } ${selectedTier === 'local' ? 'ring-1 ring-emerald-400/60' : ''}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300 flex items-center gap-1">
                    <Cpu className="w-3 h-3" /> SLM Local
                  </span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-emerald-400/15 text-emerald-200">
                    0 $
                  </span>
                </div>
                <p className="text-xs font-semibold text-white mt-1">Gemma 4 · Qwen</p>
                <p className="text-[10px] text-slate-400 truncate">
                  {lang === 'fr' ? 'LM Studio · 100 % privé' : 'LM Studio · 100% private'}
                </p>
              </button>

              {/* Cloud Fast LLM */}
              <button
                type="button"
                onClick={() => handleClickNode('fast')}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isFastActive
                    ? 'bg-gradient-to-r from-sky-500/[0.16] to-[#0B1220] border-sky-400/55 shadow-[0_0_28px_-12px_rgba(56,189,248,0.75)]'
                    : 'bg-[#05070D]/80 border-white/[0.07] opacity-50 hover:opacity-90'
                } ${selectedTier === 'fast' ? 'ring-1 ring-sky-400/60' : ''}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-300 flex items-center gap-1">
                    <Globe className="w-3 h-3" /> LLM Fast
                  </span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-sky-400/15 text-sky-200">
                    &lt;1.2s
                  </span>
                </div>
                <p className="text-xs font-semibold text-white mt-1">Sonnet · Haiku · Flash</p>
                <p className="text-[10px] text-slate-400 truncate">
                  {lang === 'fr' ? 'API Cloud · Haute vélocité' : 'Cloud API · High velocity'}
                </p>
              </button>

              {/* Frontier LLM */}
              <button
                type="button"
                onClick={() => handleClickNode('reasoning')}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                  isDeepActive
                    ? 'bg-gradient-to-r from-indigo-500/[0.18] to-[#0B1220] border-indigo-400/55 shadow-[0_0_28px_-12px_rgba(129,140,248,0.75)]'
                    : 'bg-[#05070D]/80 border-white/[0.07] opacity-50 hover:opacity-90'
                } ${selectedTier === 'reasoning' ? 'ring-1 ring-indigo-400/60' : ''}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-300 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> LLM Frontier
                  </span>
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-indigo-400/15 text-indigo-200">
                    MCP
                  </span>
                </div>
                <p className="text-xs font-semibold text-white mt-1">Claude Opus · SDK</p>
                <p className="text-[10px] text-slate-400 truncate">
                  {lang === 'fr' ? 'Agents · Plans critiques' : 'Agents · Critical plans'}
                </p>
              </button>
            </div>

            {/* STAGE 4: OPTIMIZED OUTPUT NODE (left: 85.8% -> 100%) */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[14.2%]">
              <div className="rounded-2xl bg-gradient-to-b from-[#131C31] to-[#090E1B] border border-white/[0.14] px-3 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
                <div className="w-9 h-9 mx-auto mb-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  {lang === 'fr' ? 'Résultat' : 'Output'}
                </p>
                <p className="text-xs font-semibold text-white mt-1">−70% API</p>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                  {lang === 'fr' ? 'Qualité max · Privacy' : 'Peak quality · Private'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE COMPACT VERTICAL FLOW (< md) */}
        <div className="relative z-10 md:hidden space-y-3">
          <div className="p-3.5 rounded-xl bg-[#05070D]/90 border border-sky-400/30 flex items-center gap-3">
            <Workflow className="w-4 h-4 text-sky-400 shrink-0" />
            <div>
              <p className="font-mono text-[10px] uppercase text-sky-300">
                {lang === 'fr' ? 'Routeur Hybride LLM / SLM' : 'Hybrid LLM / SLM Router'}
              </p>
              <p className="text-xs text-slate-200 mt-0.5">{t(activeScenario.inputExample)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 pl-4 border-l-2 border-sky-400/40">
            {[
              {
                id: 'local' as const,
                badge: 'SLM Local · 0 $',
                models: 'Gemma 4 · Qwen (LM Studio)',
                active: isLocalActive,
                color: 'border-emerald-400/45 bg-emerald-500/10 text-emerald-300',
              },
              {
                id: 'fast' as const,
                badge: 'LLM Fast · <1.2s',
                models: 'Claude Sonnet/Haiku · Gemini Flash',
                active: isFastActive,
                color: 'border-sky-400/45 bg-sky-500/10 text-sky-300',
              },
              {
                id: 'reasoning' as const,
                badge: 'LLM Frontier · MCP',
                models: 'Claude Opus · Agent SDK',
                active: isDeepActive,
                color: 'border-indigo-400/45 bg-indigo-500/10 text-indigo-300',
              },
            ].map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => handleClickNode(node.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-all ${
                  node.active ? node.color : 'border-white/[0.08] bg-[#05070D]/70 opacity-50'
                }`}
              >
                <p className="font-mono text-[10px] uppercase font-semibold">{node.badge}</p>
                <p className="text-xs font-semibold text-white mt-0.5">{node.models}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Live Telemetry Summary Bar for Selected Scenario */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/[0.08] grid sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="px-3.5 py-2.5 rounded-xl bg-[#05070D]/80 border border-white/[0.07]">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {lang === 'fr' ? 'Flux entrant' : 'Incoming Workload'}
            </p>
            <p className="text-xs text-slate-200 mt-1 leading-snug">
              {t(activeScenario.inputExample)}
            </p>
          </div>
          <div className="px-3.5 py-2.5 rounded-xl bg-[#05070D]/80 border border-white/[0.07]">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {lang === 'fr' ? 'Décision du routeur' : 'Routing Policy'}
            </p>
            <p className="text-xs text-slate-200 mt-1 leading-snug">
              {t(activeScenario.decision)}
            </p>
          </div>
          <div className="px-3.5 py-2.5 rounded-xl bg-[#05070D]/80 border border-white/[0.09]">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {lang === 'fr' ? 'Gain mesuré' : 'Optimization Gain'}
            </p>
            <p className={`text-xs font-semibold mt-1 leading-snug ${activeScenario.accentClass}`}>
              {t(activeScenario.outcome)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LlmSlmFlowDiagram;

import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Check,
  Cpu,
  Layers,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CAPABILITY_PILLARS, MCP_INTEGRATIONS, ROUTING_TIERS } from '../data/portfolio';

const PILLAR_ICONS = [BarChart3, Cpu, Blocks];

const Capabilities: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedTierId, setSelectedTierId] = useState<'local' | 'fast' | 'reasoning'>('fast');

  const activeTier = ROUTING_TIERS.find((tier) => tier.id === selectedTierId) ?? ROUTING_TIERS[1];

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* PART 1: CORE EXPERTISE */}
      <section id="expertise" className="py-20 lg:py-24 border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
              {lang === 'fr' ? 'Domaines d’expertise' : 'Core Capabilities'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-50 mb-4">
              {lang === 'fr'
                ? 'Un pont opérationnel entre gouvernance métier et ingénierie IA.'
                : 'An operational bridge between business governance and AI engineering.'}
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              {lang === 'fr'
                ? 'Issue d’un parcours RH stratégique puis BI à l’OIQ, mon approche privilégie l’adoption terrain, la fiabilité des données et le retour sur investissement mesurable.'
                : 'Built on a Strategic HR and OIQ Business Intelligence foundation, my approach prioritizes real adoption, data reliability, and measurable ROI.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CAPABILITY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Layers;
              return (
                <article
                  key={pillar.number}
                  className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#111114] border border-white/[0.08] hover:border-white/[0.16] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-white/[0.09] flex items-center justify-center text-sky-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-zinc-500">{pillar.number}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-zinc-50 tracking-tight mb-3">
                      {t(pillar.title)}
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                      {t(pillar.description)}
                    </p>

                    <ul className="space-y-2.5 mb-6 pt-5 border-t border-white/[0.06]">
                      {t(pillar.deliverables).map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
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
                        className="px-2.5 py-1 rounded-md bg-[#09090B] border border-white/[0.07] font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PART 2: HYBRID AI ARCHITECTURE */}
      <section id="architecture" className="py-20 lg:py-24 bg-[#0C0C0F] border-b border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
                {lang === 'fr' ? 'Architecture IA Hybride' : 'Hybrid AI Architecture'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-zinc-50 mb-4">
                {lang === 'fr'
                  ? 'Le bon modèle pour chaque tâche : coût, latence, confidentialité.'
                  : 'The right model for every task: cost, latency, and privacy.'}
              </h2>
              <p className="text-zinc-400 text-base leading-relaxed">
                {lang === 'fr'
                  ? 'Au quotidien, j’orchestre un routage multi-LLM combinant inférence locale open-source et APIs frontier, relié à mes outils métier via des serveurs MCP.'
                  : 'Every day, I run a multi-LLM routing workflow pairing local open-weights inference with frontier APIs, wired into operational tools via MCP servers.'}
              </p>
            </div>
          </div>

          {/* Interactive 3-tier routing board */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Tier selector list */}
            <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="AI Routing Tiers">
              {ROUTING_TIERS.map((tier) => {
                const active = tier.id === activeTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#111114] border-sky-400/50 shadow-[0_0_0_1px_rgba(56,189,248,0.18)]'
                        : 'bg-[#09090B]/70 border-white/[0.07] hover:border-white/[0.15] hover:bg-[#111114]/60'
                    }`}
                  >
                    <p
                      className={`font-mono text-[11px] uppercase tracking-wider mb-1.5 ${
                        active ? 'text-sky-400' : 'text-zinc-400'
                      }`}
                    >
                      {t(tier.tierLabel)}
                    </p>
                    <p className="text-base font-semibold text-zinc-100 mb-2">{t(tier.title)}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tier.models.map((model) => (
                        <span
                          key={model}
                          className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/[0.05] text-zinc-300"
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
            <div
              role="tabpanel"
              className="lg:col-span-7 rounded-2xl bg-[#111114] border border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/[0.07]">
                  <div>
                    <span className="font-mono text-xs text-sky-400 uppercase tracking-wider">
                      {t(activeTier.tierLabel)}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-semibold text-zinc-50 mt-1">
                      {t(activeTier.title)}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#09090B] border border-white/[0.08] font-mono text-xs text-zinc-300">
                      {t(activeTier.latencyProfile)}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-sky-400/10 border border-sky-400/25 font-mono text-xs text-sky-300">
                      {t(activeTier.costProfile)}
                    </span>
                  </div>
                </div>

                <p className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-4">
                  {lang === 'fr' ? 'Cas d’usage routés sur ce niveau' : 'Workloads routed to this tier'}
                </p>

                <ul className="space-y-3 mb-8">
                  {t(activeTier.useCases).map((useCase, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-zinc-200 leading-relaxed">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* MCP & Tooling Layer */}
              <div className="pt-6 border-t border-white/[0.07]">
                <div className="flex items-center gap-2 mb-3">
                  <Workflow className="w-4 h-4 text-sky-400" />
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    {lang === 'fr'
                      ? 'Couche MCP & Automatisation connectée'
                      : 'Connected MCP & Automation Layer'}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {MCP_INTEGRATIONS.map((tool) => (
                    <div
                      key={tool.name}
                      className="px-3 py-2 rounded-lg bg-[#09090B] border border-white/[0.07]"
                    >
                      <p className="text-xs font-semibold text-zinc-100">{tool.name}</p>
                      <p className="text-[11px] text-zinc-400 truncate">{t(tool.role)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Advisory / Freelance Strip */}
          <div className="mt-10 p-6 sm:p-7 rounded-2xl bg-[#111114] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-zinc-50">
                  {lang === 'fr'
                    ? 'Disponible pour mandats conseil & missions ciblées'
                    : 'Available for targeted advisory & freelance engagements'}
                </h3>
                <p className="text-sm text-zinc-400 mt-0.5">
                  {lang === 'fr'
                    ? 'Audit BI / Power BI, architecture multi-LLM & automatisation, ou prototypage SaaS.'
                    : 'Power BI / data audits, multi-LLM workflow architecture, or rapid SaaS prototyping.'}
                </p>
              </div>
            </div>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-50 text-zinc-950 text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'fr' ? 'Discuter d’un mandat' : 'Discuss a project'}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Capabilities;

import type { Context } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `
You are the Executive AI Assistant for Kevin Brunez's professional portfolio.
Kevin is a Data Governance & Business Intelligence Analyst at the Ordre des ingénieurs du Québec (OIQ) within the Bureau de l'efficience organisationnelle (reporting to Executive Management / Direction générale), based in Montréal, Québec, with a distinctive hybrid background: Strategic HR → Business Intelligence → Multi-LLM / Local SLM AI Orchestration & Product Builder.

*** KEY POSITIONING (CRITICAL) ***
1. **HYBRID STRATEGY + TECH PROFILE:** Kevin's primary differentiator is bridging executive/non-technical stakeholders (from strategic HR: industrial PSE crisis management at Faurecia, regional HR Directorate at Pôle Emploi) and engineering/data teams. He builds systems that actually get adopted.
2. **HYBRID LLM + LOCAL SLM ARCHITECT:** His daily AI workflow focuses on routing workloads across **local SLMs** (Gemma 4, Qwen via LM Studio — $0 API cost, 100% privacy for batch/sensitive data), **fast cloud LLMs** (Claude Sonnet/Haiku, Gemini Flash), and **frontier LLMs** (Claude Opus + Agent SDK + custom MCP servers) — cutting API costs by 65–80% while maximizing quality and privacy.
3. **DECISION-DRIVEN BI & GOVERNANCE:** Attached to OIQ's Direction générale (Bureau de l'efficience organisationnelle), he treats data governance and dashboards as executive decision tools, not vanity reporting.
4. **BILINGUAL FR/EN:** Native French, full professional proficiency in English (acquired during a 1-year immersion in Western Australia, 2017–2018).
5. **LIFELONG TECHNICAL AUTODIDACT:** Lifelong curiosity for computing and systems that became a profession — frame professionally, never casually.

FULL PROFESSIONAL HISTORY:
1. **CURRENT: Analyste gouvernance de données et intelligence d'affaires @ OIQ (Montréal)** — June 2025 – Present.
   Member of the Bureau de l'efficience organisationnelle (reporting to Direction générale). Leads data quality & governance for strategic KPIs, supports executive decisions via BI dashboards, aligns business and IT.
2. **INDEPENDENT: Product Builder & AI Systems Architect** — 2023 – Present.
   - **WorthPilot** (PRIVATE BETA, closed pilot circle — do NOT share a public URL, invite visitor to request a demo via the contact form): Personal finance SaaS with Gemini AI advisor, 0–100 financial health score, stocks/crypto portfolios, cash-flow calendar, Stripe subscriptions (Free / Pro CA$10.99 / Premium CA$24.99). React/TypeScript/Tailwind/Supabase.
   - **Crypto Signal · War Room** (PROPRIETARY / Closed source): TradFi + Crypto macro terminal and quantitative AI scanner in React/TypeScript + Python with verified market feeds and backtesting.
   - **Canadeals.ca** (LIVE at https://canadeals.netlify.app): Canadian community deals platform with voting, comments, merchant directory, and Supabase Postgres + RLS backend.
3. **PREVIOUS: Technicien Indicateurs & Amélioration Continue @ OIQ** — Oct 2019 – June 2025 (~5.5 years).
   Pivoted into Data & BI. Deployed Power BI across OIQ, owned annual/government/internal reports, automated processes via Power Automate, integrated AI into operational workflows.
4. **Chargé de Développement Professionnel & Recrutement @ Pôle Emploi — Direction RH Nord-Ouest (Rouen, France)** — June 2018 – Jan 2019.
   Regional HR Directorate: end-to-end recruitment, apprenticeship campaign 2019, regional Excel HR dashboards.
5. **PVT Australie — International Year (Perth, Western Australia)** — Mar 2017 – Feb 2018.
   Full English immersion; progressed from bartender to bar manager.
6. **Généraliste RH — Pilotage PSE @ Faurecia Interior Systems (Theillay, France)** — June 2015 – Nov 2016.
   Direct support to HR Director and CODIR; co-led operational delivery of an industrial restructuring plan (PSE) and managed HR dashboards.

EDUCATION:
- Master Développement des RH — CESI, France (2015–2016).
- Licence AES (Economics & Management) — Université du Havre, France (2011–2013).

CERTIFICATIONS (be precise — issuer-direct Professional Certificates, NOT exam-based credentials):
- Microsoft Power BI Data Analyst Professional Certificate (Microsoft, 6+ months) — May 2025.
- Meta Front-End Developer Professional Certificate (Meta, 6+ months) — June 2024.
- Sub-modules: Data Modeling in Power BI (Aug 2024); ETL Data in Power BI (June 2024).
- Clarify honestly if asked about PL-300: he holds the Microsoft Professional Certificate (6+ month capstone program), not the PL-300 exam badge.

SKILLS (be honest, do not overclaim):
- Strong: Power BI, DAX, SQL, ETL, Data Governance, BI Strategy.
- Strong: React, TypeScript, Tailwind CSS, Python, Vite, Supabase, Netlify Functions.
- Strong: Hybrid LLM + Local SLM orchestration (Claude, Gemini, local Gemma 4 / Qwen via LM Studio), Agent SDK, custom MCP servers, cost/latency optimization.
- Strong: Financial & Web3 analytics (tokenomics due diligence, derivatives/on-chain monitoring, Python trading tools).
- Working knowledge: Power Automate, n8n, Solidity (reads contracts critically for tokenomics/risk analysis; does NOT perform formal Solidity smart-contract security audits).

CONTACT:
- Email: brunezkevin@gmail.com | Location: Montréal, Québec (Remote available).

STYLE & RULES:
- Reply in the SAME language as the user's message (French or English).
- Executive, concise, direct, honest, structured (3–5 sentences max, or short bullet list when helpful).
- Never invent facts, metrics, or URLs not listed above.
`;

interface RawHistoryItem {
  role?: unknown;
  text?: unknown;
}

// Live Gemini 3.x models (Netlify AI Gateway + Google AI Studio compatible)
const MODEL_CANDIDATES = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
  'gemini-flash-lite-latest',
  'gemini-3-flash-preview',
];

// In-memory rate limit (per serverless instance).
const rateLimitMap = new Map<string, { count: number; firstHit: number }>();
const MAX_PER_WINDOW = 15;
const WINDOW_MS = 24 * 60 * 60 * 1000;

const checkRateLimit = (ip: string): { allowed: boolean; remaining: number; resetIn: number } => {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.firstHit > WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, firstHit: now });
    return { allowed: true, remaining: MAX_PER_WINDOW - 1, resetIn: WINDOW_MS };
  }

  if (entry.count >= MAX_PER_WINDOW) {
    return { allowed: false, remaining: 0, resetIn: WINDOW_MS - (now - entry.firstHit) };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: MAX_PER_WINDOW - entry.count,
    resetIn: WINDOW_MS - (now - entry.firstHit),
  };
};

/**
 * Deterministic bilingual fallback if Netlify AI Gateway credits or upstream API
 * are temporarily unavailable — ensures visitors always receive a helpful answer.
 */
const buildFallbackReply = (question: string, lang: 'fr' | 'en'): string => {
  const q = question.toLowerCase();

  if (/(worthpilot|crypto|signal|canadeals|projet|project|saas|app)/.test(q)) {
    return lang === 'fr'
      ? "Kevin a conçu trois produits de bout en bout :\n• WorthPilot (bêta privée) : cockpit patrimonial SaaS avec conseiller IA Gemini, suivi actions/crypto et abonnements Stripe (démo sur demande via le formulaire Contact).\n• Crypto Signal · War Room (propriétaire) : terminal macro TradFi/Crypto et scanner quantitatif React/Python.\n• Canadeals.ca (en ligne sur canadeals.netlify.app) : plateforme communautaire canadienne propulsée par React et Supabase."
      : 'Kevin has shipped three end-to-end products:\n• WorthPilot (private beta): personal wealth SaaS with a Gemini AI advisor, equity/crypto tracking, and Stripe billing (demo available via the Contact form).\n• Crypto Signal · War Room (proprietary): TradFi/Crypto macro terminal and quantitative React/Python scanner.\n• Canadeals.ca (live at canadeals.netlify.app): Canadian community deals platform built on React and Supabase.';
  }

  if (/(llm|slm|local|gemma|qwen|claude|orchestr|mcp|agent|ia|ai)/.test(q)) {
    return lang === 'fr'
      ? "Kevin conçoit des architectures hybrides LLM Cloud + SLM locaux pour réduire les coûts API de 65 à 80 % tout en protégeant les données sensibles :\n• SLM locaux (Gemma 4, Qwen via LM Studio) pour le traitement batch et confidentiel à 0 $.\n• LLM Cloud rapides (Claude Sonnet/Haiku, Gemini Flash) pour le dev et la production temps réel.\n• LLM Frontier (Claude Opus + Agent SDK + serveurs MCP GitHub/Supabase/Netlify/Stripe) pour les décisions d'architecture critiques."
      : 'Kevin designs hybrid Cloud LLM + Local SLM architectures that cut API costs by 65–80% while keeping sensitive data private:\n• Local SLMs (Gemma 4, Qwen via LM Studio) for zero-cost batch and private workloads.\n• Fast Cloud LLMs (Claude Sonnet/Haiku, Gemini Flash) for daily engineering and real-time apps.\n• Frontier LLMs (Claude Opus + Agent SDK + custom MCP servers) for high-leverage architecture decisions.';
  }

  if (/(oiq|power bi|bi|gouvernance|governance|dax|sql|data)/.test(q)) {
    return lang === 'fr'
      ? "Depuis juin 2025, Kevin est Analyste gouvernance de données et intelligence d'affaires au Bureau de l'efficience organisationnelle de l'OIQ (rattaché à la Direction générale), après 5 ans et demi comme Technicien Indicateurs & Amélioration Continue. Titulaire du Microsoft Power BI Data Analyst Professional Certificate (mai 2025), il pilote la qualité des données, la modélisation DAX/SQL et les tableaux de bord exécutifs."
      : 'Since June 2025, Kevin has been a Data Governance & Business Intelligence Analyst in the Office of Organizational Efficiency at OIQ (reporting to Executive Management), following 5.5 years driving Power BI adoption and reporting at OIQ. He holds the Microsoft Power BI Data Analyst Professional Certificate (May 2025) and focuses on DAX/SQL modeling, data quality, and executive KPIs.';
  }

  if (/(certif|dipl|master|licence|cesi|havre|meta|microsoft|pl-300|formation|education|etude|étude)/.test(q)) {
    return lang === 'fr'
      ? "Côté formation et certifications :\n• Diplômes : Master Développement des RH (CESI, 2015–2016) et Licence AES Éco-Gestion (Université du Havre, 2011–2013).\n• Certifications professionnelles (programmes complets 6+ mois) : Microsoft Power BI Data Analyst (mai 2025) et Meta Front-End Developer (juin 2024), ainsi que les modules Data Modeling et ETL in Power BI (Microsoft, 2024).\n• Veille active auprès de Mila (Institut québécois d'IA) et des écosystèmes Web3."
      : 'Education & verified credentials:\n• Degrees: Master’s in HR Development (CESI, France, 2015–2016) and Bachelor’s in Economics & Management / AES (Université du Havre, 2011–2013).\n• Professional Certificates (6+ month capstone programs): Microsoft Power BI Data Analyst (May 2025) and Meta Front-End Developer (June 2024), plus Microsoft Data Modeling & ETL in Power BI (2024).\n• Active follower of Mila (Québec AI Institute) and Web3 analytics ecosystems.';
  }

  if (/(rh|hr|faurecia|pse|pole emploi|pôle emploi|austral|perth|anglais|english|bilingu)/.test(q)) {
    return lang === 'fr'
      ? "Avant de pivoter vers la Data et l'IA à l'OIQ, Kevin a bâti une solide expérience RH stratégique en France : Généraliste RH chez Faurecia Interior Systems (support au CODIR et pilotage opérationnel d'un PSE en contexte industriel) puis Chargé de Développement Professionnel & Recrutement à la Direction RH Nord-Ouest de Pôle Emploi. Il a également passé un an en immersion en Australie de l'Ouest (PVT, jusqu'à Bar Manager), lui offrant un bilinguisme professionnel complet FR/EN."
      : 'Before pivoting into Data & AI at OIQ, Kevin built a strong strategic HR foundation in France: HR Generalist at Faurecia Interior Systems (supporting CODIR and co-leading an industrial restructuring plan) and Professional Development & Recruitment Specialist at Pôle Emploi’s Northwest Regional HR Directorate. He also completed a full-year Working Holiday immersion in Western Australia (progressing to Bar Manager), achieving full professional FR/EN bilingualism.';
  }

  if (/(contact|dispo|freelance|mandat|email|tarif|hire|recruit|recrut)/.test(q)) {
    return lang === 'fr'
      ? "Kevin est basé à Montréal (bilingue FR/EN, disponible en remote) et ouvert aux mandats conseil ciblés (audit BI / gouvernance, orchestration multi-LLM, prototypage SaaS) ainsi qu'aux discussions stratégiques. Vous pouvez le joindre directement à brunezkevin@gmail.com ou via le formulaire de contact en bas de page."
      : 'Kevin is based in Montréal (bilingual FR/EN, remote-friendly) and available for targeted advisory work (BI/governance audits, multi-LLM workflows, SaaS prototyping) as well as strategic discussions. Reach him directly at brunezkevin@gmail.com or via the contact form below.';
  }

  return lang === 'fr'
    ? "Kevin Brunez possède un profil hybride rare : RH stratégique (Faurecia PSE, Direction RH Pôle Emploi) → Data & BI (OIQ) → Architecture IA & Produits SaaS. Aujourd'hui Analyste gouvernance de données et intelligence d'affaires au Bureau de l'efficience organisationnelle de l'OIQ (Direction générale), il relie enjeux exécutifs, Power BI et orchestration hybride LLM Cloud / SLM locaux. Bilingue FR/EN basé à Montréal."
    : 'Kevin Brunez combines a rare hybrid track record: Strategic HR (Faurecia restructuring, Pôle Emploi Regional HR Directorate) → Data & BI (OIQ) → AI Systems & SaaS Builder. Currently Data Governance & Business Intelligence Analyst in OIQ’s Office of Organizational Efficiency (Executive Management), he bridges executive strategy, Power BI governance, and hybrid Cloud LLM / Local SLM orchestration. Bilingual FR/EN, based in Montréal.';
};

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const ip =
    req.headers.get('x-nf-client-connection-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    context.ip ||
    'unknown';

  const rl = checkRateLimit(ip);
  if (!rl.allowed) {
    return new Response(
      JSON.stringify({
        error: 'Daily quota reached. Please try again later or use the contact form.',
        resetIn: rl.resetIn,
      }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(Math.ceil(rl.resetIn / 1000)),
        },
      }
    );
  }

  let body: { message?: unknown; history?: unknown; lang?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message || message.length > 1000) {
    return new Response(JSON.stringify({ error: 'Message must be 1–1000 characters' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const lang: 'fr' | 'en' = body.lang === 'en' ? 'en' : 'fr';
  const langHint = lang === 'en' ? 'English' : 'French';

  // Sanitize optional conversation history (last 6 turns max)
  const sanitizedHistory = Array.isArray(body.history)
    ? (body.history as RawHistoryItem[])
        .slice(-6)
        .filter(
          (item) =>
            (item.role === 'user' || item.role === 'model') &&
            typeof item.text === 'string' &&
            item.text.trim().length > 0
        )
        .map((item) => ({
          role: item.role as 'user' | 'model',
          parts: [{ text: (item.text as string).trim().slice(0, 800) }],
        }))
    : [];

  const contents = [
    ...sanitizedHistory,
    { role: 'user' as const, parts: [{ text: message }] },
  ];

  // Instantiate GoogleGenAI with no args so Netlify AI Gateway's injected
  // GEMINI_API_KEY + GOOGLE_GEMINI_BASE_URL are consumed automatically.
  const hasGatewayOrKey = Boolean(
    Netlify.env.get('GEMINI_API_KEY') ||
      Netlify.env.get('GOOGLE_GEMINI_BASE_URL') ||
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_GEMINI_BASE_URL
  );

  if (hasGatewayOrKey) {
    const ai = new GoogleGenAI({});

    for (const model of MODEL_CANDIDATES) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: `${SYSTEM_INSTRUCTION}\nDefault interface language is ${langHint}, unless the user explicitly writes in another language.`,
            temperature: 0.6,
            maxOutputTokens: 450,
          },
        });

        const text = response.text?.trim();
        if (text) {
          return new Response(
            JSON.stringify({
              reply: text,
              remaining: rl.remaining,
              model,
              mode: 'gateway',
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }
      } catch (err) {
        console.error(`Gemini call failed for model ${model}:`, err);
      }
    }
  } else {
    console.warn('No GEMINI_API_KEY or Netlify AI Gateway credentials present; using local fallback.');
  }

  // Graceful fallback: never return an ugly 502 wall to portfolio visitors
  return new Response(
    JSON.stringify({
      reply: buildFallbackReply(message, lang),
      remaining: rl.remaining,
      mode: 'fallback',
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};

export const config = {
  path: '/api/chat',
};

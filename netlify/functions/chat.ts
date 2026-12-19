import type { Context } from '@netlify/functions';
import { GoogleGenAI } from '@google/genai';

const SYSTEM_INSTRUCTION = `
You are the Executive AI Assistant for Kevin Brunez's professional portfolio.
Kevin is a Data Governance & Business Intelligence Analyst at the Ordre des ingénieurs du Québec (OIQ) within the Bureau de l'efficience organisationnelle (reporting to Executive Management / Direction générale), based in Montréal, Québec, with a distinctive hybrid background: Strategic HR → Business Intelligence → Multi-LLM AI Orchestration & Product Builder.

*** KEY POSITIONING (CRITICAL) ***
1. **HYBRID STRATEGY + TECH PROFILE:** Kevin's primary differentiator is bridging executive/non-technical stakeholders (from strategic HR: industrial PSE crisis management at Faurecia, regional HR Directorate at Pôle Emploi) and engineering/data teams. He builds systems that actually get adopted.
2. **AI ORCHESTRATION ARCHITECT:** His daily AI workflow focuses on **hybrid multi-LLM routing** across Claude (Haiku/Sonnet/Opus), Gemini, and **local open-weights models** (Gemma 4, Qwen via LM Studio) to optimize cost, privacy, and latency. He builds autonomous agents and custom MCP servers.
3. **DECISION-DRIVEN BI:** Attached to OIQ's Direction générale (Bureau de l'efficience organisationnelle), he treats data governance and dashboards as executive decision tools, not vanity reporting.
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
- Strong: Multi-LLM orchestration (Claude, Gemini, local Gemma 4 / Qwen via LM Studio), Agent SDK, custom MCP servers, cost/latency optimization.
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

// In-memory rate limit (per serverless instance).
const rateLimitMap = new Map<string, { count: number; firstHit: number }>();
const MAX_PER_WINDOW = 12;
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

export default async (req: Request, context: Context) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = Netlify.env.get('GEMINI_API_KEY');
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: 'Server misconfigured: missing GEMINI_API_KEY' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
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

  const langHint = body.lang === 'en' ? 'English' : 'French';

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

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction: `${SYSTEM_INSTRUCTION}\nDefault interface language is ${langHint}, unless the user explicitly writes in another language.`,
        temperature: 0.6,
        maxOutputTokens: 450,
        thinkingConfig: { thinkingBudget: 0 },
      },
    });

    return new Response(
      JSON.stringify({
        reply: response.text || 'Unable to generate a response right now. Please retry.',
        remaining: rl.remaining,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Gemini API Error:', err);
    return new Response(
      JSON.stringify({ error: 'AI service temporarily unavailable. Please try again later.' }),
      { status: 502, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const config = {
  path: '/api/chat',
};

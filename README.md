# Kevin Brunez — Portfolio Professionnel (v2)

> **Analyste gouvernance de données et intelligence d'affaires (OIQ · Bureau de l'efficience organisationnelle, Direction générale) · Architecte Systèmes IA · Montréal**

Portfolio bilingue **FR / EN** conçu avec une direction artistique *Executive Dark* minimaliste, compilé avec Vite 6 + Tailwind CSS v4 et déployé sur Netlify.

## Points clés

- **Identité sobre & executive** — palette graphite haute lisibilité (WCAG AA/AAA), typographie `Inter` + `JetBrains Mono` (Bunny Fonts UE), respect de `prefers-reduced-motion`.
- **Vrai bilinguisme FR / EN** — bascule instantanée sur tout le site, les études de cas, le CV imprimable, le formulaire, les mentions légales et l'assistant IA.
- **Études de cas structurées** — *Problème → Architecture → Résultat*, galerie clavier (`←` / `→` / `Escape`) et flux « Demander une démo » pré-rempli.
- **Architecture IA hybride interactive** — démonstration du routage multi-LLM Cloud + Local (Claude, Gemini, Gemma 4, Qwen) et couche MCP.
- **CV exécutif imprimable / export PDF** — vue dédiée `@media print` directement depuis la barre de navigation.
- **Assistant IA sécurisé (`/api/chat`)** — propulsé par **Netlify AI Gateway** (Gemini côté serveur, zéro clé API externe à gérer), historique multi-tours, prompts suggérés, fallback résilient et rate-limit serveur.
- **Sécurité & conformité Loi 25 / RGPD** — CSP stricte sans `'unsafe-eval'` ni CDN Tailwind, HSTS, formulaire Netlify Forms + honeypot, zéro cookie de tracking.

## Ajouter votre photo professionnelle

Par défaut, le Hero affiche un monogramme typographique sobre (`KB`). Pour intégrer votre photo pro :

1. Déposez votre photo dans `public/profile-pro.jpg`.
2. Dans `data/portfolio.ts`, définissez :
   ```ts
   export const PROFILE_PHOTO_URL: string | null = '/profile-pro.jpg';
   ```

## Stack technique

- **Frontend** : React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React.
- **Backend / Serverless** : Netlify Functions (`netlify/functions/chat.ts`) + `@google/genai`.
- **Hébergement** : Netlify (avec Deploy Previews automatiques par branche GitHub).

## Démarrage local

```bash
npm install

# Copier .env.example en .env et renseigner GEMINI_API_KEY pour le chatbot
cp .env.example .env

# Dev frontend rapide
npm run dev:vite

# Dev complet avec Netlify Functions (/api/chat)
npm run dev

# Vérification TypeScript + Build production
npx tsc --noEmit
npm run build
```

## Variables d'environnement

En production sur Netlify, **Netlify AI Gateway** injecte automatiquement `GEMINI_API_KEY` et `GOOGLE_GEMINI_BASE_URL` au runtime (aucune clé API externe requise). Pour un usage hors Netlify AI Gateway, définissez `GEMINI_API_KEY` côté serveur uniquement.

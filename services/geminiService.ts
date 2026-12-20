import { Language } from '../types';

export interface HistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface ChatResponse {
  reply: string;
  remaining?: number;
  model?: string;
  mode?: 'gateway' | 'fallback';
  error?: string;
  resetIn?: number;
}

// Calls the Netlify serverless function at /api/chat powered by Netlify AI Gateway.
export const sendMessageToGemini = async (
  message: string,
  history: HistoryTurn[] = [],
  lang: Language = 'fr'
): Promise<ChatResponse> => {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        history: history.slice(-6),
        lang,
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        reply:
          data.error ||
          (lang === 'fr'
            ? 'Le service IA est temporairement indisponible. Utilisez le formulaire de contact.'
            : 'AI service is temporarily unavailable. Please use the contact form.'),
        error: data.error,
        resetIn: data.resetIn,
      };
    }

    return {
      reply:
        data.reply ||
        (lang === 'fr' ? 'Aucune réponse reçue.' : 'No response received.'),
      remaining: data.remaining,
      model: data.model,
      mode: data.mode,
    };
  } catch (err) {
    console.error('Chat fetch error:', err);
    return {
      reply:
        lang === 'fr'
          ? 'Erreur réseau. Veuillez réessayer dans un instant.'
          : 'Network error. Please retry in a moment.',
      error: 'network',
    };
  }
};

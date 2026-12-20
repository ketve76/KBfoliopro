import React, { useState, useRef, useEffect } from 'react';
import {
  AlertTriangle,
  Loader2,
  Lock,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { AI_QUICK_PROMPTS } from '../data/portfolio';

const AI_CONSENT_KEY = 'kb_ai_chat_consent_v1';

interface AIChatProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const getGreeting = (lang: 'fr' | 'en'): ChatMessage => ({
  role: 'model',
  text:
    lang === 'fr'
      ? "Bonjour. Je suis l’assistant IA de Kevin Brunez. Posez-moi une question sur son rôle à l’OIQ, son architecture multi-LLM, ses projets SaaS ou sa disponibilité."
      : "Hello. I’m Kevin Brunez’s AI assistant. Ask me about his Data & BI role at OIQ, his hybrid multi-LLM setup, his SaaS products, or advisory availability.",
  timestamp: new Date(),
});

const AIChat: React.FC<AIChatProps> = ({ isOpen, onOpenChange }) => {
  const { lang, t } = useLanguage();
  const [hasConsent, setHasConsent] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getGreeting(lang)]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [activeModel, setActiveModel] = useState<string | null>(null);
  const [isLimitReached, setIsLimitReached] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHasConsent(localStorage.getItem(AI_CONSENT_KEY) === 'granted');
  }, []);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].role === 'model' ? [getGreeting(lang)] : prev
    );
  }, [lang]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const acceptConsent = () => {
    localStorage.setItem(AI_CONSENT_KEY, 'granted');
    setHasConsent(true);
  };

  const resetConversation = () => {
    setMessages([getGreeting(lang)]);
    setInputText('');
  };

  const submitMessage = async (text: string) => {
    const cleaned = text.trim();
    if (!cleaned || isLoading || isLimitReached) return;

    const historyForApi = messages
      .slice(1)
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    const userMsg: ChatMessage = { role: 'user', text: cleaned, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const { reply, remaining: rem, model, mode, error, resetIn } = await sendMessageToGemini(
        cleaned,
        historyForApi,
        lang
      );
      setMessages((prev) => [...prev, { role: 'model', text: reply, timestamp: new Date() }]);
      if (typeof rem === 'number') setRemaining(rem);
      if (model) setActiveModel(model);
      else if (mode === 'fallback') setActiveModel(lang === 'fr' ? 'Synthèse directe' : 'Direct brief');
      if (error && resetIn) setIsLimitReached(true);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text:
            lang === 'fr'
              ? 'Impossible de joindre le service IA pour le moment.'
              : 'Unable to reach the AI service right now.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitMessage(inputText);
    }
  };

  const quickPrompts = t(AI_QUICK_PROMPTS);
  const showQuickPrompts = hasConsent && messages.length === 1 && !isLoading && !isLimitReached;

  return (
    <div className="no-print fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {!isOpen && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label={lang === 'fr' ? 'Ouvrir l’assistant IA de Kevin' : 'Open Kevin’s AI assistant'}
          className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0D1322]/95 backdrop-blur-xl text-white border border-sky-400/35 hover:border-sky-400/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_14px_34px_rgba(0,0,0,0.7),0_0_24px_-8px_rgba(56,189,248,0.5)] transition-all cursor-pointer"
        >
          <span className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-400/25 to-indigo-500/25 border border-sky-400/40 flex items-center justify-center text-sky-300">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <span className="text-sm font-medium pr-0.5">
            {lang === 'fr' ? 'Assistant IA' : 'AI Assistant'}
          </span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label={lang === 'fr' ? 'Assistant IA de Kevin Brunez' : 'Kevin Brunez AI Assistant'}
          className="w-[calc(100vw-2.5rem)] sm:w-[400px] h-[520px] max-h-[82vh] bg-[#0D121F] border border-white/[0.13] rounded-2xl shadow-[0_28px_70px_-16px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden animate-modal-in"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#090D16] border-b border-white/[0.08] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                  isLimitReached
                    ? 'bg-red-500/10 border-red-500/30 text-red-400'
                    : 'bg-sky-400/12 border-sky-400/35 text-sky-300'
                }`}
              >
                {isLimitReached ? <AlertTriangle size={15} /> : <Sparkles size={15} />}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white leading-tight">
                  {lang === 'fr' ? 'Assistant IA · Kevin Brunez' : 'AI Assistant · Kevin Brunez'}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className={`text-[11px] font-mono inline-flex items-center gap-1 ${
                      isLimitReached ? 'text-red-400' : 'text-emerald-400'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isLimitReached ? 'bg-red-400' : 'bg-emerald-400'
                      }`}
                    />
                    {isLimitReached
                      ? lang === 'fr'
                        ? 'Quota atteint'
                        : 'Quota reached'
                      : activeModel ?? 'Netlify AI · Gemini'}
                  </span>
                  {remaining !== null && (
                    <span className="text-[10px] text-slate-400 font-mono px-1.5 py-0.5 rounded bg-white/[0.06]">
                      {remaining} {lang === 'fr' ? 'restants' : 'left'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {hasConsent && messages.length > 1 && (
                <button
                  type="button"
                  onClick={resetConversation}
                  aria-label={lang === 'fr' ? 'Réinitialiser la conversation' : 'Reset conversation'}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} />
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label={lang === 'fr' ? 'Fermer l’assistant IA' : 'Close AI assistant'}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {!hasConsent ? (
            <div className="flex-1 overflow-y-auto p-6 bg-[#05070D] flex flex-col items-center justify-center text-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-sky-400/12 border border-sky-400/30 flex items-center justify-center text-sky-300">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <h4 className="text-base font-semibold text-white">
                {lang === 'fr' ? 'Confidentialité avant de discuter' : 'Privacy Notice Before Chatting'}
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                {lang === 'fr' ? (
                  <>
                    Vos messages sont transmis à <strong className="text-slate-100">Google Gemini (États-Unis)</strong>{' '}
                    pour générer une réponse. Ils ne sont pas stockés sur ce site.
                    <br />
                    <br />
                    <span className="text-amber-300">
                      Ne saisissez aucune donnée sensible ou confidentielle.
                    </span>
                  </>
                ) : (
                  <>
                    Your messages are sent to <strong className="text-slate-100">Google Gemini (United States)</strong>{' '}
                    to generate replies. They are not stored on this site.
                    <br />
                    <br />
                    <span className="text-amber-300">
                      Do not enter sensitive or confidential personal information.
                    </span>
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={acceptConsent}
                className="px-4 py-2 rounded-xl bg-gradient-to-b from-white to-slate-200 text-slate-950 text-xs font-semibold hover:to-white transition-all cursor-pointer"
              >
                {lang === 'fr' ? 'J’accepte et je démarre' : 'Accept & Start Chat'}
              </button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#05070D]">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-b from-white to-slate-200 text-slate-950 rounded-br-sm font-medium'
                          : 'bg-[#12192B] text-slate-100 rounded-bl-sm border border-white/[0.09]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {showQuickPrompts && (
                  <div className="pt-2 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {lang === 'fr' ? 'Questions suggérées' : 'Suggested prompts'}
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {quickPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => submitMessage(prompt)}
                          className="text-left text-xs text-slate-200 hover:text-white px-3 py-2 rounded-xl bg-[#0D1322] border border-white/[0.09] hover:border-sky-400/45 transition-colors cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-[#12192B] px-3.5 py-2.5 rounded-2xl rounded-bl-sm border border-white/[0.09] flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" />
                      <span className="text-xs text-slate-400">
                        {lang === 'fr' ? 'Rédaction...' : 'Drafting...'}
                      </span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-3.5 bg-[#090D16] border-t border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLimitReached}
                    maxLength={1000}
                    aria-label={lang === 'fr' ? 'Votre question' : 'Your question'}
                    placeholder={
                      isLimitReached
                        ? lang === 'fr'
                          ? 'Quota journalier atteint'
                          : 'Daily quota reached'
                        : lang === 'fr'
                          ? 'Posez une question...'
                          : 'Ask a question...'
                    }
                    className="flex-1 bg-[#05070D] border border-white/[0.1] rounded-xl px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 disabled:opacity-50"
                  />
                  <button
                    type="button"
                    onClick={() => submitMessage(inputText)}
                    disabled={isLoading || !inputText.trim() || isLimitReached}
                    aria-label={lang === 'fr' ? 'Envoyer le message' : 'Send message'}
                    className={`p-2.5 rounded-xl transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer ${
                      isLimitReached
                        ? 'bg-red-500/15 text-red-400'
                        : 'bg-gradient-to-b from-white to-slate-200 text-slate-950 hover:to-white'
                    }`}
                  >
                    {isLimitReached ? <Lock size={16} /> : <Send size={16} />}
                  </button>
                </div>
                <p className="mt-2 text-[10px] font-mono text-slate-500 text-center">
                  {lang === 'fr'
                    ? 'Propulsé par Netlify AI Gateway · Limité côté serveur'
                    : 'Powered by Netlify AI Gateway · Server-enforced rate limit'}
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AIChat;

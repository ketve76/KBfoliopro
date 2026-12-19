import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_SUBJECTS, PERSONAL_INFO } from '../data/portfolio';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';

interface ContactProps {
  onShowPrivacy: () => void;
  demoRequestProject?: string | null;
  onClearDemoRequest?: () => void;
}

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&');

const Contact: React.FC<ContactProps> = ({
  onShowPrivacy,
  demoRequestProject,
  onClearDemoRequest,
}) => {
  const { lang, t } = useLanguage();
  const subjects = t(CONTACT_SUBJECTS);

  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: subjects[0],
    message: '',
    consent: false,
    bot: '',
  });

  useEffect(() => {
    setForm((prev) => {
      const frIdx = CONTACT_SUBJECTS.fr.indexOf(prev.subject);
      const enIdx = CONTACT_SUBJECTS.en.indexOf(prev.subject);
      const matchedIdx = frIdx >= 0 ? frIdx : enIdx >= 0 ? enIdx : 0;
      return { ...prev, subject: CONTACT_SUBJECTS[lang][matchedIdx] };
    });
  }, [lang]);

  useEffect(() => {
    if (!demoRequestProject) return;
    const demoSubject = CONTACT_SUBJECTS[lang][2];
    const demoMessage =
      lang === 'fr'
        ? `Bonjour Kevin,\n\nJe souhaiterais planifier une démonstration de ${demoRequestProject}.`
        : `Hi Kevin,\n\nI would like to schedule a walkthrough demo of ${demoRequestProject}.`;

    setForm((prev) => ({
      ...prev,
      subject: demoSubject,
      message: prev.message.trim() ? prev.message : demoMessage,
    }));
    onClearDemoRequest?.();
  }, [demoRequestProject, lang, onClearDemoRequest]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    if (formStatus === 'error') setFormStatus('idle');
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) {
      setFormStatus('error');
      return;
    }

    setFormStatus('sending');

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'contact',
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          'bot-field': form.bot,
        }),
      });

      if (!res.ok) throw new Error('Submission failed');

      setFormStatus('success');
      setForm({
        name: '',
        email: '',
        subject: CONTACT_SUBJECTS[lang][0],
        message: '',
        consent: false,
        bot: '',
      });
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      setFormStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[320px] bg-gradient-to-t from-sky-500/[0.08] via-indigo-500/[0.05] to-transparent blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-sky-400 mb-3">
                <span className="w-5 h-px bg-sky-400/70" aria-hidden="true" />
                Contact
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold tracking-[-0.03em] leading-[1.1] text-white mb-4">
                {lang === 'fr' ? (
                  <>
                    Échangeons sur votre{' '}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                      prochain projet.
                    </span>
                  </>
                ) : (
                  <>
                    Let’s discuss your{' '}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-luminous-accent">
                      next initiative.
                    </span>
                  </>
                )}
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                {lang === 'fr'
                  ? 'Besoin d’un audit BI / gouvernance de données, d’une architecture d’orchestration multi-LLM, d’une démo de WorthPilot ou d’échanger sur une opportunité ? Écrivez-moi directement.'
                  : 'Looking for a Power BI / data governance audit, multi-LLM workflow architecture, a WorthPilot walkthrough, or a strategic conversation? Reach out directly.'}
              </p>
            </div>

            <div className="space-y-3">
              <SpotlightCard className="p-4 rounded-xl">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex items-center gap-3.5 min-w-0 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-sky-400/12 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-slate-400">Email</p>
                      <p className="text-sm font-medium text-white group-hover:text-sky-300 transition-colors truncate">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={lang === 'fr' ? 'Copier l’adresse email' : 'Copy email address'}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#05070D]/90 border border-white/[0.1] hover:border-sky-400/40 text-xs font-mono text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">
                          {lang === 'fr' ? 'Copié' : 'Copied'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{lang === 'fr' ? 'Copier' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-4 rounded-xl">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-sky-400/12 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400">
                      {lang === 'fr' ? 'Localisation' : 'Location'}
                    </p>
                    <p className="text-sm font-medium text-white">{t(PERSONAL_INFO.location)}</p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-4 rounded-xl">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-sky-400/12 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400">
                      {lang === 'fr' ? 'Délai de réponse' : 'Response Time'}
                    </p>
                    <p className="text-sm font-medium text-white">
                      {lang === 'fr' ? 'Sous 24 à 48h ouvrables' : 'Within 24–48 business hours'}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn — Kevin Brunez"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] hover:border-sky-400/45 text-sm text-slate-200 hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub — ketve76"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.1] hover:border-sky-400/45 text-sm text-slate-200 hover:text-white transition-all"
              >
                <Github className="w-4 h-4 text-sky-400" />
                <span>GitHub</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Framed Glass Form */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="rounded-2xl p-[1px] bg-gradient-to-b from-sky-400/30 via-indigo-400/15 to-white/[0.06] shadow-[0_28px_70px_-24px_rgba(2,6,23,0.95)]">
              <div className="rounded-[15px] bg-[#0B101C]/95 backdrop-blur-xl p-6 sm:p-8 relative overflow-hidden">
                {formStatus === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="absolute inset-0 z-20 bg-[#0B101C] flex flex-col items-center justify-center text-center p-8 animate-modal-in"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 mb-4">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-2">
                      {lang === 'fr' ? 'Message envoyé' : 'Message Sent'}
                    </h3>
                    <p className="text-sm text-slate-400 max-w-sm">
                      {lang === 'fr'
                        ? 'Merci pour votre prise de contact. Je vous répondrai sous 24 à 48 heures ouvrables.'
                        : 'Thank you for reaching out. I will reply within 24–48 business hours.'}
                    </p>
                  </div>
                )}

                <h3 className="text-xl font-semibold text-white mb-6">
                  {lang === 'fr' ? 'Envoyer un message' : 'Send a message'}
                </h3>

                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Do not fill:
                      <input
                        name="bot-field"
                        value={form.bot}
                        onChange={(e) => setForm({ ...form, bot: e.target.value })}
                      />
                    </label>
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-mono text-slate-400">
                        {lang === 'fr' ? 'Nom complet' : 'Full Name'}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        required
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder={lang === 'fr' ? 'Camille Tremblay' : 'Alex Morgan'}
                        className="w-full rounded-xl bg-[#05070D] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-mono text-slate-400">
                        {lang === 'fr' ? 'Adresse email' : 'Email Address'}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        required
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder={
                          lang === 'fr' ? 'camille@organisation.ca' : 'alex@organization.com'
                        }
                        className="w-full rounded-xl bg-[#05070D] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-400">
                      {lang === 'fr' ? 'Objet' : 'Subject'}
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-[#05070D] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none transition-colors cursor-pointer"
                    >
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-mono text-slate-400">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder={
                        lang === 'fr'
                          ? 'Décrivez votre contexte, vos objectifs ou le créneau souhaité...'
                          : 'Share your context, goals, or preferred timeline...'
                      }
                      className="w-full rounded-xl bg-[#05070D] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-sky-400 focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="flex items-start gap-2.5">
                    <input
                      id="contact-consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 rounded border-white/20 bg-[#05070D] accent-sky-400 cursor-pointer shrink-0"
                    />
                    <div className="text-xs text-slate-400 leading-relaxed">
                      <label htmlFor="contact-consent" className="cursor-pointer">
                        {lang === 'fr'
                          ? 'J’accepte que mes coordonnées et mon message soient transmis à Kevin Brunez pour répondre à ma demande (conservation 12 mois max). '
                          : 'I agree that my contact details and message be transmitted to Kevin Brunez solely to respond to my inquiry (retained up to 12 months). '}
                      </label>
                      <button
                        type="button"
                        onClick={onShowPrivacy}
                        className="text-sky-400 hover:text-sky-300 underline underline-offset-2 cursor-pointer"
                      >
                        {lang === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy'}
                      </button>
                      .
                    </div>
                  </div>

                  {formStatus === 'error' && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        {form.consent
                          ? lang === 'fr'
                            ? `Erreur d’envoi. Réessayez plus tard ou écrivez directement à ${PERSONAL_INFO.email}.`
                            : `Submission failed. Please try again later or email ${PERSONAL_INFO.email} directly.`
                          : lang === 'fr'
                            ? 'Veuillez confirmer votre consentement avant l’envoi.'
                            : 'Please accept the privacy notice before submitting.'}
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full py-3 rounded-xl bg-gradient-to-b from-white to-slate-200 text-slate-950 text-sm font-semibold hover:to-white transition-all disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_28px_-8px_rgba(56,189,248,0.45)]"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{lang === 'fr' ? 'Envoi en cours...' : 'Sending...'}</span>
                      </>
                    ) : (
                      <>
                        <span>{lang === 'fr' ? 'Envoyer le message' : 'Send Message'}</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;

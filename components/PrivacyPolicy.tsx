import React from 'react';
import LegalModal from './LegalModal';
import { useLanguage } from '../i18n/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolio';

interface Props {
  open: boolean;
  onClose: () => void;
}

const PrivacyPolicy: React.FC<Props> = ({ open, onClose }) => {
  const { lang } = useLanguage();

  if (lang === 'en') {
    return (
      <LegalModal open={open} onClose={onClose} title="Privacy Policy">
        <p className="text-xs font-mono text-zinc-400">Last updated: December 2026</p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">1. Data Controller</h3>
        <p>
          Kevin Brunez, individual based in Montréal (Québec, Canada). Contact:{' '}
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-400 hover:underline">
            {PERSONAL_INFO.email}
          </a>
          .
        </p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">2. Data Collected</h3>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-zinc-100">Contact form:</strong> name, email address, subject,
            and message content.
          </li>
          <li>
            <strong className="text-zinc-100">AI assistant:</strong> messages you submit voluntarily.
            Do not enter sensitive or confidential personal data.
          </li>
          <li>
            <strong className="text-zinc-100">Technical data:</strong> IP address processed solely
            by the serverless function to enforce anti-abuse rate limiting (max 24h in memory).
          </li>
          <li>
            <strong className="text-zinc-100">No tracking cookies:</strong> this website uses zero
            advertising or analytics cookies. Strictly functional{' '}
            <code className="font-mono text-xs text-zinc-200">localStorage</code> entries are used
            only for language preference and AI chat consent.
          </li>
        </ul>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">
          3. Subprocessors &amp; Cross-Border Transfers
        </h3>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-zinc-100">Netlify, Inc.</strong> (United States) — static
            hosting, serverless functions, Netlify AI Gateway (zero prompt retention), and contact
            form delivery.
          </li>
          <li>
            <strong className="text-zinc-100">Google LLC</strong> (United States) — Gemini API
            powering the optional AI assistant (explicit consent required before first message).
          </li>
          <li>
            <strong className="text-zinc-100">Bunny Fonts</strong> (EU) — privacy-friendly font
            hosting without tracking cookies.
          </li>
        </ul>
        <p>
          In accordance with <strong className="text-zinc-100">Québec Law 25</strong>,{' '}
          <strong className="text-zinc-100">PIPEDA</strong>, and{' '}
          <strong className="text-zinc-100">GDPR</strong>, cross-border transfers have been assessed
          and minimized.
        </p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">4. Retention &amp; Your Rights</h3>
        <p>
          Contact messages are retained for a maximum of <strong className="text-zinc-100">12 months</strong>.
          AI chat messages are not stored on our servers. You may request access, correction, or
          deletion at any time by writing to{' '}
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-400 hover:underline">
            {PERSONAL_INFO.email}
          </a>
          .
        </p>
      </LegalModal>
    );
  }

  return (
    <LegalModal open={open} onClose={onClose} title="Politique de confidentialité">
      <p className="text-xs font-mono text-zinc-400">Dernière mise à jour : décembre 2026</p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">1. Responsable du traitement</h3>
      <p>
        Kevin Brunez, particulier résidant à Montréal (Québec, Canada). Contact :{' '}
        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-400 hover:underline">
          {PERSONAL_INFO.email}
        </a>
        .
      </p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">2. Données collectées</h3>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong className="text-zinc-100">Formulaire de contact :</strong> nom, adresse email,
          objet et contenu du message.
        </li>
        <li>
          <strong className="text-zinc-100">Assistant IA :</strong> messages que vous saisissez
          librement. Ne saisissez aucune information sensible ou confidentielle.
        </li>
        <li>
          <strong className="text-zinc-100">Données techniques :</strong> adresse IP traitée
          uniquement par la fonction serveur pour appliquer la limitation anti-abus du chatbot
          (24h maximum).
        </li>
        <li>
          <strong className="text-zinc-100">Aucun cookie de tracking :</strong> ce site n’utilise
          aucun cookie publicitaire ni d’analytics. Seul{' '}
          <code className="font-mono text-xs text-zinc-200">localStorage</code> est utilisé pour
          mémoriser votre langue (FR/EN) et votre consentement au chatbot IA.
        </li>
      </ul>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">
        3. Sous-traitants et transferts hors Québec / hors UE
      </h3>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          <strong className="text-zinc-100">Netlify, Inc.</strong> (États-Unis) — hébergement du
          site, fonction serveur, Netlify AI Gateway (zéro stockage des prompts) et acheminement du
          formulaire de contact.{' '}
          <a
            href="https://www.netlify.com/privacy/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-sky-400 hover:underline"
          >
            Politique Netlify
          </a>
          .
        </li>
        <li>
          <strong className="text-zinc-100">Google LLC</strong> (États-Unis) — API Gemini utilisée
          par l’assistant IA optionnel (consentement explicite requis avant le premier envoi).{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noreferrer noopener"
            className="text-sky-400 hover:underline"
          >
            Politique Google
          </a>
          .
        </li>
        <li>
          <strong className="text-zinc-100">fonts.bunny.net</strong> (Union européenne) — polices
          d’écriture sans tracking ni cookies.
        </li>
      </ul>
      <p>
        Conformément à la <strong className="text-zinc-100">Loi 25 du Québec (art. 17)</strong>, au{' '}
        <strong className="text-zinc-100">RGPD</strong> et à la{' '}
        <strong className="text-zinc-100">LPRPDE</strong>, ces transferts sont documentés et
        limités au strict nécessaire.
      </p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">4. Conservation et vos droits</h3>
      <ul className="list-disc pl-5 space-y-1.5">
        <li>
          Messages du formulaire de contact : <strong className="text-zinc-100">12 mois maximum</strong>{' '}
          puis suppression.
        </li>
        <li>Messages du chatbot : non conservés côté serveur.</li>
        <li>
          Droits d’accès, rectification, effacement et retrait du consentement : écrivez à{' '}
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-400 hover:underline">
            {PERSONAL_INFO.email}
          </a>
          . Recours possible auprès de la{' '}
          <a
            href="https://www.cai.gouv.qc.ca/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-sky-400 hover:underline"
          >
            CAI Québec
          </a>{' '}
          ou de la CNIL.
        </li>
      </ul>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">5. Sécurité</h3>
      <p>
        Toutes les communications sont chiffrées (HTTPS/TLS), les en-têtes CSP/HSTS sont actifs et
        la clé API Gemini reste strictement côté serveur.
      </p>
    </LegalModal>
  );
};

export default PrivacyPolicy;

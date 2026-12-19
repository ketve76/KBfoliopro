import React from 'react';
import LegalModal from './LegalModal';
import { useLanguage } from '../i18n/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolio';

interface Props {
  open: boolean;
  onClose: () => void;
}

const LegalNotice: React.FC<Props> = ({ open, onClose }) => {
  const { lang } = useLanguage();

  if (lang === 'en') {
    return (
      <LegalModal open={open} onClose={onClose} title="Legal Notice">
        <h3 className="text-base font-semibold text-zinc-50">Site Publisher</h3>
        <p>
          Kevin Brunez
          <br />
          Individual (non-commercial personal portfolio)
          <br />
          Montréal, Québec, Canada
          <br />
          Email:{' '}
          <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-400 hover:underline">
            {PERSONAL_INFO.email}
          </a>
        </p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">Hosting Provider</h3>
        <p>
          Netlify, Inc.
          <br />
          512 2nd Street, Suite 200, San Francisco, CA 94107, United States
          <br />
          <a
            href="https://www.netlify.com/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-sky-400 hover:underline"
          >
            www.netlify.com
          </a>
        </p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">Intellectual Property</h3>
        <p>
          All content published on this website (copy, design, screenshots, source code) is the
          property of Kevin Brunez unless stated otherwise. Any unauthorized reproduction is
          prohibited. Third-party trademarks and logos belong to their respective owners.
        </p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">Source Code</h3>
        <p>
          The source code of this portfolio is publicly available on GitHub:{' '}
          <a
            href={PERSONAL_INFO.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="text-sky-400 hover:underline"
          >
            github.com/ketve76/KBfoliopro
          </a>
          .
        </p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">Disclaimer</h3>
        <p>
          Information presented on this website is provided for informational purposes only. The
          embedded AI assistant may occasionally generate inaccurate responses and does not
          constitute binding professional, legal, or financial advice.
        </p>

        <h3 className="text-base font-semibold text-zinc-50 pt-2">Governing Law</h3>
        <p>
          This website is governed by the laws of Québec (Canada). Any dispute falls under the
          jurisdiction of the courts of the judicial district of Montréal.
        </p>
      </LegalModal>
    );
  }

  return (
    <LegalModal open={open} onClose={onClose} title="Mentions légales">
      <h3 className="text-base font-semibold text-zinc-50">Éditeur du site</h3>
      <p>
        Kevin Brunez
        <br />
        Particulier (portfolio personnel)
        <br />
        Montréal, Québec, Canada
        <br />
        Email :{' '}
        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-400 hover:underline">
          {PERSONAL_INFO.email}
        </a>
      </p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">Directeur de la publication</h3>
      <p>Kevin Brunez</p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">Hébergeur</h3>
      <p>
        Netlify, Inc.
        <br />
        512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis
        <br />
        <a
          href="https://www.netlify.com/"
          target="_blank"
          rel="noreferrer noopener"
          className="text-sky-400 hover:underline"
        >
          www.netlify.com
        </a>
      </p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">Propriété intellectuelle</h3>
      <p>
        L’ensemble du contenu de ce site (textes, captures, code source, design) est la propriété
        de Kevin Brunez, sauf mention contraire. Toute reproduction ou utilisation sans autorisation
        écrite préalable est interdite. Les marques, logos et noms de produits mentionnés
        appartiennent à leurs propriétaires respectifs.
      </p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">Code source</h3>
      <p>
        Le code source de ce portfolio est public sur GitHub :{' '}
        <a
          href={PERSONAL_INFO.repoUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="text-sky-400 hover:underline"
        >
          github.com/ketve76/KBfoliopro
        </a>
        .
      </p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">Limitation de responsabilité</h3>
      <p>
        Les informations présentées sur ce site sont fournies à titre indicatif. L’assistant IA peut
        produire des réponses imprécises ; elles ne constituent ni un avis professionnel, ni un
        conseil financier, juridique ou technique engageant.
      </p>

      <h3 className="text-base font-semibold text-zinc-50 pt-2">Droit applicable</h3>
      <p>
        Le présent site est soumis aux lois en vigueur au Québec (Canada). Tout litige relève des
        tribunaux compétents du district judiciaire de Montréal.
      </p>
    </LegalModal>
  );
};

export default LegalNotice;

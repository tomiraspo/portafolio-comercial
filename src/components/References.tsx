import React from 'react';
import { REFERENCES, type ReferenceDisplayLang } from '../data/portfolioData';
import { useLanguage } from '../Context/LanguageContext';

type FlagCode = 'br' | 'pt' | 'it';

const FLAG_META: Record<FlagCode, { label: string }> = {
  br: { label: 'Brasil' },
  pt: { label: 'Portugal' },
  it: { label: 'Italia' },
};

const LOCALIZED_COPY: Record<
  ReferenceDisplayLang,
  {
    badge: string;
    quote: string;
    role: string;
    regionContext: string;
  }
> = {
  pt: {
    badge: 'Avaliação de colega · BR / PT',
    quote:
      'Destaca-se pela pontualidade, organização e compromisso constante em entregar cada etapa no prazo. Um parceiro confiável para colaboração remota.',
    role: 'Colaboração em equipe · Entrega e execução',
    regionContext: 'Equipe internacional em Portugal (2024)',
  },
  it: {
    badge: 'Lettera ufficiale · IT',
    quote:
      'Attesta una rapida capacità di adattamento in contesti internazionali, comunicazione chiara tra team e senso pratico nell’applicare l’IA e migliorare i flussi.',
    role: 'Referenza istituzionale · ITES "Alberto Pitentino"',
    regionContext: 'Mantova, Italia (2025)',
  },
  en: {
    badge: 'Global Leadership · Verified Credentials',
    quote:
      'Backs his autonomy to organize priorities, align cross-cultural teams, and drive deliverables to completion without micromanagement.',
    role: 'Leadership & coordination in international initiatives',
    regionContext: 'Portugal (2024) · Italy (2025)',
  },
};

const getFlagCode = (refItem: (typeof REFERENCES)[number]): FlagCode | null => {
  const author = (refItem.author ?? '').toLowerCase();
  const id = (refItem.id ?? '').toLowerCase();
  const text = `${id} ${refItem.regionContext ?? ''} ${refItem.regionContextEn ?? ''} ${refItem.role ?? ''} ${refItem.roleEn ?? ''}`.toLowerCase();

  if (author.includes('mariane') || text.includes('brasil') || text.includes('brazil')) {
    return 'br';
  }
  if (id.includes('leadership') || id.includes('aiesec') || text.includes('portugal')) {
    return 'pt';
  }
  if (text.includes('italia') || text.includes('italy') || text.includes('pitentino') || text.includes('mantova')) {
    return 'it';
  }

  return null;
};

export const References: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="referencias" className="border-t border-neutral-200 py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-1 sm:mb-12 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-normal tracking-tight text-neutral-950 sm:text-3xl">
            {t.references.heading}
          </h2>
          <span className="text-xs sm:text-sm text-neutral-500">{t.references.label}</span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {REFERENCES.map((refItem) => {
            const flagCode = getFlagCode(refItem);
            const flagMeta = flagCode ? FLAG_META[flagCode] : null;
            const copy = LOCALIZED_COPY[refItem.displayLang];
            const initials = refItem.author
              .split(' ')
              .slice(0, 2)
              .map((part) => part[0])
              .join('')
              .toUpperCase();

            return (
              <article
                key={refItem.id}
                lang={refItem.displayLang}
                translate="no"
                className="notranslate relative flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/40 p-6"
              >
                {flagCode && flagMeta && (
                  <div
                    title={flagMeta.label}
                    className="absolute -top-3 -right-3 h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-neutral-100 shadow-sm"
                  >
                    <img
                      src={`https://flagcdn.com/w80/${flagCode}.png`}
                      alt={flagMeta.label}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <span className="inline-block rounded-full border border-neutral-200 bg-white px-3 py-1 text-[11px] font-medium text-neutral-700">
                    {copy.badge}
                  </span>
                  <blockquote className="mt-4 text-sm font-light leading-relaxed text-neutral-700">
                    “{copy.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-neutral-200/80 pt-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-xs font-semibold text-neutral-800">
                    {initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-neutral-950">{refItem.author}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      {copy.role} · {copy.regionContext}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-end">
          <a
            href="#contacto"
            className="inline-flex items-center rounded-full border border-neutral-900 bg-neutral-950 px-5 py-2.5 text-xs font-medium text-white hover:bg-neutral-800 transition-colors"
          >
            {t.references.ctaText} →
          </a>
        </div>
      </div>
    </section>
  );
};

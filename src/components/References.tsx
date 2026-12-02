import React from 'react';
import { REFERENCES } from '../data/portfolioData';
import { useLanguage } from '../Context/LanguageContext';

export const References: React.FC = () => {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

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
            const role = isEn ? refItem.roleEn : refItem.role;
            const regionContext = isEn ? refItem.regionContextEn : refItem.regionContext;
            const badge = isEn ? refItem.credentialBadgeEn : refItem.credentialBadge;
            const quote = isEn ? refItem.quoteEn : refItem.quote;

            return (
              <article
                key={refItem.id}
                className="flex flex-col justify-between border-t border-neutral-200 pt-6"
              >
                <div>
                  <span className="inline-block rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[11px] font-medium text-neutral-700">
                    {badge}
                  </span>
                  <blockquote className="mt-4 text-sm font-light leading-relaxed text-neutral-700">
                    “{quote}”
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-neutral-100 pt-4">
                  <p className="text-sm font-medium text-neutral-950">{refItem.author}</p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {role} · {regionContext}
                  </p>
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

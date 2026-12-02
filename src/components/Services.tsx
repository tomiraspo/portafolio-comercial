import { SERVICES } from '../data/portfolioData';
import { useLanguage } from '../Context/LanguageContext';

export function Services() {
  const { lang, t } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="servicios" className="border-t border-neutral-200 py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-1 sm:mb-12 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-normal tracking-tight text-neutral-950 sm:text-3xl">
            {t.services.heading}
          </h2>
          <span className="text-xs sm:text-sm text-neutral-500">{t.services.label}</span>
        </div>

        <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
          {SERVICES.map((service, idx) => {
            const title = isEn ? service.titleEn : service.title;
            const tag = isEn ? service.tagEn : service.tag;
            const solution = isEn ? service.solutionEn : service.solution;
            const deliverables = isEn ? service.deliverablesEn : service.deliverables;

            return (
              <div
                key={service.id}
                className="grid grid-cols-1 gap-3 py-6 sm:py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-1 text-xs text-neutral-400 md:pt-1">
                  0{idx + 1}
                </div>

                <div className="md:col-span-4">
                  <h3 className="text-lg font-medium text-neutral-950">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-500">
                    {tag}
                  </p>
                </div>

                <div className="md:col-span-7">
                  <p className="text-sm font-light leading-relaxed text-neutral-600">
                    {solution}
                  </p>
                  <p className="mt-3 text-xs text-neutral-500">
                    {t.services.deliverablePrefix} {deliverables.join(' · ')}
                  </p>
                  <div className="mt-4">
                    <a
                      href="#contacto"
                      className="inline-flex items-center text-xs font-medium text-neutral-950 underline underline-offset-4 hover:text-neutral-600 transition-colors"
                    >
                      {t.services.ctaText} →
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

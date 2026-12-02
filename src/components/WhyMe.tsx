import React from 'react';
import { useLanguage } from '../Context/LanguageContext';

export const WhyMe: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="por-que-trabajar-conmigo" className="border-t border-neutral-200 py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-1 sm:mb-12 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-2xl font-normal tracking-tight text-neutral-950 sm:text-3xl">
            {t.whyMe.heading}
          </h2>
          <span className="text-xs sm:text-sm text-neutral-500">{t.whyMe.label}</span>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 sm:gap-y-10">
          {t.whyMe.items.map((item) => (
            <div key={item.title} className="border-t border-neutral-200 pt-5">
              <h3 className="text-base font-medium text-neutral-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-neutral-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { useLanguage } from '../Context/LanguageContext';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 sm:pt-28 sm:pb-24">
      <div className="max-w-3xl">
        <p className="text-xs sm:text-sm text-neutral-500">
          {t.hero.eyebrow}
        </p>

        <h1 className="mt-3 text-3xl font-normal tracking-tight text-neutral-950 sm:mt-4 sm:text-6xl leading-[1.15] break-words">
          {t.hero.title}
        </h1>

        <p className="mt-5 text-base font-light leading-relaxed text-neutral-600 sm:mt-6 sm:text-lg">
          {t.hero.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-6 text-sm">
          <a
            href="#proyectos"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-neutral-950 px-5 py-2.5 font-medium text-white hover:bg-neutral-800 transition-colors"
          >
            {t.hero.primaryCta}
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#contacto"
            className="inline-flex min-h-[44px] items-center px-1 text-neutral-700 underline underline-offset-4 hover:text-neutral-950 transition-colors"
          >
            {t.hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
};

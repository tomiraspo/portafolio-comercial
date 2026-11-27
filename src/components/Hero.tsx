import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { useLanguage } from '../Context/LanguageContext';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
      <div className="max-w-2xl">
        <p className="text-sm text-neutral-500">
          {t.hero.eyebrow}
        </p>

        <h1 className="mt-4 text-3xl font-normal tracking-tight text-neutral-950 sm:text-5xl leading-[1.15]">
          {t.hero.title}
        </h1>

        <p className="mt-6 text-base font-light leading-relaxed text-neutral-600 sm:text-lg">
          {t.hero.subtitle}
        </p>

        <div className="mt-8 flex items-center gap-6 text-sm">
          <a
            href="#proyectos"
            className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950 px-5 py-2.5 font-medium text-white hover:bg-neutral-800 transition-colors"
          >
            {t.hero.primaryCta}
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#contacto"
            className="text-neutral-700 underline underline-offset-4 hover:text-neutral-950 transition-colors"
          >
            {t.hero.secondaryCta}
          </a>
        </div>
      </div>
    </section>
  );
};
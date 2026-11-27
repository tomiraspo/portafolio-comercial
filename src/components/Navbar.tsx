import React from 'react';
import { useLanguage } from '../Context/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3.5 sm:px-6 sm:py-5">
        <a
          href="#"
          className="shrink-0 whitespace-nowrap text-sm font-medium tracking-tight text-neutral-900 sm:text-base"
        >
          Tomás Raspo
        </a>

        <div className="flex min-w-0 items-center gap-2.5 sm:gap-7">
          <nav className="flex items-center gap-2.5 text-xs text-neutral-600 sm:gap-7 sm:text-sm">
            <a
              href="#proyectos"
              className="whitespace-nowrap hover:text-neutral-950 transition-colors"
            >
              {t.nav.projects}
            </a>
            <a
              href="#servicios"
              className="whitespace-nowrap hover:text-neutral-950 transition-colors"
            >
              {t.nav.services}
            </a>
            <a
              href="#contacto"
              className="whitespace-nowrap hover:text-neutral-950 transition-colors"
            >
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-1 border-l border-neutral-200 pl-2.5 text-xs sm:gap-1.5 sm:pl-5">
            <button
              type="button"
              onClick={() => setLang('es')}
              className={
                lang === 'es'
                  ? 'whitespace-nowrap font-medium text-neutral-950 underline underline-offset-4'
                  : 'whitespace-nowrap text-neutral-400 hover:text-neutral-700'
              }
            >
              ES
            </button>
            <span className="text-neutral-300">/</span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={
                lang === 'en'
                  ? 'whitespace-nowrap font-medium text-neutral-950 underline underline-offset-4'
                  : 'whitespace-nowrap text-neutral-400 hover:text-neutral-700'
              }
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

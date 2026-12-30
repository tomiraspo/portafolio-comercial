import React from 'react';
import { useLanguage } from '../Context/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6 sm:py-5">
        <a
          href="#"
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-medium tracking-tight text-neutral-900 sm:text-base"
        >
          <img
            src="/Gemini_Generated_Image_f57de07fe53f67a1.jpeg"
            alt="TR Digital Studio"
            className="h-7 w-7 rounded-sm object-contain sm:h-8 sm:w-8"
          />
          <span>TR Digital Studio</span>
        </a>

        <div className="flex min-w-0 items-center gap-2 sm:gap-7">
          <nav className="flex items-center gap-3 text-xs text-neutral-600 sm:gap-7 sm:text-sm">
            <a
              href="#proyectos"
              className="inline-flex min-h-[36px] items-center whitespace-nowrap hover:text-neutral-950 transition-colors"
            >
              {t.nav.projects}
            </a>
            <a
              href="#servicios"
              className="inline-flex min-h-[36px] items-center whitespace-nowrap hover:text-neutral-950 transition-colors"
            >
              {t.nav.services}
            </a>
            <a
              href="#contacto"
              className="inline-flex min-h-[36px] items-center whitespace-nowrap hover:text-neutral-950 transition-colors"
            >
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-1 border-l border-neutral-200 pl-2 text-xs sm:gap-1.5 sm:pl-5">
            <button
              type="button"
              onClick={() => setLang('es')}
              className={
                lang === 'es'
                  ? 'inline-flex min-h-[36px] items-center px-1 whitespace-nowrap font-medium text-neutral-950 underline underline-offset-4 cursor-pointer'
                  : 'inline-flex min-h-[36px] items-center px-1 whitespace-nowrap text-neutral-400 hover:text-neutral-700 cursor-pointer'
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
                  ? 'inline-flex min-h-[36px] items-center px-1 whitespace-nowrap font-medium text-neutral-950 underline underline-offset-4 cursor-pointer'
                  : 'inline-flex min-h-[36px] items-center px-1 whitespace-nowrap text-neutral-400 hover:text-neutral-700 cursor-pointer'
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

import React from 'react';
import { useLanguage } from '../Context/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <a href="#" className="text-base font-medium tracking-tight text-neutral-900">
          Tomás Raspo
        </a>

        <div className="flex items-center gap-7">
          <nav className="flex items-center gap-7 text-sm text-neutral-600">
            <a href="#proyectos" className="hover:text-neutral-950 transition-colors">
              {t.nav.projects}
            </a>
            <a href="#servicios" className="hover:text-neutral-950 transition-colors">
              {t.nav.services}
            </a>
            <a href="#contacto" className="hover:text-neutral-950 transition-colors">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 border-l border-neutral-200 pl-5 text-xs">
            <button
              type="button"
              onClick={() => setLang('es')}
              className={
                lang === 'es'
                  ? 'font-medium text-neutral-950 underline underline-offset-4'
                  : 'text-neutral-400 hover:text-neutral-700'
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
                  ? 'font-medium text-neutral-950 underline underline-offset-4'
                  : 'text-neutral-400 hover:text-neutral-700'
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
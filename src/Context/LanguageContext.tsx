import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ContactProjectTypeOption, WhyMeItem } from '../types/portfolio';

export type Language = 'es' | 'en';

interface Dictionary {
  pageTitle: string;
  nav: {
    projects: string;
    services: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    billingNote: string;
  };
  projects: {
    heading: string;
    label: string;
    previewLabel: string;
    captureHint: string;
    demoAccess: string;
    userLabel: string;
    passLabel: string;
    openDemo: string;
    sourceCode: string;
  };
  services: {
    heading: string;
    label: string;
    deliverablePrefix: string;
    ctaText: string;
  };
  whyMe: {
    heading: string;
    label: string;
    items: WhyMeItem[];
  };
  references: {
    heading: string;
    label: string;
    ctaText: string;
  };
  contact: {
    label: string;
    heading: string;
    subtitle: string;
    billingSummary: string;
    sentTitle: string;
    sentBody: (name: string, projectTypeLabel: string) => string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    typeLabel: string;
    projectTypes: ContactProjectTypeOption[];
    notesLabel: string;
    notesPlaceholder: string;
    submitButton: string;
  };
}

const DICTIONARY: Record<Language, Dictionary> = {
  es: {
    pageTitle: 'Tomás Raspo — Sistemas web, automatización y datos',
    nav: {
      projects: 'Proyectos',
      services: 'Qué hago',
      contact: 'Contacto',
    },
    hero: {
      eyebrow: 'Sistemas web · Reservas y tiendas online · Automatización y datos',
      title: 'Sistemas simples para que tu negocio funcione mejor.',
      subtitle:
        'Te ayudo a recibir reservas directas, vender online y dejar de hacer tareas y reportes a mano.',
      primaryCta: 'Contame tu idea',
      secondaryCta: 'Ver proyectos',
      billingNote:
        'Español e inglés (C1) · Experiencia en Argentina, Portugal e Italia · Upwork, WhatsApp, Payoneer o factura local',
    },
    projects: {
      heading: 'Proyectos que puedo adaptar',
      label: '01 — Para tu forma de trabajar',
      previewLabel: 'Vista previa',
      captureHint: 'Imagen en public',
      demoAccess: 'Acceso de prueba',
      userLabel: 'usuario',
      passLabel: 'clave',
      openDemo: 'Ver proyecto',
      sourceCode: 'Código fuente',
    },
    services: {
      heading: 'Qué hago',
      label: '02 — De principio a fin',
      deliverablePrefix: 'Incluye:',
      ctaText: 'Consultar por este servicio',
    },
    whyMe: {
      heading: 'Por qué trabajar conmigo',
      label: '03 — Cómo trabajo',
      items: [
        {
          title: 'Primero entiendo tu negocio',
          detail:
            'Antes de programar, te escucho: cómo vendés, cómo reservan tus clientes y qué datos necesitás ver.',
        },
        {
          title: 'Experiencia en Argentina, Portugal e Italia',
          detail:
            'Trabajé con equipos internacionales y a distancia, en español y en inglés (C1).',
        },
        {
          title: 'Pagás como te resulte cómodo',
          detail:
            'Podemos trabajar por Upwork, WhatsApp, Payoneer o con factura local.',
        },
        {
          title: 'Pensado para crecer',
          detail:
            'Dejo todo ordenado, así más adelante se pueden sumar funciones sin empezar de cero.',
        },
      ],
    },
    references: {
      heading: 'Recomendaciones',
      label: '04 — Lo que dicen de mi trabajo',
      ctaText: 'Contame tu proyecto',
    },
    contact: {
      label: '05 — Contacto',
      heading: 'Hablemos de tu proyecto.',
      subtitle:
        'Contame qué necesitás, para cuándo lo querés y cómo preferís pagar.',
      billingSummary:
        'Atiendo en español e inglés (C1) · Horarios compatibles con Latinoamérica, Europa y Norteamérica.',
      sentTitle: 'Recibí tu consulta',
      sentBody: (name, projectTypeLabel) =>
        `Gracias, ${name}. Voy a revisar tu consulta sobre ${projectTypeLabel.toLowerCase()} y te respondo con los próximos pasos.`,
      sendAnother: 'Enviar otra consulta',
      nameLabel: 'Nombre o negocio',
      namePlaceholder: 'Ej. Hotel del Valle',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'nombre@empresa.com',
      typeLabel: 'Qué estás buscando',
      projectTypes: [
        { value: 'booking-systems', label: 'Reservas y turnos online' },
        { value: 'ecommerce-catalogs', label: 'Tienda online o catálogo' },
        { value: 'workflow-automation', label: 'Automatización de tareas (n8n)' },
        { value: 'backend-data-bi', label: 'Bases de datos y paneles (SQL / Power BI)' },
      ],
      notesLabel: 'Qué necesitás resolver',
      notesPlaceholder:
        'Contame qué querés lograr, qué usás hoy (planillas, WhatsApp, pagos) y para cuándo lo necesitás...',
      submitButton: 'Enviar consulta',
    },
  },
  en: {
    pageTitle: 'Tomás Raspo — Web systems, automation and data',
    nav: {
      projects: 'Projects',
      services: 'What I do',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Web systems · Booking and online stores · Automation and data',
      title: 'Simple systems that help your business run better.',
      subtitle:
        'I help you take direct bookings, sell online and stop doing tasks and reports by hand.',
      primaryCta: 'Tell me your idea',
      secondaryCta: 'See projects',
      billingNote:
        'English (C1) and Spanish · Experience in Argentina, Portugal and Italy · Upwork, WhatsApp, Payoneer or local invoice',
    },
    projects: {
      heading: 'Projects I can adapt',
      label: '01 — Built around how you work',
      previewLabel: 'Preview',
      captureHint: 'Image in public',
      demoAccess: 'Demo login',
      userLabel: 'user',
      passLabel: 'password',
      openDemo: 'View project',
      sourceCode: 'Source code',
    },
    services: {
      heading: 'What I do',
      label: '02 — From start to finish',
      deliverablePrefix: 'Includes:',
      ctaText: 'Ask about this service',
    },
    whyMe: {
      heading: 'Why work with me',
      label: '03 — How I work',
      items: [
        {
          title: 'I understand your business first',
          detail:
            'Before writing code, I listen: how you sell, how your customers book and which numbers you need to see.',
        },
        {
          title: 'Experience in Argentina, Portugal and Italy',
          detail:
            'I have worked with international and remote teams, in English (C1) and Spanish.',
        },
        {
          title: 'Pay the way that suits you',
          detail:
            'We can work through Upwork, WhatsApp, Payoneer or a local invoice.',
        },
        {
          title: 'Ready to grow',
          detail:
            'I keep everything organized, so you can add features later without starting over.',
        },
      ],
    },
    references: {
      heading: 'Recommendations',
      label: '04 — What people say about my work',
      ctaText: 'Tell me about your project',
    },
    contact: {
      label: '05 — Contact',
      heading: 'Let’s talk about your project.',
      subtitle:
        'Tell me what you need, when you need it and how you prefer to pay.',
      billingSummary:
        'I work in English (C1) and Spanish · Hours that overlap with the Americas and Europe.',
      sentTitle: 'Got your message',
      sentBody: (name, projectTypeLabel) =>
        `Thanks, ${name}. I will review your message about ${projectTypeLabel.toLowerCase()} and reply with the next steps.`,
      sendAnother: 'Send another message',
      nameLabel: 'Name or business',
      namePlaceholder: 'e.g. Valley Boutique Hotel',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@company.com',
      typeLabel: 'What are you looking for?',
      projectTypes: [
        { value: 'booking-systems', label: 'Online bookings and appointments' },
        { value: 'ecommerce-catalogs', label: 'Online store or catalog' },
        { value: 'workflow-automation', label: 'Task automation (n8n)' },
        { value: 'backend-data-bi', label: 'Databases and dashboards (SQL / Power BI)' },
      ],
      notesLabel: 'What do you need to solve?',
      notesPlaceholder:
        'Tell me your goal, what you use today (spreadsheets, WhatsApp, payments) and when you need it...',
      submitButton: 'Send message',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    document.title = DICTIONARY[lang].pageTitle;
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTIONARY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
};

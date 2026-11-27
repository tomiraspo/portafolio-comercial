import React, { createContext, useContext, useState } from 'react';

export type Language = 'es' | 'en';

interface Dictionary {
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
  };
  whyMe: {
    heading: string;
    label: string;
    items: { title: string; detail: string }[];
  };
  contact: {
    label: string;
    heading: string;
    subtitle: string;
    sentTitle: string;
    sentBody: (name: string, projectType: string) => string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    typeLabel: string;
    projectTypes: string[];
    notesLabel: string;
    notesPlaceholder: string;
    submitButton: string;
  };
}

const DICTIONARY: Record<Language, Dictionary> = {
  es: {
    nav: {
      projects: 'Proyectos',
      services: 'Qué hago',
      contact: 'Contacto',
    },
    hero: {
      eyebrow: 'Desarrollo Web · Reservas & E-Commerce · Automatización',
      title: 'Sistemas web, motores de reserva y automatizaciones listas para vender.',
      subtitle:
        'Diseño y construyo herramientas simples que eliminan comisiones de terceros y reemplazan tareas manuales por software rápido.',
      primaryCta: 'Ver proyectos hechos',
      secondaryCta: 'Consultar disponibilidad',
    },
    projects: {
      heading: 'Proyectos en funcionamiento',
      label: '01 — Casos reales',
      previewLabel: 'Vista previa',
      captureHint: 'Guardar captura en public',
      demoAccess: 'Acceso demo',
      userLabel: 'usuario',
      passLabel: 'clave',
      openDemo: 'Abrir demo',
      sourceCode: 'Código fuente',
    },
    services: {
      heading: 'Qué construyo',
      label: '02 — Soluciones',
      deliverablePrefix: 'Entrega:',
    },
    whyMe: {
      heading: 'Forma de trabajo',
      label: '03 — Criterio',
      items: [
        {
          title: 'Foco en que convierta y no estorbe',
          detail: 'Interfaces claras para que huéspedes o compradores terminen su reserva o compra sin vueltas.',
        },
        {
          title: 'Listo para uso real',
          detail: 'Despliegues estables con bases de datos, contenedores y entorno de producción ordenado.',
        },
        {
          title: 'Trato directo y claro',
          detail: 'Avances concretos en español o inglés (B2), con experiencia laboral en Europa.',
        },
        {
          title: 'Alcance definido desde el inicio',
          detail: 'Plazos y entregables acordados antes de empezar, sin sorpresas a mitad del camino.',
        },
      ],
    },
    contact: {
      label: '04 — Contacto',
      heading: 'Contame qué necesitás construir.',
      subtitle:
        'Si tenés un hotel, comercio o proceso repetitivo para resolver, mandá un mensaje breve y coordinamos una propuesta concreta.',
      sentTitle: 'Consulta registrada',
      sentBody: (name, projectType) =>
        `Gracias, ${name}. Revisaré tu consulta sobre ${projectType.toLowerCase()} y te responderé a la brevedad.`,
      sendAnother: 'Enviar otro mensaje',
      nameLabel: 'Nombre o negocio',
      namePlaceholder: 'Ej. Hotel del Valle',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'nombre@empresa.com',
      typeLabel: 'Tipo de proyecto',
      projectTypes: [
        'Reservas para hotel o cabañas',
        'Tienda online / E-commerce',
        'Aplicación web a medida',
        'Automatización de procesos',
      ],
      notesLabel: 'Qué necesitás resolver',
      notesPlaceholder: 'Contame en pocas líneas qué hacés hoy y qué querés mejorar...',
      submitButton: 'Enviar consulta',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Web Development · Booking & E-Commerce · Automation',
      title: 'Web apps, booking engines, and automations built to sell.',
      subtitle:
        'I design and build clean tools that cut third-party commissions and replace repetitive manual work with fast software.',
      primaryCta: 'See live projects',
      secondaryCta: 'Check availability',
    },
    projects: {
      heading: 'Selected work',
      label: '01 — Case studies',
      previewLabel: 'Preview',
      captureHint: 'Save screenshot in public',
      demoAccess: 'Demo login',
      userLabel: 'user',
      passLabel: 'password',
      openDemo: 'Open demo',
      sourceCode: 'Source code',
    },
    services: {
      heading: 'What I build',
      label: '02 — Capabilities',
      deliverablePrefix: 'Includes:',
    },
    whyMe: {
      heading: 'How I work',
      label: '03 — Approach',
      items: [
        {
          title: 'Focused on conversion, never friction',
          detail: 'Clear interfaces so guests or shoppers complete a booking or checkout without confusion.',
        },
        {
          title: 'Built for real production',
          detail: 'Reliable deployments with databases, containers, and clean production environments.',
        },
        {
          title: 'Direct, clear communication',
          detail: 'Practical updates in Spanish or English (B2), backed by work experience in Europe.',
        },
        {
          title: 'Clear scope from day one',
          detail: 'Agreed timelines and deliverables before coding starts, with no surprises along the way.',
        },
      ],
    },
    contact: {
      label: '04 — Contact',
      heading: 'Tell me what you need to build.',
      subtitle:
        'If you run a hotel, online store, or repetitive workflow, send a short note and we will map out a practical plan.',
      sentTitle: 'Inquiry received',
      sentBody: (name, projectType) =>
        `Thanks, ${name}. I will review your note about ${projectType.toLowerCase()} and get back to you soon.`,
      sendAnother: 'Send another message',
      nameLabel: 'Name or business',
      namePlaceholder: 'e.g. Valley Boutique Hotel',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@company.com',
      typeLabel: 'Project type',
      projectTypes: [
        'Hotel or cabin booking system',
        'Online store / E-commerce',
        'Custom web application',
        'Workflow automation',
      ],
      notesLabel: 'What do you need to solve?',
      notesPlaceholder: 'Share a few lines on how things run today and what you want to improve...',
      submitButton: 'Send inquiry',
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
  const [lang, setLang] = useState<Language>('es');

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
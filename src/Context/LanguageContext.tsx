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
    pageTitle: 'Tomás Raspo — Soluciones Web y Sistemas a Medida',
    nav: {
      projects: 'Soluciones',
      services: 'Qué hago',
      contact: 'Contacto',
    },
    hero: {
      eyebrow: 'Sistemas web · Reservas & E-Commerce · Automatización & Datos',
      title: 'Soluciones digitales listas para operar y generar ingresos.',
      subtitle:
        'Ayudo a negocios a captar reservas directas, vender online con mayor conversión y automatizar procesos o reportes con SQL, n8n y desarrollo web a medida.',
      primaryCta: 'Solicitar propuesta rápida',
      secondaryCta: 'Ver soluciones',
      billingNote:
        'Español e inglés (B2) · Experiencia en Argentina, Portugal e Italia · Upwork, WhatsApp, Payoneer o facturación local',
    },
    projects: {
      heading: 'Soluciones implementables',
      label: '01 — Adaptables a tu operación',
      previewLabel: 'Vista previa',
      captureHint: 'Imagen en public',
      demoAccess: 'Acceso de muestra',
      userLabel: 'usuario',
      passLabel: 'clave',
      openDemo: 'Ver implementación',
      sourceCode: 'Código fuente',
    },
    services: {
      heading: 'Qué construyo',
      label: '02 — De punta a punta · Alcance claro',
      deliverablePrefix: 'Entregables:',
      ctaText: 'Cotizar este servicio',
    },
    whyMe: {
      heading: 'Por qué trabajar conmigo',
      label: '03 — Alcance internacional · Cero fricción',
      items: [
        {
          title: 'Enfoque comercial y análisis funcional',
          detail:
            'No entrego piezas aisladas: traduzco reglas de negocio, flujos de venta o reservas y métricas clave en soluciones que el equipo usa desde el día uno.',
        },
        {
          title: 'Experiencia en Argentina, Portugal e Italia',
          detail:
            'Trabajé en entornos internacionales y remotos coordinando prioridades entre distintas zonas horarias en español e inglés (nivel B2).',
        },
        {
          title: 'Contratación y cobro sin fricción',
          detail:
            'Opero con clientes locales e internacionales mediante Upwork, WhatsApp, Payoneer o facturación local según lo que resulte más ágil para tu empresa.',
        },
        {
          title: 'Entrega ordenada y lista para crecer',
          detail:
            'Combino desarrollo web, automatizaciones en n8n y bases de datos/BI sobre arquitecturas mantenibles para escalar sin rehacer todo el sistema.',
        },
      ],
    },
    references: {
      heading: 'Referencias y respaldos',
      label: '04 — Cumplimiento, adaptabilidad y respaldo real',
      ctaText: 'Pedir propuesta y arranque',
    },
    contact: {
      label: '05 — Contacto',
      heading: 'Empecemos tu proyecto.',
      subtitle:
        'Contame qué necesitás resolver, tu plazo objetivo y tu canal preferido de contratación o pago (Upwork, WhatsApp, Payoneer o facturación local).',
      billingSummary:
        'Atención en español e inglés (B2) · Zonas horarias LATAM, Europa y Norteamérica.',
      sentTitle: 'Consulta registrada',
      sentBody: (name, projectTypeLabel) =>
        `Gracias, ${name}. Revisaré tu consulta sobre ${projectTypeLabel.toLowerCase()} y te responderé con los próximos pasos.`,
      sendAnother: 'Enviar otra consulta',
      nameLabel: 'Nombre o negocio',
      namePlaceholder: 'Ej. Hotel del Valle',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'nombre@empresa.com',
      typeLabel: 'Tipo de solución',
      projectTypes: [
        {
          value: 'booking-systems',
          label: 'Sistemas de Reservas y Turnos Directos',
        },
        {
          value: 'ecommerce-catalogs',
          label: 'E-Commerce y Catálogos de Conversión',
        },
        {
          value: 'workflow-automation',
          label: 'Automatización de Flujos e Integraciones (n8n)',
        },
        {
          value: 'backend-data-bi',
          label: 'Backend, Bases de Datos y Dashboards (SQL / Power BI)',
        },
      ],
      notesLabel: 'Qué necesitás resolver',
      notesPlaceholder:
        'Describí brevemente tu objetivo, herramientas actuales (pagos, mensajería, CRM, planillas) y cuándo querés lanzar...',
      submitButton: 'Enviar consulta y agendar alcance',
    },
  },
  en: {
    pageTitle: 'Tomás Raspo — BI, Automation & Custom Web Systems',
    nav: {
      projects: 'Solutions',
      services: 'Services',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Web systems · Booking & E-Commerce · Automation & Data',
      title: 'Digital systems built to get more clients and grow your sales.',
      subtitle:
        'I help businesses capture direct bookings, increase storefront conversion, and automate workflows or reporting with SQL, n8n, and tailored web engineering.',
      primaryCta: 'Request a fast scope',
      secondaryCta: 'Explore solutions',
      billingNote:
        'English (B2) & Spanish · Experience across Argentina, Portugal & Italy · Upwork, WhatsApp, Payoneer or local invoicing',
    },
    projects: {
      heading: 'Customizable solutions',
      label: '01 — Tailored to your workflow',
      previewLabel: 'Preview',
      captureHint: 'Image in public',
      demoAccess: 'Sample login',
      userLabel: 'user',
      passLabel: 'password',
      openDemo: 'View build',
      sourceCode: 'Source code',
    },
    services: {
      heading: 'What I build',
      label: '02 — End-to-end delivery · Clear scope',
      deliverablePrefix: 'Deliverables:',
      ctaText: 'Scope this service',
    },
    whyMe: {
      heading: 'Why work with me',
      label: '03 — International reach · Low friction',
      items: [
        {
          title: 'Commercial clarity & functional analysis',
          detail:
            'Every build starts with business rules, conversion or booking friction, and operational KPIs so your team gets a tool that pays off quickly.',
        },
        {
          title: 'Experience in Argentina, Portugal & Italy',
          detail:
            'Proven cross-cultural and remote collaboration across time zones in fluent English (B2) and native Spanish.',
        },
        {
          title: 'Flexible international & local billing',
          detail:
            'Seamless contracting and payments via Upwork, WhatsApp, Payoneer, or local invoicing—removing procurement friction for global and regional clients.',
        },
        {
          title: 'Clean architecture ready to expand',
          detail:
            'Practical web apps, n8n workflow automation, and SQL/Power BI reporting built on maintainable foundations without costly rewrites.',
        },
      ],
    },
    references: {
      heading: 'References & endorsements',
      label: '04 — Reliable delivery & international track record',
      ctaText: 'Request a fast scope',
    },
    contact: {
      label: '05 — Contact',
      heading: 'Start your project.',
      subtitle:
        'Share what you need to solve, your target timeline, and your preferred contracting or billing channel (Upwork, WhatsApp, Payoneer, or local invoicing).',
      billingSummary:
        'Working in English (B2) & Spanish · Flexible overlap across Americas and European time zones.',
      sentTitle: 'Inquiry received',
      sentBody: (name, projectTypeLabel) =>
        `Thanks, ${name}. I will review your brief on ${projectTypeLabel.toLowerCase()} and follow up with clear next steps.`,
      sendAnother: 'Send another inquiry',
      nameLabel: 'Name or business',
      namePlaceholder: 'e.g. Valley Boutique Hotel',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@company.com',
      typeLabel: 'Solution type',
      projectTypes: [
        {
          value: 'booking-systems',
          label: 'Direct Booking & Appointment Systems',
        },
        {
          value: 'ecommerce-catalogs',
          label: 'Conversion-Ready E-Commerce & Smart Catalogs',
        },
        {
          value: 'workflow-automation',
          label: 'Workflow Automation & API Integrations (n8n)',
        },
        {
          value: 'backend-data-bi',
          label: 'Backend, Databases & Operational Dashboards (SQL / Power BI)',
        },
      ],
      notesLabel: 'What do you need to solve?',
      notesPlaceholder:
        'Briefly outline your goal, current tools (payments, messaging, CRM, spreadsheets), and target launch window...',
      submitButton: 'Send inquiry & book scope call',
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
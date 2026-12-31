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
    pageTitle: 'TR Digital Studio | Automatización, IA, datos y seguridad operativa',
    nav: {
      projects: 'Soluciones',
      services: 'Qué hacemos',
      contact: 'Contacto',
    },
    hero: {
      eyebrow: 'Automatización e IA · Limpieza de datos · Seguridad · Predictibilidad',
      title: 'Datos confiables y automatización para reducir costos y decidir con predictibilidad.',
      subtitle:
        'Integramos herramientas con procesos reales para impulsar tus ventas, ordenar información y proteger la privacidad y seguridad de tus datos sin depender de tareas manuales.',
      primaryCta: 'Contanos tu proyecto',
      secondaryCta: 'Ver soluciones',
      billingNote:
        'Idioma español e inglés (C1) · Experiencia en Argentina, Portugal e Italia · Upwork, WhatsApp, Payoneer o factura local',
    },
    projects: {
      heading: 'Dos líneas de solución según tu operación',
      label: '01 · Sistemas por hora y alojamientos por noche',
      previewLabel: 'Vista previa',
      captureHint: 'Imagen en public',
      demoAccess: 'Acceso de prueba',
      userLabel: 'usuario',
      passLabel: 'clave',
      openDemo: 'Ver solución',
      sourceCode: 'Código fuente',
    },
    services: {
      heading: 'Qué hacemos',
      label: '02 · Integración, datos y criterio de negocio',
      deliverablePrefix: 'Incluye:',
      ctaText: 'Consultar por este servicio',
    },
    whyMe: {
      heading: 'Cómo trabajamos',
      label: '03 · Criterio de negocio y capacidad analítica',
      items: [
        {
          title: 'Criterio de negocio y capacidad analítica',
          detail:
            'Integramos herramientas con procesos reales mediante limpieza de datos, automatización e IA para transformar tu operación en información clara y predictibilidad.',
        },
        {
          title: 'Protección de privacidad y seguridad de datos',
          detail:
            'Aplicamos buenas prácticas de seguridad, accesos controlados y entornos ordenados para proteger la privacidad e integridad de los datos de tu negocio.',
        },
        {
          title: 'Comunicación, colaboración e idioma (C1)',
          detail:
            'Trabajo remoto con equipos de Argentina, Portugal e Italia, enfocado en comunicación clara, colaboración y tareas interactivas que generan valor real.',
        },
        {
          title: 'Autonomía y aprendizaje continuo',
          detail:
            'Arquitecturas preparadas para actualizar, escalar y sumar nuevas integraciones sin rehacer lo que ya funciona. Pagás por Upwork, WhatsApp, Payoneer o factura local.',
        },
      ],
    },
    references: {
      heading: 'Recomendaciones',
      label: '04 · Respaldo profesional',
      ctaText: 'Contanos tu proyecto',
    },
    contact: {
      label: '05 · Contacto',
      heading: 'Ordenemos tus datos y procesos.',
      subtitle:
        'Contanos qué necesitás mejorar en costos, ventas o predictibilidad y definimos el siguiente paso.',
      billingSummary:
        'Comunicación en español e inglés (C1) · Horarios compatibles con Latinoamérica, Europa y Norteamérica.',
      sentTitle: 'Recibimos tu consulta',
      sentBody: (name, projectTypeLabel) =>
        `Gracias, ${name}. Vamos a revisar tu consulta sobre ${projectTypeLabel.toLowerCase()} con enfoque analítico y te respondemos con los próximos pasos.`,
      sendAnother: 'Enviar otra consulta',
      nameLabel: 'Nombre o negocio',
      namePlaceholder: 'Ej. Clínica del Centro o Hotel del Valle',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'nombre@empresa.com',
      typeLabel: 'Categoría de tu negocio',
      projectTypes: [
        { value: 'hourly-systems', label: 'Clínicas y sistemas por hora (turnos, citas y ausentismo)' },
        { value: 'nightly-hospitality', label: 'Alojamientos por noche (hoteles, cabañas y reservas directas)' },
      ],
      notesLabel: 'Qué necesitás resolver',
      notesPlaceholder:
        'Contanos qué herramientas usás hoy, qué tareas querés automatizar o qué datos necesitás limpiar y analizar...',
      submitButton: 'Enviar consulta',
    },
  },
  en: {
    pageTitle: 'TR Digital Studio | Automation, AI, data and operational security',
    nav: {
      projects: 'Solutions',
      services: 'What we do',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Automation & AI · Data cleaning · Security · Predictability',
      title: 'Reliable data and automation to reduce costs and decide with predictability.',
      subtitle:
        'We integrate tools with real processes to support sales, clean operational data and protect data privacy and security without manual work.',
      primaryCta: 'Tell us about your project',
      secondaryCta: 'View solutions',
      billingNote:
        'English (C1) and Spanish · Experience in Argentina, Portugal and Italy · Upwork, WhatsApp, Payoneer or local invoice',
    },
    projects: {
      heading: 'Two solution tracks for your operation',
      label: '01 · Hourly systems and nightly hospitality',
      previewLabel: 'Preview',
      captureHint: 'Image in public',
      demoAccess: 'Demo login',
      userLabel: 'user',
      passLabel: 'password',
      openDemo: 'View solution',
      sourceCode: 'Source code',
    },
    services: {
      heading: 'What we do',
      label: '02 · Integration, data and business judgment',
      deliverablePrefix: 'Includes:',
      ctaText: 'Ask about this service',
    },
    whyMe: {
      heading: 'How we work',
      label: '03 · Business judgment and analytical capability',
      items: [
        {
          title: 'Business judgment and analytical capability',
          detail:
            'We integrate tools with real processes using data cleaning, automation and AI to turn daily operations into clear, predictable decisions.',
        },
        {
          title: 'Data privacy and security protection',
          detail:
            'We apply security best practices, controlled access and structured environments to protect your business data privacy and integrity.',
        },
        {
          title: 'Communication, collaboration and language (C1)',
          detail:
            'Remote experience with teams in Argentina, Portugal and Italy, focused on clear communication, collaboration and interactive tasks.',
        },
        {
          title: 'Autonomy and continuous learning',
          detail:
            'Systems built to update, scale and add new integrations without starting over. Pay via Upwork, WhatsApp, Payoneer or local invoice.',
        },
      ],
    },
    references: {
      heading: 'Recommendations',
      label: '04 · Professional endorsement',
      ctaText: 'Tell us about your project',
    },
    contact: {
      label: '05 · Contact',
      heading: 'Let’s bring clarity to your data and processes.',
      subtitle:
        'Tell us what you want to improve in costs, sales or predictability and we will outline the next steps.',
      billingSummary:
        'English (C1) and Spanish communication · Hours overlapping with the Americas and Europe.',
      sentTitle: 'Got your message',
      sentBody: (name, projectTypeLabel) =>
        `Thanks, ${name}. We will review your inquiry about ${projectTypeLabel.toLowerCase()} with an analytical approach and reply with the next steps.`,
      sendAnother: 'Send another message',
      nameLabel: 'Name or business',
      namePlaceholder: 'e.g. Valley Clinic or Boutique Hotel',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@company.com',
      typeLabel: 'Business category',
      projectTypes: [
        { value: 'hourly-systems', label: 'Clinics and hourly systems (appointments, scheduling & no-shows)' },
        { value: 'nightly-hospitality', label: 'Nightly accommodations (hotels, cabins & direct bookings)' },
      ],
      notesLabel: 'What do you need to solve?',
      notesPlaceholder:
        'Tell us what tools you use today, which tasks to automate or what data needs cleaning and analysis...',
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

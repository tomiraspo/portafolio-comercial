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
    pageTitle: 'TR Digital Studio | Automatizacion, IA, datos y seguridad operativa',
    nav: {
      projects: 'Soluciones',
      services: 'Que hacemos',
      contact: 'Contacto',
    },
    hero: {
      eyebrow: 'Automatizacion e IA · Limpieza de datos · Seguridad · Predictibilidad',
      title: 'Datos confiables y automatizacion para reducir costos y decidir con predictibilidad.',
      subtitle:
        'Integramos herramientas con procesos reales para impulsar ventas, ordenar informacion y proteger la privacidad y seguridad de tus datos sin tareas manuales.',
      primaryCta: 'Contanos tu proyecto',
      secondaryCta: 'Ver soluciones',
      billingNote:
        'Espanol e ingles (C1) · Experiencia en Argentina, Portugal e Italia · Upwork, WhatsApp, Payoneer o factura local',
    },
    projects: {
      heading: 'Dos lineas de solucion para tu operacion',
      label: '01 · Sistemas por hora y alojamientos por noche',
      previewLabel: 'Vista previa',
      captureHint: 'Imagen en public',
      demoAccess: 'Acceso de prueba',
      userLabel: 'usuario',
      passLabel: 'clave',
      openDemo: 'Ver solucion',
      sourceCode: 'Codigo fuente',
    },
    services: {
      heading: 'Que hacemos',
      label: '02 · Integracion, datos y criterio de negocio',
      deliverablePrefix: 'Incluye:',
      ctaText: 'Consultar por este servicio',
    },
    whyMe: {
      heading: 'Como trabajamos',
      label: '03 · Criterio de negocio y capacidad analitica',
      items: [
        {
          title: 'Criterio de negocio y capacidad analitica',
          detail:
            'Integramos herramientas con procesos reales mediante limpieza de datos, automatizacion e IA para dar predictibilidad operativa.',
        },
        {
          title: 'Proteccion de privacidad y seguridad de datos',
          detail:
            'Aplicamos buenas practicas de seguridad, accesos controlados y entornos ordenados para proteger la privacidad e integridad de tus datos.',
        },
        {
          title: 'Comunicacion, colaboracion e idioma (C1)',
          detail:
            'Trabajo remoto con equipos de Argentina, Portugal e Italia, con comunicacion clara, colaboracion y tareas interactivas.',
        },
        {
          title: 'Autonomia y aprendizaje continuo',
          detail:
            'Sistemas listos para actualizar y escalar sin rehacer todo. Paga por Upwork, WhatsApp, Payoneer o factura local.',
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
        'Contanos que necesitas mejorar en costos, ventas o predictibilidad y definimos el siguiente paso.',
      billingSummary:
        'Comunicacion en espanol e ingles (C1) · Horarios compatibles con Latinoamerica, Europa y Norteamerica.',
      sentTitle: 'Recibimos tu consulta',
      sentBody: (name, projectTypeLabel) =>
        `Gracias, ${name}. Revisaremos tu consulta sobre ${projectTypeLabel.toLowerCase()} con enfoque analitico y te responderemos con los proximos pasos.`,
      sendAnother: 'Enviar otra consulta',
      nameLabel: 'Nombre o negocio',
      namePlaceholder: 'Ej. Clinica del Centro o Hotel del Valle',
      emailLabel: 'Correo electronico',
      emailPlaceholder: 'nombre@empresa.com',
      typeLabel: 'Categoria de tu negocio',
      projectTypes: [
        { value: 'booking-systems', label: 'Clinicas y sistemas por hora (turnos y ausentismo)' },
        { value: 'workflow-automation', label: 'Alojamientos por noche (hoteles, cabanas y reservas)' },
      ],
      notesLabel: 'Que necesitas resolver',
      notesPlaceholder:
        'Contanos que herramientas usas hoy, que automatizar o que datos limpiar y analizar...',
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
            'We integrate tools with real processes using data cleaning, automation and AI to turn operations into predictable decisions.',
        },
        {
          title: 'Data privacy and security protection',
          detail:
            'We apply security best practices, controlled access and structured environments to protect data privacy and integrity.',
        },
        {
          title: 'Communication, collaboration and language (C1)',
          detail:
            'Remote experience with teams in Argentina, Portugal and Italy, focused on clear communication, collaboration and interactive tasks.',
        },
        {
          title: 'Autonomy and continuous learning',
          detail:
            'Systems built to update and scale without starting over. Pay via Upwork, WhatsApp, Payoneer or local invoice.',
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
      heading: "Let's bring clarity to your data and processes.",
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
        { value: 'booking-systems', label: 'Clinics and hourly systems (appointments and no-shows)' },
        { value: 'workflow-automation', label: 'Nightly accommodations (hotels, cabins and bookings)' },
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

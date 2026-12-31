import type {
  ProjectCaseStudy,
  ReferenceEndorsement,
  ServicePillar,
} from '../types/portfolio';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'clinic-appointments-system',
    featured: true,
    serviceCategory: 'booking-systems',
    category: 'Clínicas y sistemas por hora',
    categoryEn: 'Clinics & Hourly Systems',
    title: 'Sistema Web de Turnos, Datos y Control de Ausentismo',
    titleEn: 'Web Appointment, Data & No-Show Control System',
    problem:
      'Turnos coordinados manualmente que generan demoras, ausencias no previstas y datos sucios que impiden anticipar la demanda diaria.',
    problemEn:
      'Manually coordinated appointments that cause delays, unplanned no-shows, and messy data that prevent forecasting daily demand.',
    solution:
      'Agenda online estructurada con base de datos relacional, limpieza de datos, automatización de avisos y panel operativo en entorno seguro.',
    solutionEn:
      'Structured online scheduling with a relational database, data cleaning, automated reminders, and an operational panel in a secure environment.',
    impact:
      'Aumenta la predictibilidad de la agenda, reduce costos por ausentismo y protege la privacidad y seguridad de los datos.',
    impactEn:
      'Increases schedule predictability, reduces no-show costs, and protects data privacy and security.',
    customizableNote: 'Adaptable a clínicas, consultorios y servicios con agenda por hora.',
    customizableNoteEn: 'Adaptable to clinics, practices, and hourly service teams.',
    stack: ['.NET', 'Blazor', 'SQL Server', 'Docker'],
    imageUrl: '/screenshots/turnos.png',
    liveUrl: 'https://161-35-93-46.sslip.io/Identity/Account/Login',
  },
  {
    id: 'direct-booking-platform',
    featured: true,
    serviceCategory: 'booking-systems',
    category: 'Alojamientos por noche · Reservas directas',
    categoryEn: 'Nightly Accommodations · Direct Bookings',
    title: 'Motor de Reservas Directas para Hoteles y Cabañas',
    titleEn: 'Direct Booking Engine for Hotels & Cabins',
    problem:
      'Dependencia de portales con comisiones altas y consultas manuales que frenan ventas directas y generan desorden en tarifas y disponibilidad.',
    problemEn:
      'Reliance on high-commission portals and manual messages that slow down direct sales and create friction around rates and availability.',
    solution:
      'Plataforma web de reservas por noche con disponibilidad en tiempo real, flujo directo de cierre y estructura lista para integrar automatizaciones y reportes.',
    solutionEn:
      'Nightly web booking platform with real-time availability, direct conversion flow, and a structure ready to integrate automation and reporting.',
    impact:
      'Impulsa ventas directas, reduce comisiones de terceros y ordena la información para decidir con mayor predictibilidad.',
    impactEn:
      'Boosts direct sales, cuts third-party commissions, and organizes data for more predictable decisions.',
    customizableNote: 'Personalizable a tarifas, temporadas, cabañas, hoteles y marca del cliente.',
    customizableNoteEn: 'Customizable to rates, seasons, cabins, hotels, and client brand.',
    stack: ['React', 'TypeScript', 'Python', 'Tailwind CSS'],
    imageUrl: '/images/hotel.png',
    liveUrl: 'https://hotel-reserva-mvp.vercel.app/',
  },
  {
    id: 'financial-operational-control',
    featured: true,
    serviceCategory: 'backend-data-bi',
    category: 'Datos · Limpieza y Predictibilidad',
    categoryEn: 'Data · Cleaning & Predictability',
    title: 'Torre de Control Operativo, Automatización y BI',
    titleEn: 'Operational Control, Automation & BI Hub',
    problem:
      'Información repartida en planillas y sistemas desconectados que impide confiar en los datos, detectar fugas de costos o actuar a tiempo.',
    problemEn:
      'Data scattered across spreadsheets and disconnected tools that prevents trusting metrics, spotting cost leaks, or acting on time.',
    solution:
      'Limpieza de datos y modelado SQL con vistas confiables, alertas automatizadas con n8n e IA y tableros ejecutivos en Power BI.',
    solutionEn:
      'Data cleaning and SQL modeling with reliable views, automated alerts via n8n and AI, and executive Power BI dashboards.',
    impact:
      'Brinda capacidad analítica real, criterios claros de negocio y visibilidad temprana sobre caja, ventas y desvíos operativos.',
    impactEn:
      'Delivers real analytical capability, clear business judgment, and early visibility into cash flow, sales, and operational deviations.',
    customizableNote: 'Configurable a indicadores, alertas y orígenes de datos de cada operación.',
    customizableNoteEn: 'Configurable to KPIs, alerts, and data sources for each operation.',
    stack: ['SQL', 'MySQL', 'Power BI', 'n8n'],
    imageUrl: '/screenshots/financial-control.png',
  },
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'booking-systems',
    title: 'Sistemas por Hora y Alojamientos por Noche',
    titleEn: 'Hourly Systems & Nightly Accommodations',
    tag: 'Ventas directas · Menos comisiones',
    tagEn: 'Direct sales · Lower commissions',
    solution:
      'Implemento sistemas de turnos para clínicas y motores de reserva directa para hoteles o cabañas, integrando herramientas con procesos reales para ordenar tu agenda y aumentar ventas sin intermediarios.',
    solutionEn:
      'I build appointment systems for clinics and direct booking engines for hotels or cabins, integrating tools with real processes to structure scheduling and grow direct sales.',
    deliverables: [
      'Flujo de turnos o reservas por noche',
      'Reglas de disponibilidad y tarifas',
      'Confirmaciones y alertas automáticas',
      'Estructura lista para actualizar y escalar',
    ],
    deliverablesEn: [
      'Hourly or nightly booking flow',
      'Availability and rate rules',
      'Automated confirmations and alerts',
      'Structure ready to update and scale',
    ],
  },
  {
    id: 'workflow-automation',
    title: 'Automatización de Procesos e IA (n8n)',
    titleEn: 'Process Automation & AI (n8n)',
    tag: 'Autonomía · Cero carga manual',
    tagEn: 'Autonomy · Zero manual entry',
    solution:
      'Conecto formularios, correo, mensajería, planillas, pagos y CRM mediante n8n, APIs e IA aplicada para eliminar tareas repetitivas, reducir costos operativos y responder más rápido.',
    solutionEn:
      'I connect forms, email, messaging, spreadsheets, payments, and CRMs using n8n, APIs, and applied AI to eliminate repetitive work, cut operational costs, and respond faster.',
    deliverables: [
      'Flujos n8n documentados',
      'Integración real vía API / webhooks',
      'Alertas y sincronización automática',
      'Pruebas, control de errores y autonomía',
    ],
    deliverablesEn: [
      'Documented n8n workflows',
      'Real API and webhook integrations',
      'Automated alerts and data sync',
      'Testing, error handling, and autonomy',
    ],
  },
  {
    id: 'backend-data-bi',
    title: 'Limpieza de Datos, BI y Predictibilidad (SQL / Power BI)',
    titleEn: 'Data Cleaning, BI & Predictability (SQL / Power BI)',
    tag: 'Capacidad analítica · Criterio de negocio',
    tagEn: 'Analytical capability · Business judgment',
    solution:
      'Ordeno y limpio bases de datos relacionales para construir tableros ejecutivos en SQL y Power BI que permitan confiar en los números, anticipar escenarios y reducir la incertidumbre.',
    solutionEn:
      'I clean and structure relational databases to build executive dashboards in SQL and Power BI so you can trust the numbers, anticipate scenarios, and reduce uncertainty.',
    deliverables: [
      'Limpieza y modelado en SQL',
      'Tableros KPI en Power BI',
      'Métricas de costos, ventas y ausentismo',
      'Alertas para decisiones con predictibilidad',
    ],
    deliverablesEn: [
      'Data cleaning and SQL modeling',
      'Power BI KPI dashboards',
      'Cost, sales, and no-show metrics',
      'Alerts for predictable decision-making',
    ],
  },
  {
    id: 'security-governance',
    title: 'Seguridad y Privacidad de Datos (Docker)',
    titleEn: 'Data Security & Privacy (Docker)',
    tag: 'Respaldo técnico · Entorno confiable',
    tagEn: 'Technical rigor · Reliable setup',
    solution:
      'Aplico buenas prácticas para proteger la privacidad y seguridad de los datos: accesos controlados, variables protegidas, contenedores aislados en Docker y copias de seguridad ordenadas.',
    solutionEn:
      'I apply best practices to protect data privacy and security: controlled access, protected credentials, isolated Docker containers, and structured backups.',
    deliverables: [
      'Control de accesos por rol',
      'Protección de claves y variables',
      'Despliegue ordenado en Docker',
      'Copias de seguridad y mantenimiento',
    ],
    deliverablesEn: [
      'Role-based access control',
      'Credential and env protection',
      'Structured Docker deployment',
      'Backups and ongoing maintenance',
    ],
  },
];

export type ReferenceDisplayLang = 'pt' | 'it' | 'en';

export interface LocalizedReferenceEndorsement extends ReferenceEndorsement {
  displayLang: ReferenceDisplayLang;
}

export const REFERENCES: LocalizedReferenceEndorsement[] = [
  {
    id: 'peer-portugal-brazil',
    displayLang: 'pt',
    author: 'Mariane Cruz · Brasil / Portugal',
    role: 'Colaboración en equipo · Cumplimiento y ejecución',
    roleEn: 'Team collaboration · Reliable delivery & execution',
    regionContext: 'Equipo internacional en Portugal (2024)',
    regionContextEn: 'International team in Portugal (2024)',
    credentialBadge: 'Referencia de compañera · PT / BR',
    credentialBadgeEn: 'Peer Endorsement · PT / BR',
    quote:
      'Destaca por su puntualidad, orden y compromiso constante para entregar cada etapa a tiempo. Un perfil confiable con el que da tranquilidad trabajar a distancia.',
    quoteEn:
      'Stands out for punctuality, structure, and steady commitment to delivering every milestone on time. A dependable partner you can trust in remote collaboration.',
  },
  {
    id: 'letter-italy',
    displayLang: 'it',
    author: 'ITES "Alberto Pitentino" · Mantova, Italia',
    role: 'Carta de referencia institucional (inglés e italiano)',
    roleEn: 'Formal institutional reference letter (English & Italian)',
    regionContext: 'Respaldo oficial en Italia (2025)',
    regionContextEn: 'Official endorsement in Italy (2025)',
    credentialBadge: 'Carta oficial verificable · IT (EN / IT)',
    credentialBadgeEn: 'Verified Official Letter · IT (EN / IT)',
    quote:
      'Avala su rápida adaptación en entornos internacionales, comunicación clara entre perfiles diversos y criterio práctico aplicando inteligencia artificial y mejora de procesos.',
    quoteEn:
      'Endorses his fast adaptability in international settings, clear communication across stakeholders, and practical judgment applying AI and structured workflows.',
  },
  {
    id: 'leadership-aiesec',
    displayLang: 'en',
    author: 'AIESEC Leadership Development',
    role: 'Coordinación y liderazgo en proyectos internacionales',
    roleEn: 'Leadership & coordination in international initiatives',
    regionContext: 'Portugal (2024) · Italia (2025)',
    regionContextEn: 'Portugal (2024) · Italy (2025)',
    credentialBadge: 'Liderazgo internacional · Credenciales verificables',
    credentialBadgeEn: 'Global Leadership · Verified Credentials',
    quote:
      'Respalda su autonomía para organizar prioridades, alinear equipos multiculturales y llevar objetivos a producción sin depender de microgestión.',
    quoteEn:
      'Backs his autonomy to organize priorities, align cross-cultural teams, and drive deliverables to completion without micromanagement.',
  },
];

import type {
  ProjectCaseStudy,
  ReferenceEndorsement,
  ServicePillar,
} from '../types/portfolio';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'direct-booking-platform',
    featured: true,
    serviceCategory: 'booking-systems',
    category: 'Reservas Directas · Web',
    categoryEn: 'Direct Bookings · Web',
    title: 'Motor de Reservas Directas para Alojamientos',
    titleEn: 'Direct Booking Engine for Properties',
    problem:
      'Dependencia de portales con comisiones altas y consultas manuales por mensaje que frenan reservas confirmadas.',
    problemEn:
      'Reliance on high-commission portals and manual back-and-forth messages that slow down confirmed bookings.',
    solution:
      'Plataforma web de reservas con disponibilidad en tiempo real, selección de unidades y flujo directo hacia cierre y confirmación.',
    solutionEn:
      'Web booking platform with real-time availability, unit selection, and a streamlined reservation flow toward confirmation.',
    impact:
      'Reduce comisiones de terceros y acelera reservas directas; adaptable a tarifas, temporadas y reglas de cada propiedad.',
    impactEn:
      'Cuts third-party commission drag and speeds up direct bookings; customizable to property rates, seasons, and rules.',
    customizableNote: 'Personalizable a tarifas, políticas y marca del cliente.',
    customizableNoteEn: 'Customizable to client rates, policies, and brand.',
    stack: ['React', 'TypeScript', 'Python', 'Tailwind CSS'],
    imageUrl: '/images/hotel.png',
    liveUrl: 'https://hotel-reserva-mvp.vercel.app/',
  },
  {
    id: 'clinic-appointments-system',
    featured: true,
    serviceCategory: 'booking-systems',
    category: 'Turnos & Gestión Operativa',
    categoryEn: 'Appointments & Operations',
    title: 'Sistema Web de Turnos con Agenda y Control',
    titleEn: 'Web Appointment & Scheduling System',
    problem:
      'Turnos coordinados a mano que generan esperas, ausencias y desorden en la recepción diaria.',
    problemEn:
      'Manually coordinated appointments that cause waiting bottlenecks, no-shows, and front-desk friction.',
    solution:
      'Reserva online ordenada, estados de agenda claros, base de datos relacional y panel operativo para el equipo.',
    solutionEn:
      'Structured online scheduling, clear appointment statuses, relational database, and an operational team panel.',
    impact:
      'Ordena la atención diaria y centraliza la agenda en un entorno listo para producción.',
    impactEn:
      'Streamlines daily scheduling and centralizes operations in a production-ready environment.',
    customizableNote: 'Arquitectura lista para adaptar a consultorios, servicios o equipos.',
    customizableNoteEn: 'Architecture ready to adapt to clinics, services, or teams.',
    stack: ['.NET', 'Blazor', 'SQL Server', 'Docker'],
    imageUrl: '/screenshots/turnos.png',
    liveUrl: 'https://161-35-93-46.sslip.io/Identity/Account/Login',
  },
  {
    id: 'specialty-ecommerce-storefront',
    featured: true,
    serviceCategory: 'ecommerce-catalogs',
    category: 'E-Commerce · Catálogo',
    categoryEn: 'E-Commerce · Catalog',
    title: 'Tienda Online y Catálogo de Alta Conversión',
    titleEn: 'Conversion-Ready Specialty Storefront',
    problem:
      'Catálogos dispersos o lentos que dificultan comparar productos, actualizar precios y cerrar pedidos online.',
    problemEn:
      'Scattered or slow catalogs that make it hard to compare items, keep prices current, and complete orders.',
    solution:
      'Tienda digital enfocada en claridad de producto, filtros ágiles, flujo de pedido directo y estructura lista para escalar catálogo.',
    solutionEn:
      'Digital storefront focused on product clarity, fast filtering, direct order flow, and structured catalog scalability.',
    impact:
      'Mejora la conversión del catálogo y simplifica ajustes de precios y stock; adaptable a distintos rubros y medios de pago.',
    impactEn:
      'Improves catalog conversion and simplifies price and stock updates; adaptable to product lines and payment flows.',
    customizableNote: 'Adaptable a líneas de producto, precios y reglas de venta.',
    customizableNoteEn: 'Adaptable to product lines, pricing, and sales rules.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    imageUrl: '/screenshots/pisco-catalog.png',
    liveUrl: 'https://piscos-react-indol.vercel.app',
  },
  {
    id: 'financial-operational-control',
    featured: true,
    serviceCategory: 'backend-data-bi',
    category: 'Datos · Control Operativo',
    categoryEn: 'Data · Operational Control',
    title: 'Torre de Control Financiero y Operativo',
    titleEn: 'Financial & Operational Control Hub',
    problem:
      'Datos repartidos en planillas y sistemas desconectados que retrasan el seguimiento de cobros, pagos y desvíos operativos.',
    problemEn:
      'Data scattered across spreadsheets and disconnected tools that delay tracking receivables, payables, and operational alerts.',
    solution:
      'Modelo de datos estructurado con consultas y vistas SQL, alertas automatizadas de flujos y tableros ejecutivos de control.',
    solutionEn:
      'Structured data model with SQL views, automated workflow alerts, and executive control dashboards.',
    impact:
      'Da visibilidad temprana sobre vencimientos, caja y operación; configurable a procesos administrativos y reportes de cada empresa.',
    impactEn:
      'Gives early visibility into due dates, cash flow, and operations; configurable to company workflows and KPIs.',
    customizableNote: 'Configurable a indicadores, alertas y orígenes de datos del negocio.',
    customizableNoteEn: 'Configurable to business KPIs, alerts, and data sources.',
    stack: ['SQL', 'MySQL', 'Power BI', 'n8n'],
    imageUrl: '/screenshots/financial-control.png',
  },
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'booking-systems',
    title: 'Sistemas de Reservas y Turnos Directos',
    titleEn: 'Direct Booking & Appointment Systems',
    tag: 'Menos comisiones · Agenda directa',
    tagEn: 'Lower commissions · Direct scheduling',
    solution:
      'Implemento flujos de reserva y agendamiento web conectados a disponibilidad real, reglas de horarios o tarifas y confirmaciones automatizadas para que cierres más sin depender de intermediarios.',
    solutionEn:
      'I build web booking and appointment flows backed by real-time availability, rate or slot rules, and automated confirmations so you capture more direct demand with fewer intermediaries.',
    deliverables: [
      'Flujo de reserva o turno',
      'Reglas de disponibilidad',
      'Confirmaciones automáticas',
      'Adaptación a marca y negocio',
    ],
    deliverablesEn: [
      'Booking or scheduling flow',
      'Availability & rate rules',
      'Automated confirmations',
      'Brand & workflow customization',
    ],
  },
  {
    id: 'ecommerce-catalogs',
    title: 'E-Commerce y Catálogos de Conversión',
    titleEn: 'Conversion-Ready E-Commerce & Smart Catalogs',
    tag: 'Venta clara · Actualización ágil',
    tagEn: 'Clear buying path · Fast updates',
    solution:
      'Diseño y desarrollo tiendas online y catálogos estructurados con navegación rápida, fichas claras y procesos de pedido simples para facilitar la compra y mantener precios y stock al día.',
    solutionEn:
      'I build structured storefronts and smart catalogs with fast filtering, clear product specs, and friction-light order flows that make buying easy and keep pricing and stock maintainable.',
    deliverables: [
      'Catálogo filtrable y responsive',
      'Flujo de carrito o consulta directa',
      'Estructura fácil de actualizar',
      'Integración con medios de pago',
    ],
    deliverablesEn: [
      'Filterable responsive catalog',
      'Cart or direct inquiry flow',
      'Maintainable price/stock structure',
      'Payment gateway integration',
    ],
  },
  {
    id: 'workflow-automation',
    title: 'Automatización de Flujos e Integraciones (n8n)',
    titleEn: 'Workflow Automation & API Integrations (n8n)',
    tag: 'Cero carga manual · Respuesta rápida',
    tagEn: 'Zero manual entry · Fast response',
    solution:
      'Conecto formularios web, alertas por correo o mensajería, hojas de cálculo, pasarelas de pago y CRM mediante n8n y APIs para eliminar tareas repetitivas y evitar errores humanos.',
    solutionEn:
      'I connect web forms, email or messaging alerts, spreadsheets, payment gateways, and CRMs using n8n and APIs to eliminate repetitive data entry and reduce human errors.',
    deliverables: [
      'Flujos n8n documentados',
      'Conexión API / webhooks',
      'Alertas y sincronización de datos',
      'Pruebas y manejo de errores',
    ],
    deliverablesEn: [
      'Documented n8n workflows',
      'API & webhook integrations',
      'Automated alerts & data sync',
      'Testing & error handling',
    ],
  },
  {
    id: 'backend-data-bi',
    title: 'Backend, Bases de Datos y Dashboards (SQL / Power BI)',
    titleEn: 'Backend, Databases & Operational Dashboards (SQL / Power BI)',
    tag: 'Datos confiables · Decisión con métricas',
    tagEn: 'Reliable data · Metric-driven action',
    solution:
      'Estructuro bases de datos relacionales, servicios backend y tableros operativos en SQL y Power BI para centralizar información clave, automatizar avisos y controlar ventas, turnos o flujo de caja.',
    solutionEn:
      'I structure relational databases, backend services, and operational dashboards with SQL and Power BI to centralize key business data, trigger alerts, and track sales, bookings, or cash flow.',
    deliverables: [
      'Esquema y vistas SQL',
      'Endpoints o lógica de negocio',
      'Tableros KPI en Power BI',
      'Alertas de control operativo',
    ],
    deliverablesEn: [
      'SQL schema & reporting views',
      'Backend APIs & business logic',
      'Power BI KPI dashboards',
      'Operational alert rules',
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

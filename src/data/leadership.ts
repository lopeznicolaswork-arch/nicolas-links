import { LeadershipRole } from '../types';

export const leadershipData: LeadershipRole[] = [
  {
    id: 'ucsur-mentor',
    badge: 'UCSUR × HP · CIENTÍFICAHACK',
    subBadge: 'Nov 2026',
    title: 'Mentor Oficial de Innovación & Producto',
    description:
      'Mentor oficial invitado en hackathon interuniversitaria (certificado firmado por decanos de Negocios e Ingeniería UCSUR), guiando validación de problema real, arquitectura MVP y defensa ejecutiva:',
    bullets: [
      'Mentoría profunda al equipo finalista «Caserita» (IA multimodal para control de stock en bodegas).',
      'Diagnóstico en mesa de adopción operativa y storytelling comercial ante jurado.',
    ],
    footerCategory: 'Mentoría Oficial',
    footerStatus: 'Certificado',
    themeColor: 'teal',
  },
  {
    id: 'utp-isc',
    badge: 'UTP ISC · SCALE',
    subBadge: 'Nov 2026',
    title: 'Ponente Taller #2 MVP & Mentor Técnico 1:1',
    description:
      'Facilitador invitado del Impact Startup Competition (desafío Amazonía Viva) con el taller «De la Idea al MVP Real» y sesiones de mentoría 1 a 1 para equipos emprendedores:',
    bullets: [
      'Metodología «Los 3 Golpes»: fricción en campo, Tijera MVP (-80% pantallas) y ROI AS-IS / TO-BE en Soles.',
      'Diseño de flujos resilientes WhatsApp/PWA offline y arquitectura serverless de costo cero en reposo.',
    ],
    footerCategory: 'Taller & Mentorías 1:1',
    footerStatus: 'Ejecutado',
    themeColor: 'blue',
  },
  {
    id: 'lead-utp',
    badge: 'LEAD UTP',
    subBadge: 'Pilar de Liderazgo',
    title: 'Miembro Destacado & Facilitador LEAD War Room',
    description:
      'Referente en liderazgo universitario trasladando marcos de alta competencia a simulaciones reales de toma de decisiones y formación de células de hackathon:',
    bullets: [
      'Diseño y facilitación de «LEAD War Room» combinando Institutional Voids (Khanna) y Pirámide de Minto.',
      'Ponencia de estrategia técnica sobre podio AWS & Kiro y optimización cuántica IBM Quantum.',
    ],
    footerCategory: 'Gobernanza & Oratoria Ejecutiva',
    footerStatus: 'Top Member',
    themeColor: 'indigo',
  },
  {
    id: 'ieee-wie',
    badge: 'IEEE WIE UTP · CONEII CUSCO',
    subBadge: 'Divulgación & Congreso',
    title: 'Redactor Científico (WIE Explora) & CONEII Cusco 2026',
    description:
      'Autor y analista técnico en el Comité de Investigación de IEEE Women in Engineering (WIE UTP), complementado con formación congresal nacional en Ingeniería Industrial:',
    bullets: [
      'Artículo técnico sobre movilidad científica hacia Purdue University (FlexiLab, sensórica flexible y ODS 4–5).',
      'Participación certificada en CONEII Cusco 2026 (CIP / SILATAM, agosto 2026).',
    ],
    footerCategory: 'Investigación STEM & Congreso',
    footerStatus: 'Activo',
    themeColor: 'pink',
  },
];

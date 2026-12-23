import { NoduxTab } from '../types';

export const noduxTabsData: NoduxTab[] = [
  {
    id: 'demos',
    label: '1. Demos y Prototipos en Vivo (4)',
    iconName: 'LayoutGrid',
    platforms: [
      {
        title: 'Sillón Vivo V5 — Clínicas Estética & Dental',
        category: 'Demo Interactiva V5',
        badge: 'DEMO M1 · RELOJ DE DINERO',
        description:
          'Capa frontal WhatsApp anti-no-show con o sin software clínico previo: comparador inmediato, lista relámpago para recuperar turnos vacíos y simulación en vivo de 12 s con impacto ROI en Soles.',
        tags: ['Demo V5 SCQA', 'Agenda Clínica', 'WhatsApp-First', 'ROI Simulado'],
        ctaText: 'Abrir Demo V5',
        ctaUrl: 'https://sillon-vivo-v4.vercel.app',
        subNote: 'Demo pública interactiva (datos simulados)',
      },
      {
        title: 'Nodux Probador Instantáneo v7.2 — Generador 10 s',
        category: 'Demo PLG en Vivo',
        badge: 'ADOPCIÓN SIN FRICCIÓN',
        description:
          'Generador interactivo con ADN propio por rubro (pollerías, restaurantes y negocios locales): catálogo visual HD, carrito directo a WhatsApp y experiencia móvil sin fricción en 2 pasos.',
        tags: ['Generador 10 s', 'ADN por Rubro', 'Carrito WhatsApp', 'Mobile-First'],
        ctaText: 'Probar en 10 s',
        ctaUrl: 'https://nodux-probador.vercel.app',
        subNote: 'Demo pública en producción (v7.2)',
      },
      {
        title: 'Nodux Valoriza — Obras & Construcción PYME',
        category: 'Prototipo en Vivo',
        badge: 'PROTOTIPO M2 · ESCUDO DE CAMPO',
        description:
          'Prototipo validado para control de caja chica y valorizaciones de obra desde foto en WhatsApp con trazabilidad criptográfica SHA-256 y bloqueos preventivos Poka-Yoke ante desvíos.',
        tags: ['Prototipo Live', 'Next.js + Supabase', 'SHA-256', 'Poka-Yoke 409'],
        ctaText: 'Abrir Prototipo',
        ctaUrl: 'https://ct-037-nodux.vercel.app',
        subNote: 'Prototipo público ConstruThon CT-037',
      },
      {
        title: 'SUNEDU Digital Operations Suite V3.2',
        category: 'Gemelo 3D · 185 págs.',
        badge: 'INGENIERÍA DE PROCESOS',
        description:
          'Gemelo operativo 3D (NavGraph, Server Locks y analizador Mura 08:00–16:00) respaldado por informe técnico de 185 págs. (10 BPMN, 50 KPIs, 50 AMEF) proyectando S/ 204,600/año de ahorro PpR.',
        tags: ['Three.js / WebGL', '10 BPMN · 50 KPIs', 'Ahorro PpR S/ 204k', 'Command Deck'],
        ctaText: 'Abrir Suite 3D',
        ctaUrl: 'https://sunedu-ops-suite.vercel.app',
        subNote: 'Informe 185 págs. · Carta 01901-2026-SUNEDU',
      },
    ],
  },
  {
    id: 'casos',
    label: '2. Casos Técnicos & Hackathons (4)',
    iconName: 'Trophy',
    platforms: [
      {
        title: 'Kiro RestQube — AWS & Kiro IAthon',
        category: '3.er Puesto Nacional AWS × ESAN',
        badge: 'PODIO NACIONAL (40+ ESCUADRAS)',
        description:
          'Arquitectura serverless desplegada con AWS Lambda, DynamoDB Single-Table y Amazon Bedrock para control operativo, FinOps y asignación optimizada ante demanda crítica.',
        tags: ['AWS Serverless', 'Bedrock', 'QUBO', 'ESAN × Fundación Romero'],
        ctaText: 'Abrir Demo AWS',
        ctaUrl: 'https://kirorestqube.vercel.app',
        subNote: 'Demo técnica validada ante jurado C-Level',
      },
      {
        title: 'Wasi Risk AI — Cajathón 2026 (Caja Trujillo)',
        category: 'Track RIE-02 · FinTech SBS',
        badge: 'ARQUITECTURA BANCARIA LOCAL',
        description:
          'Motor determinista Python (<5 ms) + IA en Modo Avión local (Ley 26702 SBS, cero PII en nube) para detectar redes de riesgo ocultas (P-01..P-09) y simular contención de S/ 15M/año en provisiones.',
        tags: ['Python 3 (<5 ms)', 'Modo Avión Local', 'Marco SBS', 'OPEX -88.75%'],
        subNote: 'Concept Solution RIE-02 · Caso P&L simulado',
      },
      {
        title: 'La Olla Justa — Hackatón UTP × El Comercio',
        category: 'PWA Ciudadana Full-Stack',
        badge: 'IA + PRECIOS OFICIALES SISAP',
        description:
          'PWA móvil (FastAPI + Gemini + React) con voz es-PE que diseña menús según presupuesto y salud sobre 32 insumos SISAP/MIDAGRI, delegando el cálculo exacto a Python (cero alucinación de precios).',
        tags: ['FastAPI + React', 'SISAP / MIDAGRI', 'Cero Alucinación', 'Voz es-PE'],
        subNote: 'MVP verificado end-to-end en vivo',
      },
      {
        title: 'AYLLU — Respuesta Ciudadana & Pitch Dossier',
        category: 'Hackatón UTP × El Comercio',
        badge: 'ESTRATEGIA & STORYTELLING',
        description:
          'Estructuración del dossier ejecutivo de defensa (8 págs. A4) bajo marcos Harvard BLUF/SCQA, ESALQ/USP y Silicon Valley FinOps para logística humanitaria offline ante desastres.',
        tags: ['HBP BLUF / SCQA', 'ESALQ Storytelling', 'FinOps', 'Cola Offline'],
        subNote: 'Dossier ejecutivo de 8 págs. + guion 5 min',
      },
    ],
  },
  {
    id: 'motores',
    label: '3. 3 Motores Operativos Nodux',
    iconName: 'Database',
    platforms: [
      {
        title: 'Motor M1 — Reloj de Dinero',
        category: 'Continuidad & Reactivación',
        badge: 'CAPA FRONTAL WHATSAPP',
        description:
          'Recordatorios automáticos de vencimientos periódicos, recuperación de citas caídas y seguimiento de presupuestos abiertos sin obligar al equipo a aprender un ERP pesado.',
        tags: ['Piloto 48–72h', 'Clínicas & Vets', 'Talleres GNV / DIGESA', 'Seguros SCTR'],
      },
      {
        title: 'Motor M2 — Escudo de Campo',
        category: 'Evidencia & Conciliación',
        badge: 'ZERO-APP + SHA-256',
        description:
          'Control operativo para cuadrillas, flotas SUTRAN, vigilancia SUCAMEC y administración de inmuebles: validación de vouchers Yape, relevos y documentos desde WhatsApp.',
        tags: ['Control en Campo', 'Sello SHA-256', 'Vouchers & Garita', 'Alertas -20d'],
      },
      {
        title: 'Motor M3 — Imprenta Intocable',
        category: 'Automatización Documental',
        badge: 'EMISOR .DOCX / PDF EN 2 MIN',
        description:
          'Generación automática de entregables formales en Word/PDF desde datos de campo para clínicas ocupacionales (EMO), consultoras SST/SUNAFIL y centros educativos.',
        tags: ['Word (.docx) Oficial', 'Dossier Homologación', 'Cero Digitado Manual'],
      },
    ],
  },
  {
    id: 'consultoria',
    label: '4. Preventa B2B & Levantamiento BPMN',
    iconName: 'TrendingUp',
    platforms: [
      {
        title: 'Levantamiento AS-IS / TO-BE en Campo',
        category: 'Ingeniería de Procesos',
        badge: 'SIPOC · IDEF0 · BPMN 2.0',
        description:
          'Mapeo directo de cuellos de botella en piso y oficina para medir horas-hombre perdidas, reprocesos documentales y tiempos muertos antes de escribir una sola línea de código.',
        tags: ['BPMN 2.0', 'SIPOC', 'IDEF0', 'Cero Supuestos'],
      },
      {
        title: 'Pilotos Concierge en 48–72 Horas',
        category: 'Validación sin Fricción',
        badge: 'ADOPCIÓN REAL EN PISO',
        description:
          'Implementaciones acotadas sobre un flujo doloroso puntual para probar adopción del equipo operativo y payback en días antes de escalar a continuidad mensual.',
        tags: ['Piloto 7–14 días', 'Payback Medible', 'WhatsApp-First'],
      },
      {
        title: 'Casos de Negocio ROI / TCO para Gerencia',
        category: 'Business Case B2B',
        badge: 'DECISIÓN FINANCIERA',
        description:
          'Modelado de retorno de inversión y estructura P&L comparando costo de inacción frente a automatización por etapas para aprobación directa de gerencia.',
        tags: ['ROI / Payback', 'Análisis TCO', 'Hitos por Entrega'],
      },
    ],
  },
  {
    id: 'operacion',
    label: '5. Arquitectura Interna Privada',
    iconName: 'Sparkles',
    platforms: [
      {
        title: 'Commercial OS & Prospector Privado (Uso Interno)',
        category: 'Infraestructura Local · 0 Tokens Cloud',
        badge: 'ACCESO RESTRINGIDO',
        description:
          'Sistema comercial interno ejecutado localmente sobre GPU dedicada (Qwen local) y padrón RUC SUNAT para calificar ajuste operativo real por vertical sin exponer datos ni costos en nube.',
        tags: ['Uso Interno Privado', 'Local LLM', 'Padrón SUNAT', 'Generador DOC-02'],
        subNote: 'Entorno privado offline-ready (no expuesto al público)',
      },
      {
        title: 'PhyData AI — Limpieza & Normalización',
        category: 'Ingeniería de Datos',
        badge: 'DATA HYGIENE SUITE',
        description:
          'Herramienta interna desarrollada con ingeniería Nodux para ingesta, deduplicación semántica y diagnóstico de calidad de datos antes de automatizar flujos operativos.',
        tags: ['Deduplicación', 'Calidad de Datos', 'Validación Humana'],
        subNote: 'Soporte interno a proyectos de ingeniería',
      },
    ],
  },
];

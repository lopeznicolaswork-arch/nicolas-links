import { NoduxTab } from '../types';

export const noduxTabsData: NoduxTab[] = [
  {
    id: 'demos',
    label: '1. Demos y Prototipos en Vivo (4)',
    iconName: 'LayoutGrid',
    platforms: [
      {
        title: 'Sillón Vivo V4 — Clínicas Estética & Dental',
        category: 'Demo Interactiva B2B',
        badge: 'DEMO M1 · RELOJ DE DINERO',
        description:
          'Demo interactiva en vivo para clínicas con agenda crítica: capa frontal WhatsApp anti-no-show, lista relámpago para recuperar turnos vacíos y tablero ROI en Soles sin reemplazar software previo.',
        tags: ['Demo Interactiva', 'Agenda Clínica', 'WhatsApp-First', 'ROI Simulado'],
        ctaText: 'Abrir Demo V4',
        ctaUrl: 'https://sillon-vivo-v4.vercel.app',
        subNote: 'Demo pública interactiva (datos simulados)',
      },
      {
        title: 'Nodux Valoriza — Obras & Construcción PYME',
        category: 'Prototipo en Vivo',
        badge: 'PROTOTIPO M2 · ESCUDO DE CAMPO',
        description:
          'Prototipo validado para control de caja chica y valorizaciones de obra desde foto en WhatsApp con trazabilidad criptográfica SHA-256 y bloqueos preventivos ante desvíos.',
        tags: ['Prototipo Live', 'Next.js + Supabase', 'SHA-256', 'Control de Obra'],
        ctaText: 'Abrir Prototipo',
        ctaUrl: 'https://ct-037-nodux.vercel.app',
        subNote: 'Prototipo público ConstruThon CT-037',
      },
      {
        title: 'SUNEDU Digital Operations Suite V3.2',
        category: 'Simulación 3D & Command Deck',
        badge: 'INGENIERÍA DE PROCESOS',
        description:
          'Gemelo operativo 3D de procesos administrativos (NavGraph sin colisiones, Server Locks y analizador Mura sincronizado 08:00–16:00) junto a simulador presupuestal PpR dinámico.',
        tags: ['Three.js / WebGL', 'BPMN / SIPOC', 'Mura Sync', 'Command Deck'],
        ctaText: 'Abrir Suite 3D',
        ctaUrl: 'https://sunedu-ops-suite.vercel.app',
        subNote: 'Prototipo académico · Datos ilustrativos',
      },
      {
        title: 'Kiro RestQube — AWS & Kiro IAthon',
        category: '3.er Puesto Nacional AWS × ESAN',
        badge: 'PODIO NACIONAL (40+ ESCUADRAS)',
        description:
          'Arquitectura serverless desplegada con AWS Lambda, DynamoDB Single-Table y Bedrock para control operativo y asignación optimizada ante demanda crítica.',
        tags: ['AWS Serverless', 'Bedrock', 'QUBO', 'ESAN × Fundación Romero'],
        ctaText: 'Abrir Demo',
        ctaUrl: 'https://kirorestqube.vercel.app',
        subNote: 'Demo técnica validada ante jurado C-Level',
      },
    ],
  },
  {
    id: 'motores',
    label: '2. 3 Motores Operativos Nodux',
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
    label: '3. Preventa B2B & Levantamiento BPMN',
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
    label: '4. Arquitectura Interna Privada',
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

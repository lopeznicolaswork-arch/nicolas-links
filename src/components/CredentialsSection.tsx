import React from 'react';
import { Award, Compass, Users, Sparkles } from 'lucide-react';
import { credentialsData } from '../data/credentials';

const methodPillars = [
  {
    id: 'harvard-lss',
    school: 'Harvard Business Impact · Lean Six Sigma',
    title: 'Rigor financiero y procesos',
    desc: 'Mapeo AS-IS / TO-BE, BPMN 2.0 y modelado ROI/TCO en Soles antes de escribir código.',
    icon: <Compass className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />,
  },
  {
    id: 'aspire',
    school: 'Aspire Institute · BCG 10-20-70',
    title: 'Adopción humana en campo',
    desc: '70% foco en el equipo operativo, WhatsApp-First y gobernanza Human-in-the-Loop.',
    icon: <Users className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />,
  },
  {
    id: 'usp',
    school: 'Universidade de São Paulo · ESALQ/USP',
    title: 'Narrativa que vuelve tangible el valor',
    desc: 'Traducir arquitectura técnica a decisiones claras y prototipos navegables en 48–72 h.',
    icon: <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />,
  },
];

export const CredentialsSection: React.FC = () => {
  const getBadgeStyle = (theme: string) => {
    switch (theme) {
      case 'rose':
        return 'bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-700/60';
      case 'amber':
        return 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-700/60';
      case 'emerald':
        return 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700/60';
      case 'sky':
        return 'bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-700/60';
      case 'cyan':
        return 'bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 border-cyan-200 dark:border-cyan-700/60';
      case 'teal':
      default:
        return 'bg-teal-100 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-700/60';
    }
  };

  return (
    <section id="formacion" className="py-6 sm:py-8 space-y-6 border-t border-slate-200 dark:border-slate-800">
      
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          Becas, metodología y credenciales internacionales
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Certificaciones verificadas y cómo traduzco cada marco académico en ejecución operativa B2B.
        </p>
      </div>

      {/* Compact 3-Pillar Operating Framework Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {methodPillars.map((pillar) => (
          <div
            key={pillar.id}
            className="p-4 rounded-2xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-700/70 space-y-1.5"
          >
            <div className="flex items-center gap-2">
              {pillar.icon}
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {pillar.school}
              </span>
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              {pillar.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Grid of 6 Pure Verified Credentials */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {credentialsData.map((item) => (
          <div
            key={item.id}
            className="contrast-card p-5 flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getBadgeStyle(
                    item.themeColor
                  )}`}
                >
                  {item.badge}
                </span>
                <span className="font-mono text-[10px] font-bold text-slate-500 dark:text-slate-400 shrink-0">
                  {item.yearOrLocation}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-start gap-1.5 leading-snug">
                <Award className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0 mt-0.5" />
                <span>{item.title}</span>
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

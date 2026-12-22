import { motion } from 'framer-motion';
import { Code2, Layers, Wrench, Cpu } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  Code2,
  Layers,
  Wrench,
  Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 border-t border-white/[0.05]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[620px] rounded-full bg-blue-600/8 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 · Capabilities"
          title="Technical Skills"
          subtitle="Core programming languages, analytics libraries, tools, and foundational Computer Science disciplines."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => {
            const IconComponent = iconMap[category.icon] || Code2;
            const categoryNumber = String(idx + 1).padStart(2, '0');
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.08 }}
                className={`glass-card glass-card-hover rounded-2xl p-6 sm:p-7 relative overflow-hidden ${category.borderHover}`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${category.accent} opacity-50`}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-cyan-300 shadow-inner">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-500">{categoryNumber}</span>
                  </div>

                  {/* Progress-Free Skill Badges */}
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {category.items.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.16 }}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${category.badgeClass}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

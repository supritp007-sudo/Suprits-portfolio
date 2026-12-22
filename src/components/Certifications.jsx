import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, PieChart, Sparkles, BadgeCheck, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { certificationsData } from '../data/portfolioData';

const iconMap = {
  BarChart3,
  BrainCircuit,
  PieChart,
  Sparkles,
};

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 border-t border-white/[0.05] bg-white/[0.01]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 · Credentials"
          title="Certifications"
          subtitle="Verified coursework and industry credentials in Data Analytics, Machine Learning, Power BI, and Azure AI."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, index) => {
            const IconComponent = iconMap[cert.icon] || BadgeCheck;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group glass-card glass-card-hover rounded-2xl p-6 sm:p-7 relative overflow-hidden"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${cert.accent} opacity-60 transition-opacity group-hover:opacity-95`}
                />

                <div className="relative z-10 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#091021]/90 text-cyan-300 shadow-lg">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-wider text-cyan-200">
                        <BadgeCheck className="h-3.5 w-3.5 text-cyan-400" />
                        {cert.issuer}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-300/90">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Certified
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {cert.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-300/85">{cert.focus}</p>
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

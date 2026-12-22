import { motion } from 'framer-motion';
import { GraduationCap, Building2, Calendar, Award, MapPin, UserCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { aboutData } from '../data/portfolioData';

const iconMap = {
  GraduationCap,
  Building2,
  Calendar,
  Award,
  MapPin,
};

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 border-t border-white/[0.05] bg-white/[0.01]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 · Background"
          title={aboutData.heading}
          subtitle="Combining Computer Science fundamentals with structured data analysis, interactive BI reporting, and applied machine learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between"
          >
            <div className="pointer-events-none absolute top-0 right-0 h-44 w-44 rounded-full bg-purple-500/10 blur-3xl" />

            <div>
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-white/[0.07]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-cyan-400/25">
                    <UserCheck className="h-4 w-4 text-cyan-300" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      Suprit Ramachandragouda Patil
                    </p>
                    <p className="font-mono text-[11px] text-slate-400">
                      Undergraduate · Computer Science &amp; Engineering
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-cyan-300">
                  Bengaluru, IN
                </span>
              </div>

              <div className="space-y-4 text-slate-300 text-base sm:text-[1.03rem] leading-relaxed">
                {aboutData.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.07] grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                <div className="font-display text-lg sm:text-xl font-bold text-white tabular-nums">3</div>
                <div className="text-[11px] font-mono text-slate-400">Key Projects</div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                <div className="font-display text-lg sm:text-xl font-bold text-cyan-300 tabular-nums">4</div>
                <div className="text-[11px] font-mono text-slate-400">Certifications</div>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
                <div className="font-display text-lg sm:text-xl font-bold text-white tabular-nums">2027</div>
                <div className="text-[11px] font-mono text-slate-400">Graduation</div>
              </div>
            </div>
          </motion.div>

          {/* Information Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutData.infoCards.map((card, index) => {
              const IconComponent = iconMap[card.icon] || Award;
              const isFullSpan = index === 0;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`glass-card glass-card-hover rounded-2xl p-5 flex items-center ${
                    isFullSpan ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 border border-white/10 text-cyan-300">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        {card.label}
                      </p>
                      <p className="mt-1 font-display text-sm sm:text-base font-semibold text-white leading-snug">
                        {card.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

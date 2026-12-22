import { motion } from 'framer-motion';
import { GraduationCap, Building2, Calendar, Award, MapPin, Sparkles } from 'lucide-react';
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
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title={aboutData.heading}
          subtitle="Blending Computer Science fundamentals with data-driven storytelling and machine learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div className="pointer-events-none absolute top-0 right-0 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl" />

            <div className="flex items-center gap-2.5 mb-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/25 to-cyan-500/25 border border-cyan-400/25">
                <Sparkles className="h-4 w-4 text-cyan-300" />
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                Suprit Ramachandragouda Patil
              </span>
            </div>

            <div className="space-y-4 text-slate-300 text-base sm:text-[1.03rem] leading-relaxed">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-white/[0.08] flex flex-wrap gap-2.5">
              {['Data Analytics', 'Python & SQL', 'Interactive Dashboards', 'Machine Learning & NLP'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                )
              )}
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
                  className={`glass-card glass-card-hover rounded-2xl p-5 ${
                    isFullSpan ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 border border-white/10 text-cyan-300">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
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

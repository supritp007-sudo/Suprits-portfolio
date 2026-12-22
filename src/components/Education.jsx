import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24 border-t border-white/[0.05]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 · Academic Journey"
          title="Education"
          subtitle="Academic milestones shaping my foundation in Computer Science, Mathematics, and Engineering."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Gradient Timeline Rail */}
          <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-400/30" />

          <div className="space-y-7">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span className="absolute -left-[22px] sm:-left-[31px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-[#060913] border-2 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.55)]">
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                </span>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 border border-white/10 text-cyan-300">
                        {index === 0 ? (
                          <GraduationCap className="h-5 w-5" />
                        ) : (
                          <BookOpen className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-purple-300 mb-1">
                          {edu.status}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                          {edu.degree}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-300 mt-1">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-slate-300 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200 tabular-nums">
                        <Award className="h-3.5 w-3.5 text-cyan-300" />
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>
                  </div>

                  {edu.highlights?.length > 0 && (
                    <ul className="mt-4 pt-4 border-t border-white/[0.07] space-y-2 text-sm text-slate-400">
                      {edu.highlights.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

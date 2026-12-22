import { motion } from 'framer-motion';
import { Calendar, ArrowUpRight, Github } from 'lucide-react';
import SectionHeader from './SectionHeader';
import ProjectVisual from './ProjectVisual';
import { projectsData } from '../data/portfolioData';

export default function Projects({ onSelectProject, onProjectGithubClick }) {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 border-t border-white/[0.05] bg-white/[0.01]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 · Selected Work"
          title="Projects"
          subtitle="Applied data analytics, interactive Power BI dashboards, and machine learning solutions built from real-world datasets."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.09 }}
              className="group glass-card glass-card-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                {/* Custom SVG Visualization */}
                <ProjectVisual type={project.visualType} />

                {/* Category & Date */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {project.date}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-slate-300">
                    {project.metricBadge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-3 font-display text-xl font-bold text-white leading-snug group-hover:text-cyan-100 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-1 text-xs font-mono text-purple-300/90">
                  {project.category}
                </p>

                {/* Short Description */}
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                  {project.shortDescription}
                </p>

                {/* Tech Stack Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.035] px-2.5 py-1 text-[11px] font-mono text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 pt-5 border-t border-white/[0.08] grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onProjectGithubClick(project)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:border-purple-400/45 hover:bg-purple-500/10 hover:text-white transition-all cursor-pointer"
                >
                  <Github className="h-4 w-4 text-purple-300" />
                  GitHub
                </button>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 border border-cyan-400/30 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-500/20 hover:text-white transition-all cursor-pointer"
                >
                  View Details
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

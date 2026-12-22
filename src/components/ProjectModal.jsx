import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CheckCircle2, Github, Layers } from 'lucide-react';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose, onProjectGithubClick }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-2xl p-6 sm:p-8 border border-white/15"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono mb-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-cyan-300">
                  <Calendar className="h-3.5 w-3.5" />
                  {project.date}
                </span>
                <span className="text-slate-400">{project.category}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-[1.7rem] font-bold text-white leading-snug"
              >
                {project.title}
              </h3>
            </div>

            <div className="mt-5">
              <ProjectVisual type={project.visualType} />
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                Key Implementation &amp; Outcomes
              </h4>
              <ul className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-400 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                <Layers className="h-3.5 w-3.5 text-purple-300" />
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-3 py-1 text-xs font-mono text-blue-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => onProjectGithubClick(project)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white hover:border-purple-400/50 hover:bg-purple-500/15 transition-all cursor-pointer"
              >
                <Github className="h-4 w-4 text-purple-300" />
                {project.githubUrl ? 'Open Repository' : 'Source Repository'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-gradient rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

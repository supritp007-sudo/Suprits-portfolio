import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link2, Mail, Copy, CheckCircle2, Info } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export function Toast({ message, onDismiss }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-cyan-400/30 bg-[#0b1326]/95 px-4 py-3 text-sm text-slate-100 shadow-2xl backdrop-blur-xl"
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>{message}</span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="ml-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PlaceholderModal({ info, onClose, onNotify }) {
  useEffect(() => {
    if (!info) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [info, onClose]);

  const handleCopyPath = async () => {
    if (!info?.configPath) return;
    try {
      await navigator.clipboard.writeText(info.configPath);
      onNotify?.('Configuration key copied to clipboard');
    } catch {
      onNotify?.(info.configPath);
    }
  };

  const mailtoSubject = encodeURIComponent(
    info?.kind === 'GitHub repository'
      ? `Code Walkthrough Request: ${info.title}`
      : `Connecting with ${personalInfo.shortName}`
  );

  return (
    <AnimatePresence>
      {info && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md glass-card rounded-2xl p-6 border border-white/15"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {info.title}
                </h3>
                <p className="text-xs font-mono text-cyan-300">Link Pending Publication</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {info.kind === 'GitHub repository'
                ? 'This repository link is currently being prepared for public access. You can request a code walkthrough, notebook export, or project demonstration directly via email.'
                : 'This profile link is currently being updated. In the meantime, feel free to connect directly via email or phone.'}
            </p>

            {/* Discrete Portfolio Owner Configuration Hint */}
            <details className="mt-4 rounded-xl border border-white/[0.08] bg-[#050812]/90 p-3 text-xs text-slate-400">
              <summary className="flex items-center gap-1.5 cursor-pointer font-mono text-slate-300 select-none">
                <Info className="h-3.5 w-3.5 text-purple-300" />
                Portfolio Owner: Set Live URL
              </summary>
              <div className="mt-2.5 space-y-1.5 font-mono text-[11px] border-t border-white/[0.06] pt-2.5">
                <div className="text-slate-400">Template:</div>
                <div className="text-cyan-300 break-all">{info.placeholder}</div>
                <div className="text-slate-400 pt-1">Edit location:</div>
                <div className="text-purple-300 break-all">{info.configPath}</div>
                <button
                  type="button"
                  onClick={handleCopyPath}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-200 hover:text-white cursor-pointer"
                >
                  <Copy className="h-3 w-3" />
                  Copy Config Path
                </button>
              </div>
            </details>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <a
                href={`mailto:${personalInfo.email}?subject=${mailtoSubject}`}
                className="btn-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                {info.kind === 'GitHub repository' ? 'Request Walkthrough' : 'Email Suprit'}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

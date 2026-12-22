import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link2, Mail, Copy, CheckCircle2 } from 'lucide-react';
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
      onNotify?.('Config path copied to clipboard');
    } catch {
      onNotify?.(info.configPath);
    }
  };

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
              aria-label="Close placeholder notice"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-400/30 text-purple-300">
                <Link2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">{info.title}</h3>
                <p className="text-xs font-mono text-cyan-300">Editable Link Placeholder</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              This {info.kind} link is currently set as an editable placeholder so no fake or broken URL is published. Add your actual URL in the portfolio configuration file:
            </p>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#050812] p-3 font-mono text-xs text-slate-300 space-y-1.5">
              <div className="text-slate-400">Template URL:</div>
              <div className="text-cyan-300 break-all">{info.placeholder}</div>
              <div className="text-slate-400 pt-1.5">Config location:</div>
              <div className="text-purple-300 break-all">{info.configPath}</div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleCopyPath}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Config Path
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Suprit
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

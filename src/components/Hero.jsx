import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  BarChart2,
  BrainCircuit,
  Database,
  ChevronDown,
  MapPin,
  GraduationCap,
} from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Hero({ onSocialClick, onDownloadResume }) {
  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % personalInfo.expertiseHighlights.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* Ambient architectural background glow & subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_78%)]" />
      <div className="pointer-events-none absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full bg-purple-600/14 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/4 -right-24 h-[400px] w-[400px] rounded-full bg-cyan-500/14 blur-[130px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/20 bg-cyan-500/[0.06] px-3.5 py-1.5 backdrop-blur-md mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-medium tracking-wide text-slate-200">
                {personalInfo.availabilityBadge}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.1]">
              Hi, I&apos;m{' '}
              <span className="text-gradient block sm:inline">Suprit Patil</span>
            </h1>

            {/* Professional Title */}
            <p className="mt-4 font-display text-lg sm:text-xl font-semibold text-slate-200 tracking-tight">
              {personalInfo.roleTitle}
            </p>

            {/* Animated Expertise Line */}
            <div className="mt-3.5 flex flex-wrap sm:flex-nowrap items-center gap-2.5 min-h-[2.25rem]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/25 bg-purple-500/10 px-2.5 py-1 text-xs font-mono text-purple-300 shrink-0">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Specialization
              </span>
              <div className="flex-1 min-w-[200px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personalInfo.expertiseHighlights[highlightIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="block text-sm sm:text-base font-medium leading-snug text-cyan-300"
                  >
                    {personalInfo.expertiseHighlights[highlightIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Intro Paragraph */}
            <p className="mt-6 max-w-2xl text-base sm:text-[1.075rem] leading-relaxed text-slate-300/90">
              {personalInfo.heroIntro}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeDownloadName}
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md hover:border-cyan-400/45 hover:bg-white/[0.08] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                Download Resume
              </a>
            </div>

            {/* Social & Contact Row */}
            <div className="mt-9 flex flex-wrap items-center gap-3 pt-6 border-t border-white/[0.08]">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                Profiles:
              </span>

              <button
                type="button"
                onClick={() => onSocialClick(socialLinks.github)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white transition-all cursor-pointer"
                aria-label="GitHub profile"
              >
                <Github className="h-4 w-4 text-purple-300" />
                <span>GitHub</span>
              </button>

              <button
                type="button"
                onClick={() => onSocialClick(socialLinks.linkedin)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white transition-all cursor-pointer"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                <span>LinkedIn</span>
              </button>

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white transition-all"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Executive Data & AI/ML Profile Dossier */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-purple-500/20 via-blue-500/15 to-cyan-500/20 blur-2xl" />

              <div className="relative glass-card rounded-2xl p-6 overflow-hidden border border-white/[0.12]">
                {/* Header Strip */}
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                      Candidate Dossier
                    </span>
                  </div>
                  <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                    Class of 2027
                  </span>
                </div>

                {/* Profile Identity */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 p-[1.5px] shadow-lg shadow-blue-500/20">
                    <div className="flex h-full w-full items-center justify-center rounded-[14.5px] bg-[#080e1e]">
                      <span className="font-display text-xl font-bold text-gradient">
                        {personalInfo.initials}
                      </span>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                      {personalInfo.fullName}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                      <GraduationCap className="h-3.5 w-3.5 text-purple-300 shrink-0" />
                      <span>B.Tech CSE · Alliance University</span>
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-cyan-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{personalInfo.location}</span>
                    </p>
                  </div>
                </div>

                {/* Core Competencies Row */}
                <div className="grid grid-cols-3 gap-2.5 mb-5">
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                    <Database className="h-4 w-4 text-purple-300 mb-1.5" />
                    <div className="text-[11px] font-mono text-slate-400">Data</div>
                    <div className="text-xs font-semibold text-white mt-0.5">Python &amp; SQL</div>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                    <BarChart2 className="h-4 w-4 text-cyan-300 mb-1.5" />
                    <div className="text-[11px] font-mono text-slate-400">BI &amp; EDA</div>
                    <div className="text-xs font-semibold text-white mt-0.5">Power BI</div>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                    <BrainCircuit className="h-4 w-4 text-blue-300 mb-1.5" />
                    <div className="text-[11px] font-mono text-slate-400">AI / ML</div>
                    <div className="text-xs font-semibold text-white mt-0.5">NLP &amp; Models</div>
                  </div>
                </div>

                {/* Multi-Series Analytical Telemetry Preview */}
                <div className="rounded-xl border border-white/[0.08] bg-[#050914]/90 p-4">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-medium text-slate-200">Verified Project Outcomes</span>
                    <span className="font-mono text-[11px] text-cyan-300">2025 Portfolio</span>
                  </div>

                  <svg
                    viewBox="0 0 320 84"
                    className="w-full h-[4.75rem] overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="heroCurveStroke" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="50%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#22d3ee" />
                      </linearGradient>
                      <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="84" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {[20, 44, 68].map((yPos) => (
                      <line
                        key={yPos}
                        x1="0"
                        y1={yPos}
                        x2="320"
                        y2={yPos}
                        stroke="rgba(148,163,184,0.1)"
                        strokeDasharray="3 3"
                      />
                    ))}

                    <path
                      d="M0 64 C 42 58, 66 44, 102 46 C 142 48, 162 28, 206 31 C 242 34, 272 14, 320 12 L 320 80 L 0 80 Z"
                      fill="url(#heroCurveFill)"
                    />
                    <motion.path
                      d="M0 64 C 42 58, 66 44, 102 46 C 142 48, 162 28, 206 31 C 242 34, 272 14, 320 12"
                      fill="none"
                      stroke="url(#heroCurveStroke)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.1, ease: 'easeOut', delay: 0.25 }}
                    />
                    <circle cx="102" cy="46" r="3.5" fill="#a855f7" />
                    <circle cx="206" cy="31" r="3.5" fill="#60a5fa" />
                    <circle cx="320" cy="12" r="4" fill="#22d3ee" />
                  </svg>

                  {/* Grounded Highlights */}
                  <div className="mt-3 pt-3 border-t border-white/[0.07] grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-white/[0.025] px-2 py-1.5">
                      <div className="font-mono text-[10px] text-slate-400">IPL Dataset</div>
                      <div className="text-xs font-semibold text-white mt-0.5 tabular-nums">2008–2024</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.025] px-2 py-1.5">
                      <div className="font-mono text-[10px] text-slate-400">Traffic EDA</div>
                      <div className="text-xs font-semibold text-white mt-0.5">Power BI</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.025] px-2 py-1.5">
                      <div className="font-mono text-[10px] text-slate-400">Fake News</div>
                      <div className="text-xs font-semibold text-cyan-300 mt-0.5 tabular-nums">85% Acc.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-12 hidden sm:flex justify-center"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex flex-col items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-cyan-300 transition-colors"
            aria-label="Scroll to About section"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

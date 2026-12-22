import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
  Database,
  TrendingUp,
  ChevronDown,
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
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-purple-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/4 -right-24 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="text-xs font-medium text-slate-300">
                {personalInfo.availabilityBadge}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="text-gradient block sm:inline">Suprit Patil</span>
            </h1>

            {/* Professional Title */}
            <p className="mt-4 font-display text-lg sm:text-xl font-semibold text-slate-200 tracking-tight">
              {personalInfo.roleTitle}
            </p>

            {/* Animated Expertise Line */}
            <div className="mt-3.5 flex items-center gap-2.5 min-h-[2rem]">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/25 bg-purple-500/10 px-2.5 py-1 text-xs font-mono text-purple-300 shrink-0">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Focus
              </span>
              <div className="relative h-7 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={personalInfo.expertiseHighlights[highlightIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: 'easeOut' }}
                    className="absolute inset-y-0 left-0 flex items-center text-sm sm:text-base font-medium text-cyan-300"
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

            {/* Social Links */}
            <div className="mt-9 flex flex-wrap items-center gap-3 pt-6 border-t border-white/[0.08]">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                Connect:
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
                <span className="hidden sm:inline">{personalInfo.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Developer & Data Analytics Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Soft behind-card glow */}
              <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-purple-500/20 via-blue-500/15 to-cyan-500/20 blur-2xl" />

              {/* Glass Analytics Workspace Card */}
              <div className="relative glass-card rounded-2xl p-5 sm:p-6 overflow-hidden">
                {/* Window Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 font-mono text-xs text-slate-400">
                      suprit_analytics.py
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                    Python 3 · ML
                  </span>
                </div>

                {/* Developer Identity Block */}
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 p-[1.5px]">
                    <div className="flex h-full w-full items-center justify-center rounded-[14.5px] bg-[#0a1020]">
                      <svg
                        viewBox="0 0 64 64"
                        className="h-12 w-12"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="heroAvatarGrad" x1="0" y1="0" x2="64" y2="64">
                            <stop offset="0%" stopColor="#c084fc" />
                            <stop offset="50%" stopColor="#60a5fa" />
                            <stop offset="100%" stopColor="#22d3ee" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="32"
                          cy="23"
                          r="10"
                          fill="none"
                          stroke="url(#heroAvatarGrad)"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M15 51c0-9.4 7.6-15 17-15s17 5.6 17 15"
                          fill="none"
                          stroke="url(#heroAvatarGrad)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="50" cy="14" r="3" fill="#22d3ee" />
                        <circle cx="14" cy="18" r="2.2" fill="#c084fc" />
                      </svg>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-base font-semibold text-white leading-snug">
                      {personalInfo.fullName}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      B.Tech CSE · Alliance University
                    </p>
                    <p className="text-[11px] font-mono text-cyan-300 mt-1">
                      Bengaluru, Karnataka
                    </p>
                  </div>
                </div>

                {/* Code Block Preview */}
                <div className="rounded-xl border border-white/[0.07] bg-[#050812]/90 p-3.5 font-mono text-xs leading-relaxed text-slate-300 mb-5">
                  <div>
                    <span className="text-purple-400">profile</span>{' '}
                    <span className="text-slate-500">=</span> {'{'}
                  </div>
                  <div className="pl-4">
                    <span className="text-cyan-300">&quot;languages&quot;</span>:{' '}
                    <span className="text-emerald-300">[&quot;Python&quot;, &quot;SQL&quot;, &quot;C&quot;]</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-cyan-300">&quot;analytics&quot;</span>:{' '}
                    <span className="text-emerald-300">[&quot;Pandas&quot;, &quot;NumPy&quot;, &quot;Power BI&quot;]</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-cyan-300">&quot;ai_ml&quot;</span>:{' '}
                    <span className="text-emerald-300">[&quot;NLP&quot;, &quot;TF-IDF&quot;, &quot;NLTK&quot;]</span>
                  </div>
                  <div>{'}'}</div>
                </div>

                {/* Visual Data Chart + Verified Metrics */}
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                  <div className="flex items-center justify-between text-xs mb-2.5">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                      <TrendingUp className="h-3.5 w-3.5 text-cyan-400" />
                      Project Telemetry
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">3 ML &amp; BI Builds</span>
                  </div>

                  {/* Clean SVG Trend Visualization */}
                  <svg
                    viewBox="0 0 320 76"
                    className="w-full h-16 overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="chartStroke" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="50%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                      <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="76" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 58 C 36 52, 52 38, 86 41 C 120 44, 136 22, 174 26 C 210 30, 232 12, 268 16 C 292 18, 306 10, 320 8 L 320 74 L 0 74 Z"
                      fill="url(#chartFill)"
                    />
                    <motion.path
                      d="M0 58 C 36 52, 52 38, 86 41 C 120 44, 136 22, 174 26 C 210 30, 232 12, 268 16 C 292 18, 306 10, 320 8"
                      fill="none"
                      stroke="url(#chartStroke)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                    <circle cx="86" cy="41" r="3.5" fill="#a855f7" />
                    <circle cx="174" cy="26" r="3.5" fill="#60a5fa" />
                    <circle cx="268" cy="16" r="3.5" fill="#22d3ee" />
                  </svg>

                  {/* Mini KPI Row */}
                  <div className="mt-3 grid grid-cols-3 gap-2 pt-2.5 border-t border-white/[0.06]">
                    <div className="rounded-lg bg-white/[0.025] px-2.5 py-1.5">
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                        <Database className="h-3 w-3 text-purple-400" />
                        IPL Data
                      </div>
                      <div className="text-xs font-semibold text-white mt-0.5">2008–2024</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.025] px-2.5 py-1.5">
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                        <Terminal className="h-3 w-3 text-blue-400" />
                        Fake News
                      </div>
                      <div className="text-xs font-semibold text-cyan-300 mt-0.5">85% Acc.</div>
                    </div>
                    <div className="rounded-lg bg-white/[0.025] px-2.5 py-1.5">
                      <div className="text-[10px] font-mono text-slate-400">B.Tech</div>
                      <div className="text-xs font-semibold text-white mt-0.5">7.4 CGPA</div>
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

import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalInfo, socialLinks, navItems } from '../data/portfolioData';

export default function Footer({ onSocialClick }) {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050811]/90 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Credit */}
          <div className="text-center md:text-left">
            <p className="font-display text-base font-semibold text-white">
              Designed &amp; Built by <span className="text-gradient">Suprit Patil</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {personalInfo.fullName} · {personalInfo.location}
            </p>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className="hover:text-cyan-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSocialClick(socialLinks.github)}
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:border-purple-400/40 hover:text-white transition-colors cursor-pointer"
            >
              <Github className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSocialClick(socialLinks.linkedin)}
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:border-blue-400/40 hover:text-white transition-colors cursor-pointer"
            >
              <Linkedin className="h-4 w-4" />
            </button>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Suprit Patil"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, 'home')}
              aria-label="Back to top"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {currentYear} Suprit Ramachandragouda Patil. All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}

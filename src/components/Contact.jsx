import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  ExternalLink,
  AlertCircle,
  Clock,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { personalInfo, socialLinks, contactConfig } from '../data/portfolioData';

const quickSubjects = [
  'Internship Opportunity',
  'Data Analytics Role',
  'Project Collaboration',
  'General Inquiry',
];

export default function Contact({ onSocialClick, onNotify }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, label, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      onNotify?.(`${label} copied to clipboard`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify?.(`Copy not permitted by browser — value: ${value}`);
    }
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) next.subject = 'Please add a subject.';
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoHref = (data) => {
    const subj = encodeURIComponent(data.subject.trim());
    const body = encodeURIComponent(
      `Hi Suprit,\n\n${data.message.trim()}\n\nBest regards,\n${data.name.trim()}\n(${data.email.trim()})`
    );
    return `mailto:${personalInfo.email}?subject=${subj}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);

    const payload = { ...formData };

    if (contactConfig.formspreeEndpoint) {
      try {
        const res = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Request failed');
        setSubmittedPayload({ ...payload, deliveredDirect: true });
        setFormData({ name: '', email: '', subject: '', message: '' });
        onNotify?.('Message sent successfully!');
      } catch {
        setSubmittedPayload({ ...payload, deliveredDirect: false });
        onNotify?.('Could not reach form endpoint — you can send directly via email below.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedPayload({ ...payload, deliveredDirect: false });
      onNotify?.('Message prepared! Click "Open in Email App" to send.');
    }, 280);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 border-t border-white/[0.05]">
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 · Get In Touch"
          title={contactConfig.heading}
          subtitle={contactConfig.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/25 text-cyan-300">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="block truncate text-sm font-medium text-white hover:text-cyan-300 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.email, 'Email', 'email')}
                aria-label="Copy email address"
                className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/25 text-blue-300">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Phone</p>
                  <a
                    href={personalInfo.phoneHref}
                    className="text-sm font-medium text-white hover:text-cyan-300 transition-colors tabular-nums"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(personalInfo.phone, 'Phone number', 'phone')}
                aria-label="Copy phone number"
                className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-400/25 text-purple-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Location</p>
                <p className="text-sm font-medium text-white">{personalInfo.location}</p>
              </div>
            </div>

            {/* Primary Email CTA */}
            <a
              href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                'Internship / Collaboration Opportunity'
              )}`}
              className="btn-gradient flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white"
            >
              <Mail className="h-4 w-4" />
              Email Suprit Directly
            </a>

            {/* LinkedIn & GitHub Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSocialClick(socialLinks.linkedin)}
                className="glass-card glass-card-hover rounded-2xl p-4 text-left cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <Linkedin className="h-5 w-5 text-blue-400" />
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                </div>
                <p className="mt-2.5 text-sm font-semibold text-white">LinkedIn</p>
                <p className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                  {socialLinks.linkedin.url ? 'View Profile' : 'Connect / Request Link'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onSocialClick(socialLinks.github)}
                className="glass-card glass-card-hover rounded-2xl p-4 text-left cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <Github className="h-5 w-5 text-purple-300" />
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300 transition-colors" />
                </div>
                <p className="mt-2.5 text-sm font-semibold text-white">GitHub</p>
                <p className="text-[11px] font-mono text-slate-400 mt-0.5 truncate">
                  {socialLinks.github.url
                    ? socialLinks.github.url.replace('https://', '')
                    : 'Connect / Request Link'}
                </p>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6 pb-5 border-b border-white/[0.07]">
              <div>
                <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
                <p className="text-sm text-slate-400 mt-1">
                  Share an internship role, analytics inquiry, or collaboration idea.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-300 shrink-0">
                <Clock className="h-3 w-3" />
                Replies within 24h
              </span>
            </div>

            {submittedPayload ? (
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Check className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-base font-semibold text-white">
                      {submittedPayload.deliveredDirect
                        ? 'Thank you! Your message has been sent.'
                        : 'Your message is ready to send!'}
                    </h4>
                    <p className="mt-1 text-sm text-slate-300">
                      {submittedPayload.deliveredDirect
                        ? 'Suprit will get back to you at the email address you provided.'
                        : `Launch your email client pre-addressed to ${personalInfo.email}, or copy your formatted message below.`}
                    </p>
                  </div>
                </div>

                {!submittedPayload.deliveredDirect && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submittedPayload)}
                      className="btn-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      <Mail className="h-4 w-4" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `To: ${personalInfo.email}\nSubject: ${submittedPayload.subject}\n\n${submittedPayload.message}\n\nFrom: ${submittedPayload.name} (${submittedPayload.email})`,
                          'Message text',
                          'msg'
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-white cursor-pointer"
                    >
                      <Copy className="h-4 w-4" />
                      Copy Message
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedPayload(null);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="text-xs font-mono text-cyan-300 hover:underline cursor-pointer"
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-white/12 bg-[#060913]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/12 bg-[#060913]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300"
                    >
                      Subject
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {quickSubjects.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setFormData((prev) => ({ ...prev, subject: topic }))}
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-mono transition-colors cursor-pointer ${
                            formData.subject === topic
                              ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                              : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Select a topic above or enter your subject..."
                    className="w-full rounded-xl border border-white/12 bg-[#060913]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about the opportunity or project..."
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#060913]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gradient inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Preparing Message...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

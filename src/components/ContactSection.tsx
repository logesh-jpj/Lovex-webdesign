import { type FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND, SERVICES, getWhatsAppUrl } from '../data/agencyData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  service: string;
  onServiceChange: (value: string) => void;
  description: string;
  onDescriptionChange: (value: string) => void;
}

export function ContactSection({
  service,
  onServiceChange,
  description,
  onDescriptionChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const buildMessage = () => {
    return [
      `Hello ${BRAND.name},`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${service}`,
      `Project Details: ${description.trim()}`,
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (!description.trim()) {
      setError('Please describe your project briefly.');
      return;
    }

    const url = getWhatsAppUrl(buildMessage());
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#D4AF37]/15 bg-[#071426] navy-grid-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            START A CONVERSATION
          </span>
          <h2
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            HAVE A PROJECT IN MIND?{' '}
            <span className="text-[#F5D76E]">LET&apos;S TALK.</span>
          </h2>
          <div className="mx-auto mt-4 h-[2px] w-20 bg-[#D4AF37]" />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <Reveal className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]"
                >
                  DIRECT CONNECT
                </p>
                <h3
                  className="mt-2 text-2xl font-bold tracking-wide text-[#F5D76E]"
                  style={{ fontFamily: 'var(--font-serif-luxury)' }}
                >
                  {BRAND.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Reach out directly via WhatsApp or Instagram, or fill out the project enquiry
                  form to receive a tailored quote for your website, video production, or design
                  needs.
                </p>

                <div className="mt-8 space-y-4">
                  {/* Phone / WhatsApp */}
                  <div className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#071426]/80 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#0B1D33] text-[#F5D76E]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={`tel:+${BRAND.whatsappNumber}`}
                        className="mt-0.5 block text-base font-bold text-white hover:text-[#F5D76E] transition-colors"
                      >
                        {BRAND.phoneDisplay} ({BRAND.phoneFormatted})
                      </a>
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#071426]/80 p-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#0B1D33] text-[#F5D76E]">
                      <InstagramIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                        Instagram ID
                      </p>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-base font-bold text-white hover:text-[#F5D76E] transition-colors"
                      >
                        {BRAND.instagramDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={getWhatsAppUrl(
                    `Hello ${BRAND.name}, I would like to discuss a project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp (+91 {BRAND.phoneDisplay})</span>
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-outline flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D4AF37]" />
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Project Enquiry Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-7 sm:p-8"
            >
              <h3
                className="text-xl font-bold text-white sm:text-2xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Project Enquiry Form
              </h3>
              <p className="mt-1.5 text-sm text-white/70">
                Fill in your project details and send directly to our WhatsApp desk.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                  >
                    Your Name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/30 bg-[#071426]/90 px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-[#F5D76E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/30 bg-[#071426]/90 px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-[#F5D76E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="enquiry-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                >
                  Select Service
                </label>
                <select
                  id="enquiry-service"
                  value={service}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#D4AF37]/30 bg-[#071426]/90 px-4 py-3 text-sm text-white transition-colors focus:border-[#F5D76E] focus:outline-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title} className="bg-[#071426] text-white">
                      {s.code} – {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="enquiry-description"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5D76E]"
                >
                  Project Description
                </label>
                <textarea
                  id="enquiry-description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => onDescriptionChange(e.target.value)}
                  placeholder="Tell us about your business, goals, preferred package, or timeline..."
                  className="mt-2 w-full resize-y rounded-xl border border-[#D4AF37]/30 bg-[#071426]/90 px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-[#F5D76E] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-400/40 bg-red-950/40 px-4 py-2.5 text-xs font-medium text-red-200"
                >
                  {error}
                </p>
              )}

              {submittedUrl && !error && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-4 py-3 text-xs text-[#F5D76E]">
                  <span className="font-medium">
                    Enquiry ready! If WhatsApp didn&apos;t open automatically, click to send:
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-[#D4AF37] px-3 py-1.5 font-bold text-[#071426]"
                    >
                      Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D4AF37]/40 px-2.5 py-1.5 font-semibold text-[#F5D76E]"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className="btn-gold flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm sm:text-base"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Enquiry via WhatsApp</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCopy,
  FaCheck,
  FaChevronDown,
  FaPaperPlane,
  FaUser,
  FaProjectDiagram,
} from 'react-icons/fa';

const PROJECT_SUGGESTIONS = [
  'Business Website',
  'E-Commerce Store',
  'Hospital / School Software',
  'Mobile App',
  'SaaS / CRM Dashboard',
  'Custom Web App',
];

const FAQS = [
  {
    q: 'How do we get started on a project?',
    a: 'Just share your Name, Mobile Number, and Project Name above. It opens WhatsApp directly so we can discuss scope and timeline right away.',
  },
  {
    q: 'How long does a typical website or web app take?',
    a: 'Business websites typically take 1–3 weeks. Custom web applications and SaaS MVPs usually take 4–10 weeks depending on features.',
  },
  {
    q: 'Do you provide ongoing support after launch?',
    a: 'Yes. After launch I offer maintenance, bug fixes, feature upgrades, and hosting/deployment support.',
  },
];

export default function ContactForm({ name, email, phone, location, content, socialLinks }) {
  const [form, setForm] = useState({ name: '', mobile: '', projectName: '' });
  const [sent, setSent] = useState(false);
  const [copiedField, setCopiedField] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const effectivePhone = phone || '+91 6393524941';
  const effectiveLinkedin = socialLinks?.linkedin || 'https://www.linkedin.com/in/suraj-gupta-43512428a/';
  const whatsappNumber = effectivePhone.replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Suraj, I would like to discuss a project.')}`;

  const handleCopy = async (value, field) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hi Suraj,\nName: ${form.name.trim()}\nMobile: ${form.mobile.trim()}\nProject: ${form.projectName.trim()}`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSent(true);
  };

  const handleReset = () => {
    setForm({ name: '', mobile: '', projectName: '' });
    setSent(false);
  };

  const inputClass =
    'w-full rounded-xl border-2 border-[#cbd5e1] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#000000] placeholder-[#64748b] outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15';

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-950">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Quick Inquiry · Replies within 24 hours
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#000000] sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#1e293b] sm:text-lg">
            Share your name, mobile number, and project name — I&apos;ll get back to you on WhatsApp right away.
          </p>

          {/* Quick contact bar */}
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="surface-card px-4 py-3.5 text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#334155]">Name</p>
              <p className="mt-1 text-sm font-bold text-[#000000]">{name || 'Suraj Gupta'}</p>
            </div>
            <div className="surface-card-hover flex items-center justify-between gap-2 px-4 py-3.5 text-left">
              <a href={`tel:${effectivePhone.replace(/\s+/g, '')}`} className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#334155]">Mobile</p>
                <p className="mt-1 flex items-center gap-1.5 truncate text-sm font-bold text-[#000000]">
                  <FaPhone className="h-3.5 w-3.5 shrink-0 text-[#4f46e5]" />
                  {effectivePhone}
                </p>
              </a>
              <button
                type="button"
                onClick={() => handleCopy(effectivePhone, 'phone')}
                aria-label="Copy phone number"
                className="shrink-0 rounded-md border border-[#cbd5e1] p-1.5 text-[#0f172a] transition hover:bg-[#eef2ff] hover:text-[#4f46e5]"
              >
                {copiedField === 'phone' ? <FaCheck className="h-3 w-3 text-emerald-600" /> : <FaCopy className="h-3 w-3" />}
              </button>
            </div>
            <a
              className="rounded-2xl border-2 border-emerald-700 bg-emerald-50 px-4 py-3.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-100"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-900">WhatsApp</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-emerald-950">
                <FaWhatsapp className="h-4 w-4 text-emerald-700" />
                Chat live now
              </p>
            </a>
          </div>
        </div>

        {/* Main 2-column grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Clean Interactive 3-field Form */}
          <div className="surface-card p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#000000]">Start a Quick Chat</h2>
            <p className="mt-1.5 text-sm text-[#1e293b]">
              Only 3 quick details needed to begin.
            </p>

            {sent && (
              <div className="mt-5 flex flex-col gap-3 rounded-xl border-2 border-emerald-600 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5 text-sm font-bold text-emerald-950">
                  <FaCheck className="h-4 w-4 text-emerald-700" />
                  WhatsApp opened with your details!
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-emerald-700 bg-white px-3 py-1.5 text-xs font-bold text-emerald-950 transition hover:bg-emerald-100"
                >
                  New Inquiry
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label htmlFor="inquiry-name" className="mb-1.5 block text-sm font-bold text-[#000000]">
                  Your Name *
                </label>
                <div className="relative">
                  <FaUser className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4f46e5]" />
                  <input
                    id="inquiry-name"
                    name="name"
                    autoComplete="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-mobile" className="mb-1.5 block text-sm font-bold text-[#000000]">
                  Mobile Number *
                </label>
                <div className="relative">
                  <FaPhone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4f46e5]" />
                  <input
                    id="inquiry-mobile"
                    name="mobile"
                    autoComplete="tel"
                    type="tel"
                    required
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className={inputClass}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-project" className="mb-1.5 block text-sm font-bold text-[#000000]">
                  Project Name *
                </label>
                <div className="relative">
                  <FaProjectDiagram className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4f46e5]" />
                  <input
                    id="inquiry-project"
                    name="projectName"
                    type="text"
                    required
                    value={form.projectName}
                    onChange={(e) => setForm({ ...form, projectName: e.target.value })}
                    className={inputClass}
                    placeholder="e.g. E-Commerce Website, Hospital Software"
                  />
                </div>

                {/* Interactive Quick-Pick Chips */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROJECT_SUGGESTIONS.map((item) => {
                    const active = form.projectName === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setForm({ ...form, projectName: item })}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
                            : 'border-[#cbd5e1] bg-[#f8fafc] text-[#0f172a] hover:border-[#4f46e5] hover:bg-[#eef2ff]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#4338ca] active:scale-[0.99]"
              >
                <FaPaperPlane className="h-3.5 w-3.5" />
                Send Details on WhatsApp
              </button>
            </form>
          </div>

          {/* Right: Info & Social */}
          <div className="flex flex-col gap-6">
            <div className="surface-card p-6 sm:p-8">
              <h2 className="mb-6 font-display text-xl font-bold text-[#000000]">{content.contactInfoTitle}</h2>
              <div className="space-y-4">
                {email && (
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                      <FaEnvelope className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#334155]">{content.emailInfoLabel}</p>
                      <a href={`mailto:${email}`} className="truncate block text-sm font-bold text-[#000000] transition hover:text-[#4f46e5]">
                        {email}
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                    <FaPhone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#334155]">{content.phoneInfoLabel}</p>
                    <a href={`tel:${effectivePhone.replace(/\s+/g, '')}`} className="text-sm font-bold text-[#000000] transition hover:text-[#4f46e5]">
                      {effectivePhone}
                    </a>
                  </div>
                </div>
                {location && (
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                      <FaMapMarkerAlt className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#334155]">{content.locationInfoLabel}</p>
                      <p className="text-sm font-bold text-[#000000]">{location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="surface-card p-6 sm:p-8">
              <h2 className="mb-4 font-display text-xl font-bold text-[#000000]">{content.socialTitle}</h2>
              <div className="flex flex-wrap gap-3">
                {socialLinks.github && (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex items-center gap-2 rounded-lg border border-[#334155] bg-[#f8fafc] px-4 py-2.5 text-sm font-bold text-[#000000] transition hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaGithub className="h-4 w-4" /> GitHub
                  </a>
                )}
                <a
                  href={effectiveLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex items-center gap-2 rounded-lg border border-[#334155] bg-[#f8fafc] px-4 py-2.5 text-sm font-bold text-[#000000] transition hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                >
                  <FaLinkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex items-center gap-2 rounded-lg border border-emerald-700 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-emerald-100"
                >
                  <FaWhatsapp className="h-4 w-4 text-emerald-700" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-16">
          <div className="mb-8 text-center">
            <span className="section-eyebrow mb-3">Quick Answers</span>
            <h2 className="font-display text-2xl font-bold text-[#000000] sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mx-auto max-w-3xl space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="surface-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold text-[#000000] transition hover:bg-[#f8fafc]"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <FaChevronDown
                      className={`h-3.5 w-3.5 shrink-0 text-[#4f46e5] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#e2e8f0] px-6 py-4 text-sm font-medium leading-6 text-[#1e293b]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

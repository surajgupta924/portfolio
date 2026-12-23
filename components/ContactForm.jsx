import { useState } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCopy,
  FaCheck,
  FaChevronDown,
  FaPaperPlane,
  FaClock,
} from 'react-icons/fa';

const TIMELINE_OPTIONS = ['ASAP (2–4 weeks)', '1–2 months', '2–3 months', 'Flexible'];

const FAQS = [
  {
    q: 'How do we get started on a project?',
    a: 'Share a short brief using the form or message me on WhatsApp. I will review your goals, suggest a practical scope, and schedule a quick call if needed.',
  },
  {
    q: 'How long does a typical website or web app take?',
    a: 'Business websites typically take 1–3 weeks. Custom web applications and SaaS MVPs usually take 4–10 weeks depending on features and integrations.',
  },
  {
    q: 'Do you provide ongoing support after launch?',
    a: 'Yes. After launch I offer maintenance, bug fixes, feature upgrades, performance tuning, and hosting/deployment support.',
  },
  {
    q: 'Can you work with my existing design or backend?',
    a: 'Absolutely. I can build from your Figma designs, integrate with existing APIs, or upgrade an existing Next.js/React/Node.js codebase.',
  },
];

export default function ContactForm({ name, email, phone, location, content, socialLinks }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    projectType: '',
    timeline: '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [copiedField, setCopiedField] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const effectivePhone = phone || '+91 6393524941';
  const effectiveLinkedin = socialLinks?.linkedin || 'https://www.linkedin.com/in/suraj-gupta-43512428a/';
  const whatsappNumber = effectivePhone.replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Suraj, I would like to discuss a project.')}`;

  const projectTypes = [
    content.businessWebsiteOption,
    content.webApplicationOption,
    content.mobileApplicationOption,
    content.ecommerceOption,
    content.apiOption,
    content.otherProjectOption,
  ].filter(Boolean);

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
    const body = `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.projectType || 'Not specified'}\nTimeline: ${form.timeline || 'Not specified'}\n\n${form.message}`;
    if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    } else {
      const phoneNumber = (phone || '').replace(/\D/g, '');
      window.open(
        `https://wa.me/${phoneNumber}?text=${encodeURIComponent(`${form.subject}\n\n${body}`)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
    setSent(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', projectType: '', timeline: '', message: '' });
    setSent(false);
  };

  const inputClass =
    'w-full rounded-lg border border-[#cbd5e1] bg-white px-4 py-2.5 text-sm text-[#0f172a] placeholder-[#94a3b8] outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15';

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-900">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Typically replies within 24 hours
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#475569] sm:text-lg">
            {content.description}
          </p>

          {/* Quick contact bar */}
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="surface-card px-4 py-3.5 text-left">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">Name</p>
              <p className="mt-1 text-sm font-bold text-[#0f172a]">{name || 'Suraj Gupta'}</p>
            </div>
            {effectivePhone && (
              <div className="surface-card-hover flex items-center justify-between gap-2 px-4 py-3.5 text-left">
                <a href={`tel:${effectivePhone.replace(/\s+/g, '')}`} className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">Mobile</p>
                  <p className="mt-1 flex items-center gap-1.5 truncate text-sm font-bold text-[#0f172a]">
                    <FaPhone className="h-3.5 w-3.5 shrink-0 text-[#4f46e5]" />
                    {effectivePhone}
                  </p>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(effectivePhone, 'phone')}
                  aria-label="Copy phone number"
                  className="shrink-0 rounded-md border border-[#e2e8f0] p-1.5 text-[#475569] transition hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                >
                  {copiedField === 'phone' ? <FaCheck className="h-3 w-3 text-emerald-600" /> : <FaCopy className="h-3 w-3" />}
                </button>
              </div>
            )}
            {email && (
              <div className="surface-card-hover flex items-center justify-between gap-2 px-4 py-3.5 text-left">
                <a href={`mailto:${email}`} className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">Email</p>
                  <p className="mt-1 flex items-center gap-1.5 truncate text-sm font-bold text-[#0f172a]">
                    <FaEnvelope className="h-3.5 w-3.5 shrink-0 text-[#4f46e5]" />
                    {email}
                  </p>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(email, 'email')}
                  aria-label="Copy email address"
                  className="shrink-0 rounded-md border border-[#e2e8f0] p-1.5 text-[#475569] transition hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                >
                  {copiedField === 'email' ? <FaCheck className="h-3 w-3 text-emerald-600" /> : <FaCopy className="h-3 w-3" />}
                </button>
              </div>
            )}
            <a
              className="rounded-2xl border border-emerald-700 bg-emerald-50 px-4 py-3.5 text-left shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-100/80"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">WhatsApp</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-emerald-950">
                <FaWhatsapp className="h-4 w-4 text-emerald-600" />
                Chat live now
              </p>
            </a>
          </div>
        </div>

        {/* Main 2-column grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Interactive Form */}
          <div className="surface-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0f172a]">{content.formTitle}</h2>
            <p className="mt-1.5 text-sm text-[#475569]">{content.projectBriefHint}</p>

            {sent && (
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-900">
                  <FaCheck className="h-4 w-4 text-emerald-600" />
                  {email ? 'Your email draft has been opened!' : 'WhatsApp chat opened with your brief!'}
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
                >
                  Send another
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Interactive Project Type Chips */}
              <div>
                <p className="mb-2 block text-sm font-medium text-[#0f172a]">{content.projectTypeLabel}</p>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((type) => {
                    const active = form.projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setForm({ ...form, projectType: active ? '' : type })}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
                            : 'border-[#cbd5e1] bg-[#f8fafc] text-[#334155] hover:border-[#4f46e5] hover:bg-[#eef2ff]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Timeline Chips */}
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-[#0f172a]">
                  <FaClock className="h-3.5 w-3.5 text-[#4f46e5]" />
                  {content.timelineLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {TIMELINE_OPTIONS.map((t) => {
                    const active = form.timeline === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm({ ...form, timeline: active ? '' : t })}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                          active
                            ? 'border-[#0f172a] bg-[#0f172a] text-white'
                            : 'border-[#cbd5e1] bg-white text-[#334155] hover:border-[#0f172a]'
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="inquiry-name" className="mb-1.5 block text-sm font-medium text-[#0f172a]">
                    {content.nameLabel}
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    autoComplete="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    placeholder={content.namePlaceholder}
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-email" className="mb-1.5 block text-sm font-medium text-[#0f172a]">
                    {content.emailLabel}
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                    placeholder={content.emailPlaceholder}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-subject" className="mb-1.5 block text-sm font-medium text-[#0f172a]">
                  {content.subjectLabel}
                </label>
                <input
                  id="inquiry-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className={inputClass}
                  placeholder={content.subjectPlaceholder}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="inquiry-message" className="block text-sm font-medium text-[#0f172a]">
                    {content.messageLabel}
                  </label>
                  <span className="text-xs text-[#64748b]">{form.message.length} chars</span>
                </div>
                <textarea
                  id="inquiry-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                  placeholder={content.messagePlaceholder}
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca] active:scale-[0.99]"
              >
                <FaPaperPlane className="h-3.5 w-3.5" />
                {sent ? content.sentButton : email ? content.sendButton : 'Continue in WhatsApp'}
              </button>
            </form>
          </div>

          {/* Right: Info, Next Steps & Social */}
          <div className="flex flex-col gap-6">
            <div className="surface-card p-6 sm:p-8">
              <h2 className="mb-6 font-display text-xl font-bold text-[#0f172a]">{content.contactInfoTitle}</h2>
              <div className="space-y-4">
                {email && (
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                        <FaEnvelope className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#64748b]">{content.emailInfoLabel}</p>
                        <a href={`mailto:${email}`} className="truncate block text-sm font-semibold text-[#0f172a] transition hover:text-[#4f46e5]">
                          {email}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
                {phone && (
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                      <FaPhone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#64748b]">{content.phoneInfoLabel}</p>
                      <a href={`tel:${phone}`} className="text-sm font-semibold text-[#0f172a] transition hover:text-[#4f46e5]">
                        {phone}
                      </a>
                    </div>
                  </div>
                )}
                {location && (
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                      <FaMapMarkerAlt className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#64748b]">{content.locationInfoLabel}</p>
                      <p className="text-sm font-semibold text-[#0f172a]">{location}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="surface-card bg-[#eef2ff] p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0f172a]">{content.nextStepTitle}</h2>
              <ol className="mt-5 space-y-4">
                {[content.nextStep1, content.nextStep2, content.nextStep3].filter(Boolean).map((step, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm leading-6 text-[#1e293b]">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#4f46e5]/40 bg-white text-xs font-bold text-[#4f46e5]">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="surface-card p-6 sm:p-8">
              <h2 className="mb-4 font-display text-xl font-bold text-[#0f172a]">{content.socialTitle}</h2>
              <div className="flex flex-wrap gap-3">
                {socialLinks.github && (
                  <a
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex items-center gap-2 rounded-lg border border-[#334155]/30 bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaGithub className="h-4 w-4" /> GitHub
                  </a>
                )}
                {effectiveLinkedin && (
                  <a
                    href={effectiveLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex items-center gap-2 rounded-lg border border-[#334155]/30 bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaLinkedin className="h-4 w-4" /> LinkedIn
                  </a>
                )}
                {socialLinks.twitter && (
                  <a
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X / Twitter"
                    className="flex items-center gap-2 rounded-lg border border-[#334155]/30 bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaTwitter className="h-4 w-4" /> X / Twitter
                  </a>
                )}
                {email && (
                  <a
                    href={`mailto:${email}`}
                    aria-label="Email"
                    className="flex items-center gap-2 rounded-lg border border-[#334155]/30 bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaEnvelope className="h-4 w-4" /> Email
                  </a>
                )}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex items-center gap-2 rounded-lg border border-emerald-700 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-100"
                >
                  <FaWhatsapp className="h-4 w-4 text-emerald-600" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="mt-16">
          <div className="mb-8 text-center">
            <span className="section-eyebrow mb-3">Quick Answers</span>
            <h2 className="font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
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
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-semibold text-[#0f172a] transition hover:bg-[#f8fafc]"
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
                    <div className="border-t border-[#e2e8f0] px-6 py-4 text-sm leading-6 text-[#475569]">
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

import { useState } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function ContactForm({ name, email, phone, location, content, socialLinks }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', projectType: '', timeline: '', message: '' });
  const [sent, setSent] = useState(false);
  const whatsappNumber = (phone || '').replace(/\D/g, '');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Suraj, I would like to discuss a project.')}`
    : `https://wa.me/?text=${encodeURIComponent('Hi Suraj, I would like to discuss a project.')}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.projectType || 'Not specified'}\nTimeline: ${form.timeline || 'Not specified'}\n\n${form.message}`;
    if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    } else {
      const phoneNumber = (phone || '').replace(/\D/g, '');
      window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(`${form.subject}\n\n${body}`)}`, '_blank', 'noopener,noreferrer');
    }
    setSent(true);
  };

  const inputClass =
    'w-full rounded-lg border border-[#cbd5e1] bg-white px-4 py-2.5 text-sm text-[#0f172a] placeholder-[#94a3b8] outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/15';

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="section-eyebrow mb-4">Get In Touch</span>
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
            {phone && (
              <a
                className="surface-card-hover px-4 py-3.5 text-left"
                href={`tel:${phone}`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">Mobile</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#0f172a]">
                  <FaPhone className="h-3.5 w-3.5 text-[#4f46e5]" />
                  {phone}
                </p>
              </a>
            )}
            {email && (
              <a
                className="surface-card-hover px-4 py-3.5 text-left"
                href={`mailto:${email}`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">Email</p>
                <p className="mt-1 flex items-center gap-1.5 break-all text-sm font-bold text-[#0f172a]">
                  <FaEnvelope className="h-3.5 w-3.5 shrink-0 text-[#4f46e5]" />
                  {email}
                </p>
              </a>
            )}
            <a
              className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-left shadow-sm transition hover:border-emerald-300 hover:bg-emerald-100/80"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">WhatsApp</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-emerald-950">
                <FaWhatsapp className="h-4 w-4 text-emerald-600" />
                Message me
              </p>
            </a>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: Inquiry Form */}
          <div className="surface-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0f172a]">{content.formTitle}</h2>
            <p className="mt-1.5 text-sm text-[#475569]">{content.projectBriefHint}</p>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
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

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="inquiry-project-type" className="mb-1.5 block text-sm font-medium text-[#0f172a]">
                    {content.projectTypeLabel}
                  </label>
                  <select
                    id="inquiry-project-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">{content.projectTypePlaceholder}</option>
                    <option>{content.businessWebsiteOption}</option>
                    <option>{content.webApplicationOption}</option>
                    <option>{content.mobileApplicationOption}</option>
                    <option>{content.ecommerceOption}</option>
                    <option>{content.apiOption}</option>
                    <option>{content.otherProjectOption}</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="inquiry-timeline" className="mb-1.5 block text-sm font-medium text-[#0f172a]">
                    {content.timelineLabel}
                  </label>
                  <input
                    id="inquiry-timeline"
                    name="timeline"
                    type="text"
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    className={inputClass}
                    placeholder={content.timelinePlaceholder}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-message" className="mb-1.5 block text-sm font-medium text-[#0f172a]">
                  {content.messageLabel}
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                  placeholder={content.messagePlaceholder}
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:opacity-50"
              >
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
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                      <FaEnvelope className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#64748b]">{content.emailInfoLabel}</p>
                      <a href={`mailto:${email}`} className="text-sm font-semibold text-[#0f172a] transition hover:text-[#4f46e5]">
                        {email}
                      </a>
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

            <div className="rounded-2xl border border-[#c7d2fe] bg-[#eef2ff] p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-[#0f172a]">{content.nextStepTitle}</h2>
              <ol className="mt-5 space-y-4">
                {[content.nextStep1, content.nextStep2, content.nextStep3].filter(Boolean).map((step, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm leading-6 text-[#334155]">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-[#4f46e5] border border-[#c7d2fe]">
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
                    className="flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#c7d2fe] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaGithub className="h-4 w-4" /> GitHub
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#c7d2fe] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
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
                    className="flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#c7d2fe] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaTwitter className="h-4 w-4" /> X / Twitter
                  </a>
                )}
                {email && (
                  <a
                    href={`mailto:${email}`}
                    aria-label="Email"
                    className="flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-4 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:border-[#c7d2fe] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                  >
                    <FaEnvelope className="h-4 w-4" /> Email
                  </a>
                )}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 transition hover:border-emerald-300 hover:bg-emerald-100"
                >
                  <FaWhatsapp className="h-4 w-4 text-emerald-600" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

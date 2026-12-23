import Link from 'next/link';
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaPhone, FaDownload, FaArrowRight } from 'react-icons/fa';

export default function Hero({ name, tagline, content, socialLinks = {}, email = '', phone = '', skills = [] }) {
  const whatsappNumber = (phone || '').replace(/\D/g, '');
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Suraj, I would like to discuss a project.')}`
    : `https://wa.me/?text=${encodeURIComponent('Hi Suraj, I would like to discuss a project.')}`;

  const contactItems = [
    socialLinks.github && { href: socialLinks.github, icon: FaGithub, label: 'GitHub', external: true },
    socialLinks.linkedin && { href: socialLinks.linkedin, icon: FaLinkedin, label: 'LinkedIn', external: true },
    { href: whatsappHref, icon: FaWhatsapp, label: 'WhatsApp', external: true, accent: 'hover:border-emerald-500/50 hover:text-emerald-300' },
    phone && { href: `tel:${phone}`, icon: FaPhone, label: 'Call', external: false },
    email && { href: `mailto:${email}`, icon: FaEnvelope, label: 'Email', external: false },
  ].filter(Boolean);

  const highlightTechs = (skills && skills.length > 0 ? skills : ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB']).slice(0, 5);

  return (
    <section className="relative overflow-hidden border-b border-slate-800/60 px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36 lg:px-8">
      {/* Subtle architectural grid background */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_40%,transparent_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-blue-500/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {content.eyebrow}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
            {content.greeting}{' '}
            <span className="text-gradient">{name || 'Suraj Gupta'}</span>
            <span className="mt-3 block text-2xl font-semibold leading-snug text-slate-200 sm:text-3xl lg:text-4xl">
              {tagline || 'Freelance Web & App Developer'}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            {content.description}
          </p>

          {/* Core tech pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {highlightTechs.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1 font-mono text-xs font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition hover:bg-blue-400"
            >
              View Projects
              <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500/50 hover:bg-slate-800"
            >
              {content.primaryAction || 'Contact Me'}
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <FaDownload aria-hidden="true" className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>

          {/* Social & direct contact icons */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-slate-800/70 pt-6">
            <span className="mr-1 text-xs font-medium uppercase tracking-wider text-slate-500">Connect</span>
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-400 transition hover:border-blue-500/50 hover:text-blue-300 ${item.accent || ''}`}
              >
                <item.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Right visual summary card */}
        <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
          <div aria-hidden="true" className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-500/15 via-transparent to-cyan-400/10 blur-2xl" />
          <article className="surface-card relative p-6 shadow-2xl shadow-black/40 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-blue-300">
                {content.visualEyebrow}
              </span>
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <i className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <i className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              </span>
            </div>

            <h2 className="mt-6 font-display text-2xl font-bold leading-snug text-slate-50 sm:text-3xl">
              {content.visualTitle}
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base sm:leading-7">
              {content.visualDescription}
            </p>

            <div className="mt-6 grid gap-2.5">
              {(content.specialties || []).slice(0, 3).map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 transition hover:border-blue-500/30"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-500/10 font-mono text-xs font-semibold text-blue-300">
                    0{index + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-200">{item}</span>
                  <span aria-hidden="true" className="ml-auto text-slate-500">↗</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-5 text-xs text-slate-400">
              <span className="flex items-center gap-2 font-medium text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {content.experienceNote}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

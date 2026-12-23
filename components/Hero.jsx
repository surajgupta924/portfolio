import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaPhone, FaDownload, FaArrowRight } from 'react-icons/fa';

const ROLES = [
  'Full Stack Developer',
  'Next.js & React Specialist',
  'Web & Mobile App Builder',
  'API & SaaS Engineer',
];

export default function Hero({ name, tagline, content, socialLinks = {}, email = '', phone = '', skills = [] }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('process');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 20 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const effectivePhone = phone || '+91 6393524941';
  const effectiveLinkedin = socialLinks.linkedin || 'https://www.linkedin.com/in/suraj-gupta-43512428a/';
  const whatsappNumber = effectivePhone.replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Suraj, I would like to discuss a project.')}`;

  const contactItems = [
    socialLinks.github && { href: socialLinks.github, icon: FaGithub, label: 'GitHub', external: true },
    { href: effectiveLinkedin, icon: FaLinkedin, label: 'LinkedIn', external: true },
    { href: whatsappHref, icon: FaWhatsapp, label: 'WhatsApp', external: true, accent: 'hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700' },
    { href: `tel:${effectivePhone.replace(/\s+/g, '')}`, icon: FaPhone, label: 'Call', external: false },
    email && { href: `mailto:${email}`, icon: FaEnvelope, label: 'Email', external: false },
  ].filter(Boolean);

  const highlightTechs = (skills && skills.length > 0 ? skills : ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB']).slice(0, 6);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-[#e2e8f0] bg-[#f8fafc] px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8"
    >
      {/* Subtle interactive mouse-following glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${glowPos.x}% ${glowPos.y}%, rgba(79, 70, 229, 0.09), transparent 65%)`,
        }}
      />
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_20%,#000_30%,transparent_100%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#c7d2fe] bg-[#eef2ff] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#4f46e5]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {content.eyebrow}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#0f172a] sm:text-5xl lg:text-6xl">
            {content.greeting}{' '}
            <span className="text-gradient">{name || 'Suraj Gupta'}</span>
            <span className="mt-3 flex flex-wrap items-center gap-2 text-2xl font-semibold leading-snug text-[#1e293b] sm:text-3xl lg:text-4xl">
              <span>{ROLES[roleIndex] || tagline}</span>
              <span aria-hidden="true" className="inline-block h-7 w-[3px] animate-pulse bg-[#4f46e5] sm:h-8" />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#475569] sm:text-lg sm:leading-8">
            {content.description}
          </p>

          {/* Interactive core tech pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {highlightTechs.map((tech) => (
              <span
                key={tech}
                className="cursor-default rounded-lg border border-[#334155]/30 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#0f172a] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4338ca] hover:shadow-md"
            >
              View Projects
              <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#334155] bg-white px-6 py-3 text-sm font-semibold text-[#0f172a] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0f172a] hover:text-white"
            >
              {content.primaryAction || 'Contact Me'}
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#cbd5e1] bg-white px-5 py-3 text-sm font-medium text-[#334155] transition hover:border-[#0f172a] hover:text-[#0f172a]"
            >
              <FaDownload aria-hidden="true" className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>

          {/* Social & direct contact icons */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[#e2e8f0] pt-6">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#64748b]">Connect</span>
            {contactItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                title={item.label}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#334155]/30 bg-white text-[#0f172a] shadow-sm transition hover:-translate-y-0.5 hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5] ${item.accent || ''}`}
              >
                <item.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Interactive Showcase Card */}
        <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
          <article className="surface-card relative p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[#e2e8f0] pb-4">
              <div className="flex gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-1">
                {[
                  { id: 'process', label: 'Process' },
                  { id: 'stack', label: 'Stack' },
                  { id: 'impact', label: 'Impact' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                      activeTab === tab.id
                        ? 'bg-[#4f46e5] text-white shadow-sm'
                        : 'text-[#475569] hover:text-[#0f172a]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <i className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
            </div>

            {activeTab === 'process' && (
              <>
                <h2 className="mt-6 font-display text-2xl font-bold leading-snug text-[#0f172a]">
                  {content.visualTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                  {content.visualDescription}
                </p>
                <div className="mt-5 grid gap-2.5">
                  {(content.specialties || []).slice(0, 3).map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 transition hover:border-[#4f46e5]/50 hover:bg-[#eef2ff]/60"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] font-mono text-xs font-bold text-[#4f46e5]">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#0f172a]">{item}</span>
                      <span aria-hidden="true" className="ml-auto text-[#4f46e5]">↗</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'stack' && (
              <div className="mt-6 space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0f172a]">Core Technical Stack</h2>
                <p className="text-sm text-[#475569]">Modern, maintainable tools selected for speed and reliability.</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {highlightTechs.map((tech) => (
                    <div key={tech} className="flex items-center gap-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5 font-mono text-xs font-semibold text-[#0f172a]">
                      <span className="h-2 w-2 rounded-full bg-[#4f46e5]" />
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'impact' && (
              <div className="mt-6 space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0f172a]">Proven Delivery</h2>
                <p className="text-sm text-[#475569]">Hands-on engineering experience across startups and growing businesses.</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                    <p className="font-display text-2xl font-bold text-[#4f46e5]">3+ yrs</p>
                    <p className="mt-1 text-xs font-medium text-[#475569]">Development Experience</p>
                  </div>
                  <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
                    <p className="font-display text-2xl font-bold text-[#4f46e5]">30+</p>
                    <p className="mt-1 text-xs font-medium text-[#475569]">Projects Contributed</p>
                  </div>
                  <div className="col-span-2 rounded-xl border border-[#c7d2fe] bg-[#eef2ff] p-4">
                    <p className="text-sm font-bold text-[#0f172a]">Web · Mobile Apps · APIs · SaaS</p>
                    <p className="mt-1 text-xs text-[#334155]">End-to-end delivery from planning to production deployment.</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4 text-xs">
              <span className="flex items-center gap-2 font-semibold text-[#334155]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {content.experienceNote}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

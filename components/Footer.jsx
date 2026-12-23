import { useSite } from '../lib/siteContext';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa';

export default function Footer() {
  const { siteInfo, content } = useSite();
  const footer = content.footer;
  const navigation = content.navigation;
  const email = siteInfo?.contactEmail || '';
  const effectivePhone = siteInfo?.phone || '+91 6393524941';
  const effectiveLinkedin = siteInfo?.socialLinks?.linkedin || 'https://www.linkedin.com/in/suraj-gupta-43512428a/';
  const socialLinks = [
    { href: siteInfo?.socialLinks?.github, icon: FaGithub, label: 'GitHub' },
    { href: effectiveLinkedin, icon: FaLinkedin, label: 'LinkedIn' },
    { href: siteInfo?.socialLinks?.twitter, icon: FaTwitter, label: 'Twitter' },
    ...(email ? [{ href: `mailto:${email}`, icon: FaEnvelope, label: 'Email' }] : []),
  ].filter((social) => social.href);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { href: '/', label: navigation.homeLabel },
    { href: '/about', label: navigation.aboutLabel },
    { href: '/services', label: navigation.servicesLabel },
    { href: '/skills', label: navigation.skillsLabel },
    { href: '/experience', label: navigation.experienceLabel },
    { href: '/projects', label: navigation.projectsLabel },
    { href: '/contact', label: navigation.contactLabel },
  ];

  return (
    <footer className="relative border-t border-white/10 bg-[#0b1120] text-[#d1d5db]">
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-3/4 max-w-5xl bg-gradient-to-r from-transparent via-[#5b5ce6]/70 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <Link href="/" className="font-display text-2xl font-bold text-white hover:text-[#818cf8] transition-colors inline-block">
              {navigation.logoText}<span className="text-[#818cf8]">{navigation.logoSuffix}</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#9ca3af]">
              {footer.bio}
            </p>
            <div className="pt-2 flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#d1d5db] transition-all hover:border-[#5b5ce6] hover:bg-[#5b5ce6]/20 hover:text-white hover:scale-105"
                  aria-label={s.label}
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">{footer.navigationTitle}</h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[#9ca3af] hover:text-white transition-colors flex items-center gap-1.5">
                    <span className="text-[#818cf8] text-xs">›</span> {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services Offered */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">{footer.servicesTitle}</h4>
            <ul className="space-y-2.5 text-sm text-[#9ca3af]">
              {footer.services.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#818cf8]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">{footer.contactTitle}</h4>
            {siteInfo?.location && (
              <div className="flex items-start gap-3 text-sm text-[#9ca3af]">
                <FaMapMarkerAlt className="h-4 w-4 text-[#818cf8] mt-1 flex-shrink-0" />
                <span>{siteInfo.location}</span>
              </div>
            )}
            {email && (
              <div className="flex items-center gap-3 text-sm text-[#9ca3af]">
                <FaEnvelope className="h-4 w-4 text-[#818cf8] flex-shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </div>
            )}
            {siteInfo?.phone && (
              <div className="flex items-center gap-3 text-sm text-[#9ca3af]">
                <FaPhone className="h-4 w-4 text-[#818cf8] flex-shrink-0" />
                <a href={`tel:${siteInfo.phone}`} className="hover:text-white transition-colors">
                  {siteInfo.phone}
                </a>
              </div>
            )}
            <div className="pt-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#5b5ce6] px-4 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-[#4f46e5] transition"
              >
                {footer.ctaButton} &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9ca3af]">
          <p className="flex items-center gap-1">
            &copy; {new Date().getFullYear()} <span className="text-white font-medium">{footer.copyrightName}</span>. {footer.craftNote}
          </p>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-[#9ca3af] hover:text-white transition"
            >
              Admin Login
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[#d1d5db] hover:border-[#818cf8] hover:text-white transition"
              aria-label="Back to top"
            >
              <span>{footer.backToTopLabel}</span>
              <FaArrowUp className="h-2.5 w-2.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

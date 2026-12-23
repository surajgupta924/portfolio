import { useSite } from '../lib/siteContext';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FaBriefcase, FaCode, FaEnvelope, FaFolderOpen, FaHome, FaUser, FaCogs } from 'react-icons/fa';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const router = useRouter();
  const { content } = useSite();
  const navigation = content.navigation;

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '/', label: navigation.homeLabel, icon: FaHome },
    { href: '/about', label: navigation.aboutLabel, icon: FaUser },
    { href: '/services', label: navigation.servicesLabel, icon: FaCogs },
    { href: '/skills', label: navigation.skillsLabel, icon: FaCode },
    { href: '/experience', label: navigation.experienceLabel, icon: FaBriefcase },
    { href: '/projects', label: navigation.projectsLabel, icon: FaFolderOpen },
    { href: '/contact', label: navigation.contactLabel, icon: FaEnvelope },
  ];

  const isActive = (href) => router.pathname === href;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-all duration-200 ${
        scrolled ? 'border-[#cbd5e1] shadow-md shadow-slate-900/5' : 'border-[#e2e8f0]'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#0f172a] transition-colors hover:text-[#4f46e5]">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#c7d2fe] bg-[#eef2ff] font-mono text-xs font-bold text-[#4f46e5] transition-colors group-hover:bg-[#4f46e5] group-hover:text-white">
            {(navigation.logoText || 'SG').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
          </span>
          <span>
            {navigation.logoText}<span className="text-[#4f46e5]">{navigation.logoSuffix}</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-[#f8fafc] p-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                prefetch
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  isActive(link.href)
                    ? 'bg-white text-[#4f46e5] shadow-sm border border-[#e2e8f0]'
                    : 'text-[#475569] hover:text-[#0f172a]'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Project CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg bg-[#4f46e5] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca]"
          >
            {navigation.hireMeLabel}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#0f172a] transition-colors hover:bg-[#f8fafc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f46e5] lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-navigation" className="lg:hidden border-t border-[#e2e8f0] bg-white px-4 pb-5 pt-3 shadow-lg">
          <div className="space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                onClick={() => setMobileOpen(false)}
                className={`flex items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive(link.href) ? 'bg-[#eef2ff] text-[#4f46e5]' : 'text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a]'
                }`}
              >
                <link.icon aria-hidden="true" className="mr-3 h-4 w-4 shrink-0 text-[#4f46e5]" />
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-[#e2e8f0] pt-4">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl bg-[#4f46e5] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca]"
            >
              {navigation.hireMeLabel}
            </Link>
          </div>
        </div>
      )}
      {/* Scroll progress indicator */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#4f46e5] to-[#2563eb] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}

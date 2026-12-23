import { useSite } from '../lib/siteContext';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { FaBriefcase, FaCode, FaEnvelope, FaFolderOpen, FaHome, FaUser, FaCogs } from 'react-icons/fa';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const { content } = useSite();
  const navigation = content.navigation;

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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-50 transition-colors hover:text-blue-400">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-blue-500/30 bg-blue-500/10 font-mono text-xs font-bold text-blue-300 transition-colors group-hover:border-blue-400/60 group-hover:bg-blue-500/20">
            {(navigation.logoText || 'SG').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
          </span>
          <span>
            {navigation.logoText}<span className="text-blue-400">{navigation.logoSuffix}</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-slate-800/80 bg-slate-900/60 p-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                prefetch
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  isActive(link.href)
                    ? 'bg-slate-800 text-slate-50 shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'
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
            className="inline-flex items-center rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400"
          >
            {navigation.hireMeLabel}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:hidden"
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
        <div id="mobile-navigation" className="lg:hidden border-t border-slate-800/70 bg-slate-950/95 px-4 pb-5 pt-3 backdrop-blur-xl">
          <div className="space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch
                onClick={() => setMobileOpen(false)}
                className={`flex items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive(link.href) ? 'bg-slate-800/80 text-white' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <link.icon aria-hidden="true" className="mr-3 h-4 w-4 shrink-0 text-blue-400" />
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-slate-800/70 pt-4">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl bg-blue-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400"
            >
              {navigation.hireMeLabel}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

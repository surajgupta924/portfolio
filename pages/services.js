import { useState } from 'react';
import PageSEO from '../components/PageSEO';
import { publicPageProps } from '../lib/publicData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { getSiteContent } from '../lib/siteContent';
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaCloud,
  FaRocket,
  FaCheckCircle,
  FaArrowRight,
  FaWhatsapp,
} from 'react-icons/fa';

const iconMap = {
  FaCode,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaCloud,
  FaRocket,
};

function ServiceCard({ service, index, phone }) {
  const [expanded, setExpanded] = useState(false);
  const IconComponent = iconMap[service.icon] || FaCode;
  const features = service.features || [];
  const visibleFeatures = expanded ? features : features.slice(0, 3);
  const hasMore = features.length > 3;

  const whatsappNumber = (phone || '+91 6393524941').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi Suraj, I am interested in your "${service.title}" service.`
  )}`;

  return (
    <article
      style={{ '--card-delay': `${Math.min(index, 5) * 55}ms` }}
      className="portfolio-card-enter surface-card-hover group relative flex h-full flex-col overflow-hidden p-7 sm:p-8"
    >
      {/* Animated top accent line on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#4f46e5] to-[#2563eb] transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-[#4f46e5] group-hover:text-white">
          <IconComponent className="h-6 w-6" />
        </div>
        <span className="font-mono text-xs font-bold tracking-widest text-[#94a3b8] transition-colors group-hover:text-[#4f46e5]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="font-display text-xl font-bold leading-snug text-[#0f172a] transition-colors group-hover:text-[#4f46e5]">
        {service.title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-[#475569]">
        {service.description}
      </p>

      {features.length > 0 && (
        <div className="mt-5 flex-1 border-t border-[#e2e8f0] pt-4">
          <ul className="space-y-2.5">
            {visibleFeatures.map((feat, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs font-medium text-[#334155]">
                <FaCheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4f46e5]" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-3 text-xs font-semibold text-[#4f46e5] transition hover:text-[#4338ca]"
            >
              {expanded ? 'Show fewer features' : `+ ${features.length - 3} more features`}
            </button>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#e2e8f0] pt-5">
        <Link
          href="/contact"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#4f46e5] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4338ca]"
        >
          Get a Quote
          <FaArrowRight className="h-3 w-3" />
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp about ${service.title}`}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-600/40 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
        >
          <FaWhatsapp className="h-3.5 w-3.5 text-emerald-600" />
          WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function ServicesPage({ origin, siteInfo, services }) {
  const content = getSiteContent(siteInfo);

  return (
    <>
      <PageSEO page="services" origin={origin} />

      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <section className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="section-eyebrow mb-4">{content.services.eyebrow}</span>
              <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl lg:text-5xl">
                {content.services.title}
              </h1>
              <p className="mt-4 text-base leading-7 text-[#475569] sm:text-lg">
                {content.services.description}
              </p>
            </div>

            {services.length ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, index) => (
                  <ServiceCard
                    key={service._id || service.title}
                    service={service}
                    index={index}
                    phone={siteInfo?.phone}
                  />
                ))}
              </div>
            ) : (
              <p className="text-center text-[#475569]">{content.services.emptyMessage}</p>
            )}
          </div>
        </section>

        {/* Process Section */}
        <section className="border-t border-[#e2e8f0] bg-white px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="section-eyebrow mb-3">How We Work</span>
              <h2 className="font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
                A clear, milestone-driven process
              </h2>
              <p className="mt-3 text-[#475569]">
                Every project follows a transparent path from discovery to launch with regular progress reviews.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { step: '01', title: 'Discovery & Scope', desc: 'Clarify business goals, target users, core features, and realistic milestones.' },
                { step: '02', title: 'UI/UX & Architecture', desc: 'Plan clean interfaces, database structure, and API contracts before coding.' },
                { step: '03', title: 'Development & Reviews', desc: 'Build iteratively in milestones with live staging links for feedback.' },
                { step: '04', title: 'Testing & Launch', desc: 'Cross-device QA, performance tuning, deployment, and smooth handoff.' },
              ].map((item) => (
                <div key={item.step} className="surface-card-hover p-6">
                  <span className="inline-block rounded-md border border-[#c7d2fe] bg-[#eef2ff] px-2.5 py-1 font-mono text-xs font-bold text-[#4f46e5]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0f172a]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#e2e8f0]">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              {content.services.ctaTitle}
            </h2>
            <p className="mt-4 text-lg text-[#475569]">
              {content.services.ctaDescription}
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca]"
              >
                {content.services.ctaButton}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export function getStaticProps() {
  return publicPageProps('services', 'services');
}

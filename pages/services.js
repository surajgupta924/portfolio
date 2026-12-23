import PageSEO from '../components/PageSEO';
import { publicPageProps } from '../lib/publicData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';
import { getSiteContent } from '../lib/siteContent';
import { FaCode, FaServer, FaDatabase, FaMobileAlt, FaCloud, FaRocket } from 'react-icons/fa';

const iconMap = {
  FaCode: FaCode,
  FaServer: FaServer,
  FaDatabase: FaDatabase,
  FaMobileAlt: FaMobileAlt,
  FaCloud: FaCloud,
  FaRocket: FaRocket,
};

export default function ServicesPage({ origin, siteInfo, services }) {
  const content = getSiteContent(siteInfo);

  return (
    <>
      <PageSEO page="services" origin={origin} />

      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <section className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-300 mb-4">
                {content.services.eyebrow}
              </div>
              <h1 className="text-3xl font-bold text-slate-50 sm:text-4xl lg:text-5xl">
                {content.services.title}
              </h1>
              <p className="mt-4 text-lg text-slate-300">
                {content.services.description}
              </p>
            </div>

            {services.length ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {services?.map((service, index) => {
                  const IconComponent = iconMap[service.icon] || FaCode;
                  return (
                    <article
                      key={service._id}
                      style={{ '--card-delay': `${Math.min(index, 5) * 55}ms` }}
                      className="portfolio-card-enter surface-card-hover group relative p-7 sm:p-8"
                    >
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/60 text-blue-400 group-hover:border-blue-500/50 group-hover:text-blue-300 transition-colors">
                        <IconComponent className="h-7 w-7" />
                      </div>

                      <h3 className="text-xl font-bold text-slate-50 group-hover:text-blue-300 transition-colors mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-400 mb-6">
                        {service.description}
                      </p>

                      {service.features && service.features.length > 0 && (
                        <ul className="space-y-2 border-t border-slate-800 pt-4">
                          {service.features.map((feat, i) => (
                            <li key={i} className="flex items-center text-xs text-slate-300">
                              <span className="mr-2 h-1.5 w-1.5 rounded-full bg-blue-400"></span>
                              {feat}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  );
                })}
              </div>
            ) : <p className="text-center text-slate-400">{content.services.emptyMessage}</p>}
          </div>
        </section>

        {/* Process Section */}
        <section className="border-t border-slate-800/60 bg-slate-900/40 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="section-eyebrow mb-3">How We Work</span>
              <h2 className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">
                A clear, milestone-driven process
              </h2>
              <p className="mt-3 text-slate-300">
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
                  <span className="font-mono text-xs font-bold text-[#5b5ce6]">{item.step}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-50">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">
              {content.services.ctaTitle}
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              {content.services.ctaDescription}
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:from-blue-500 hover:to-blue-400"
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

import { useState } from 'react';
import PageSEO from '../components/PageSEO';
import { publicPageProps } from '../lib/publicData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import TechMarquee from '../components/TechMarquee';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import ScrollReveal from '../components/ScrollReveal';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import { getSiteContent } from '../lib/siteContent';

export default function Home({ origin, siteInfo, projects, services, hasMoreProjects }) {
  const featured = projects?.slice(0, 6) || [];
  const content = getSiteContent(siteInfo);
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      <PageSEO page="home" origin={origin} />

      <Navbar />

      <main id="main-content" className="flex-1 scroll-mt-20">
        {/* Hero */}
        <Hero
          name={siteInfo?.name}
          tagline={siteInfo?.tagline}
          avatarUrl={siteInfo?.avatarUrl}
          socialLinks={siteInfo?.socialLinks || {}}
          email={siteInfo?.contactEmail || ''}
          phone={siteInfo?.phone || ''}
          skills={siteInfo?.skills || []}
          content={{ ...content.home, specialties: content.footer.services }}
        />

        {/* Tech marquee */}
        <TechMarquee />

        {/* Featured projects */}
        <section id="projects-section" className="border-b border-[#e2e8f0] py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="section-eyebrow mb-3">
                    {featured.length ? 'Featured Work' : 'Core Capabilities'}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#000000] sm:text-3xl lg:text-4xl">
                    {featured.length ? content.home.projectsTitle : content.home.servicesTitle}
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-7 text-[#1e293b] sm:text-lg">
                    {featured.length ? content.home.projectsDescription : content.home.servicesDescription}
                  </p>
                </div>
                {hasMoreProjects && (
                  <Link
                    href="/projects"
                    className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#334155] bg-white px-5 py-2.5 text-sm font-semibold text-[#0f172a] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0f172a] hover:text-white"
                  >
                    {content.home.viewAllProjectsLabel}
                    <FaArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            </ScrollReveal>

            {featured.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((p, idx) => (
                  <ScrollReveal key={p._id} delay={Math.min(idx, 5) * 60}>
                    <ProjectCard project={p} onOpen={setActiveProject} />
                  </ScrollReveal>
                ))}
              </div>
            ) : services?.length ? (
              <>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {services.slice(0, 3).map((service, index) => (
                    <ScrollReveal key={service._id || service.title} delay={index * 70}>
                      <article className="surface-card-hover flex h-full flex-col p-6">
                        <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#4f46e5]">
                          0{index + 1} / SERVICE
                        </span>
                        <h3 className="mt-4 font-display text-xl font-bold text-[#000000]">{service.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-6 text-[#1e293b]">{service.description}</p>
                        {service.features?.length > 0 && (
                          <ul className="mt-5 flex flex-wrap gap-2">
                            {service.features.slice(0, 3).map((feature) => (
                              <li
                                key={feature}
                                className="rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1 text-xs font-medium text-[#0f172a]"
                              >
                                {feature}
                              </li>
                            ))}
                          </ul>
                        )}
                        <Link href="/contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4f46e5] hover:text-[#4338ca]">
                          Discuss this service <span aria-hidden="true">↗</span>
                        </Link>
                      </article>
                    </ScrollReveal>
                  ))}
                </div>
                {services.length > 3 && (
                  <div className="mt-8 text-center">
                    <Link
                      href="/services"
                      className="inline-flex items-center rounded-xl border border-[#334155] bg-white px-6 py-3 text-sm font-semibold text-[#0f172a] transition hover:bg-[#0f172a] hover:text-white"
                    >
                      {content.home.viewAllServicesLabel} &rarr;
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <div className="surface-card p-12 text-center">
                <p className="text-[#1e293b]">{content.home.projectsEmpty}</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="surface-card mx-auto max-w-4xl p-8 text-center sm:p-12">
              <span className="section-eyebrow mb-4">Let&apos;s Collaborate</span>
              <h2 className="font-display text-2xl font-bold text-[#000000] sm:text-3xl lg:text-4xl">
                {content.home.ctaTitle}
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#1e293b] sm:text-lg">
                {content.home.ctaDescription}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4338ca] hover:shadow-md"
                >
                  {content.home.ctaPrimary}
                  <FaArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-xl border border-[#334155] bg-white px-7 py-3.5 text-sm font-semibold text-[#0f172a] transition hover:-translate-y-0.5 hover:bg-[#0f172a] hover:text-white"
                >
                  {content.home.ctaSecondary}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      <Footer />
    </>
  );
}

export function getStaticProps() {
  return publicPageProps('home', ['projects', 'services'], 7);
}

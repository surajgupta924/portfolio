import { useMemo, useState } from 'react';
import PageSEO from '../components/PageSEO';
import { publicPageProps } from '../lib/publicData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Link from 'next/link';
import { getSiteContent } from '../lib/siteContent';

export default function ProjectsPage({ origin, siteInfo, projects, services }) {
  const content = getSiteContent(siteInfo);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const categories = useMemo(() => {
    const types = (projects || []).map((p) => p.projectType).filter(Boolean);
    return ['All', ...Array.from(new Set(types))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (!projects) return [];
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.projectType === selectedCategory);
  }, [projects, selectedCategory]);

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);
  const hasMore = filteredProjects.length > 6;

  return (
    <>
      <PageSEO page="projects" origin={origin} />

      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <section className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <span className="section-eyebrow mb-3">Portfolio Showcase</span>
              <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl lg:text-5xl">
                {content.projects.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-[#475569]">
                {content.projects.description}
              </p>
            </div>

            {/* Interactive Category Filters */}
            {categories.length > 1 && (
              <div className="mb-10 flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  const count = cat === 'All'
                    ? (projects || []).length
                    : (projects || []).filter((p) => p.projectType === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setShowAll(false);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
                          : 'border-[#cbd5e1] bg-white text-[#334155] hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                          active ? 'bg-white/20 text-white' : 'bg-[#f1f5f9] text-[#475569]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {visibleProjects.length > 0 ? (
              <>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleProjects.map((project) => (
                    <ProjectCard key={project._id} project={project} onOpen={setActiveProject} />
                  ))}
                </div>

                {hasMore && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#334155] bg-white px-6 py-3 text-sm font-semibold text-[#0f172a] shadow-sm transition hover:bg-[#0f172a] hover:text-white"
                    >
                      {showAll ? 'Show Less Projects' : `Show All ${filteredProjects.length} Projects`}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="surface-card p-8 sm:p-10">
                  <p className="text-xl font-semibold text-[#0f172a]">{content.projects.emptyTitle}</p>
                  <p className="mt-3 max-w-3xl leading-7 text-[#475569]">{content.projects.emptyDescription}</p>
                </div>
                {services?.length > 0 && (
                  <div className="mt-14">
                    <div className="mb-7">
                      <h2 className="text-2xl font-bold text-[#0f172a]">{content.projects.projectTypesTitle}</h2>
                      <p className="mt-3 max-w-3xl leading-7 text-[#475569]">{content.projects.projectTypesDescription}</p>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {services.map((service, index) => (
                        <article
                          key={service._id || service.title}
                          style={{ '--card-delay': `${Math.min(index, 5) * 65}ms` }}
                          className="portfolio-card-enter surface-card-hover p-6"
                        >
                          <h3 className="text-lg font-semibold text-[#0f172a]">{service.title}</h3>
                          <p className="mt-3 text-sm leading-6 text-[#475569]">{service.description}</p>
                          {service.features?.length > 0 && (
                            <ul className="mt-5 space-y-2 border-t border-[#e2e8f0] pt-4">
                              {service.features.slice(0, 4).map((feature) => (
                                <li key={feature} className="flex gap-2 text-sm text-[#334155]">
                                  <span className="text-[#4f46e5]">✓</span>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          )}
                          <Link href="/contact" className="mt-6 inline-flex text-sm font-semibold text-[#4f46e5] hover:text-[#4338ca]">
                            Discuss a similar project <span aria-hidden="true" className="ml-2">↗</span>
                          </Link>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#e2e8f0]">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-[#0f172a] sm:text-3xl">
              {content.projects.ctaTitle}
            </h2>
            <p className="mt-4 text-lg text-[#475569]">{content.projects.ctaDescription}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca]"
              >
                {content.projects.ctaButton}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />

      <Footer />
    </>
  );
}

export function getStaticProps() {
  return publicPageProps('projects', ['projects', 'services']);
}

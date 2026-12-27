import PageSEO from '../components/PageSEO';
import { publicPageProps } from '../lib/publicData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import Link from 'next/link';
import { FaBriefcase, FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { getSiteContent } from '../lib/siteContent';

export default function ExperiencePage({ origin, siteInfo, experience: experiences }) {
  const content = getSiteContent(siteInfo);

  return (
    <>
      <PageSEO page="experience" origin={origin} />

      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <section className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-5xl">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-14">
                <span className="section-eyebrow mb-4">{content.experience.eyebrow}</span>
                <h1 className="font-display text-3xl font-bold text-[#000000] sm:text-4xl lg:text-5xl">
                  {content.experience.title}
                </h1>
                <p className="mt-4 text-base leading-7 text-[#1e293b] sm:text-lg">
                  {content.experience.description}
                </p>
              </div>
            </ScrollReveal>

            <div className="mb-14 grid gap-4 sm:grid-cols-3">
              {[
                { value: '3 years', label: 'Web and app development experience' },
                { value: '30+', label: 'Projects worked across' },
                { value: 'Web · App · API', label: 'Product work from interface to backend' },
              ].map((stat, idx) => (
                <ScrollReveal key={stat.value} delay={idx * 70}>
                  <article className="surface-card-hover p-6 text-center">
                    <p className="font-display text-2xl font-bold text-[#4f46e5] sm:text-3xl">{stat.value}</p>
                    <p className="mt-2 text-sm font-medium text-[#1e293b]">{stat.label}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <div className="surface-card mb-14 p-7 sm:p-9">
                <h2 className="font-display text-xl font-bold text-[#000000]">
                  Experience across the product lifecycle
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#1e293b] sm:text-base">
                  Across these projects, my work has included clarifying requirements, shaping responsive interfaces, implementing application features, connecting APIs and databases, and refining flows from feedback. I keep scope and progress visible so clients can make informed decisions throughout delivery.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    'Requirements and scope',
                    'Responsive web development',
                    'Application features',
                    'API and database integration',
                    'Testing and launch support',
                    'Ongoing improvements',
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#c7d2fe] bg-[#eef2ff] px-3 py-1.5 text-xs font-semibold text-[#312e81]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {experiences.length ? (
              <div className="relative border-l-2 border-[#334155]/30 ml-4 md:ml-8 pl-6 md:pl-8 space-y-10">
                {experiences.map((exp, idx) => (
                  <ScrollReveal key={exp._id} delay={idx * 80}>
                    <div className="relative group">
                      {/* Timeline dot */}
                      <div className="absolute -left-[37px] md:-left-[45px] top-1.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#4f46e5] bg-white text-[#4f46e5] shadow-sm transition-all group-hover:scale-110 group-hover:bg-[#4f46e5] group-hover:text-white">
                        <FaBriefcase className="h-3.5 w-3.5" />
                      </div>

                      <div className="surface-card-hover p-6 md:p-8">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                          <div>
                            <h3 className="font-display text-xl font-bold text-[#000000] transition-colors group-hover:text-[#4f46e5]">
                              {exp.role}
                            </h3>
                            <p className="text-base font-semibold text-[#4f46e5]">{exp.company}</p>
                          </div>
                          <div className="flex flex-col sm:items-end text-xs text-[#334155] gap-1">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 font-semibold text-[#0f172a]">
                              <FaCalendarAlt className="text-[#4f46e5]" /> {exp.period}
                            </span>
                            {exp.location && (
                              <span className="flex items-center gap-1.5 font-medium">
                                <FaMapMarkerAlt className="text-[#4f46e5]" /> {exp.location}
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-sm leading-7 text-[#1e293b] mb-5">
                          {exp.description}
                        </p>

                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#e2e8f0]">
                            {exp.technologies.map((t, tIdx) => (
                              <span
                                key={tIdx}
                                className="rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1 font-mono text-xs font-semibold text-[#0f172a]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <div className="surface-card p-8 text-center">
                <p className="text-sm leading-7 text-[#1e293b] sm:text-base">{content.experience.emptyMessage}</p>
              </div>
            )}

            {/* Education Milestone */}
            {(content.experience.educationDegree || content.experience.educationField) && (
              <ScrollReveal>
                <div className="mt-16 border-t border-[#e2e8f0] pt-14">
                  <h2 className="font-display text-2xl font-bold text-[#000000] mb-6 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                      <FaGraduationCap className="h-5 w-5" />
                    </span>
                    {content.experience.educationTitle}
                  </h2>
                  <div className="surface-card-hover p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#000000]">{content.experience.educationDegree}</h3>
                        <p className="text-sm text-[#4f46e5] font-semibold">{content.experience.educationField}</p>
                      </div>
                      <span className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1 text-xs font-semibold text-[#0f172a]">
                        {content.experience.educationResult}
                      </span>
                    </div>
                    <p className="text-sm text-[#1e293b] mt-4 leading-7">
                      {content.experience.educationDescription}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-[#e2e8f0]">
          <ScrollReveal>
            <div className="surface-card mx-auto max-w-4xl p-8 text-center sm:p-12">
              <h2 className="font-display text-2xl font-bold text-[#000000] sm:text-3xl">
                {content.experience.ctaTitle}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#1e293b] sm:text-lg">
                {content.experience.ctaDescription}
              </p>
              <div className="mt-8 flex justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4338ca] hover:shadow-md"
                >
                  {content.experience.ctaButton}
                  <FaArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </>
  );
}

export function getStaticProps() {
  return publicPageProps('experience', 'experience');
}

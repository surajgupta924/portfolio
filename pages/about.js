import Avatar from '../components/Avatar';
import PageSEO from '../components/PageSEO';
import { publicPageProps } from '../lib/publicData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import Link from 'next/link';
import { FaUserCheck, FaLaptopCode, FaRoute, FaArrowRight } from 'react-icons/fa';
import { getSiteContent } from '../lib/siteContent';

export default function AboutPage({ origin, siteInfo }) {
  const content = getSiteContent(siteInfo);
  const about = content.about;
  const bioText = /(?:5\s*\+?\s*years?|five years|2\s*\+?\s*years?|two years)/i.test(siteInfo?.bio || '')
    ? about.whoDescription
    : siteInfo?.bio || about.whoDescription;

  const pillars = [
    {
      num: '01',
      icon: FaUserCheck,
      title: about.whoTitle,
      description: about.whoDescription,
    },
    {
      num: '02',
      icon: FaLaptopCode,
      title: about.whatTitle,
      description: about.whatDescription,
    },
    {
      num: '03',
      icon: FaRoute,
      title: about.howTitle,
      description: about.howDescription,
    },
  ];

  return (
    <>
      <PageSEO page="about" origin={origin} />

      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Hero */}
        <section className="px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="surface-card grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[0.38fr_1fr] lg:gap-14">
                {/* Avatar */}
                <div className="flex flex-col items-center">
                  <div className="relative">
                    <div aria-hidden="true" className="absolute -inset-2 rounded-full bg-gradient-to-br from-[#4f46e5]/20 to-[#2563eb]/20 blur-xl" />
                    <Avatar src={about.imageUrl || siteInfo?.avatarUrl} name={siteInfo?.name} alt={about.imageAlt} priority />
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-950">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Available for Freelance Projects
                  </div>
                </div>

                {/* Intro */}
                <div className="text-center lg:text-left">
                  <span className="section-eyebrow mb-4">About Me</span>
                  <h1 className="font-display text-3xl font-bold leading-tight text-[#000000] sm:text-4xl lg:text-5xl">
                    {about.title}
                  </h1>
                  <p className="mt-5 text-base leading-7 text-[#1e293b] sm:text-lg sm:leading-8">
                    {bioText}
                  </p>

                  {/* Quick highlights */}
                  <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-left">
                      <p className="font-display text-2xl font-bold text-[#4f46e5]">3+ yrs</p>
                      <p className="text-xs font-semibold text-[#334155]">Experience</p>
                    </div>
                    <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-left">
                      <p className="font-display text-2xl font-bold text-[#4f46e5]">30+</p>
                      <p className="text-xs font-semibold text-[#334155]">Projects Built</p>
                    </div>
                    <div className="col-span-2 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-left sm:col-span-1">
                      <p className="font-display text-2xl font-bold text-[#4f46e5]">Full Stack</p>
                      <p className="text-xs font-semibold text-[#334155]">Web · App · API</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Three Pillar Cards */}
        <section className="px-4 sm:px-6 lg:px-8 py-10">
          <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal key={pillar.num} delay={idx * 100}>
                  <article className="surface-card-hover group relative flex h-full flex-col overflow-hidden p-7 sm:p-8">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#4f46e5] to-[#2563eb] transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#4f46e5] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-widest text-[#64748b] transition-colors group-hover:text-[#4f46e5]">
                        {pillar.num}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold leading-snug text-[#000000] transition-colors group-hover:text-[#4f46e5]">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-[#1e293b]">
                      {pillar.description}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* Skills */}
        <section className="px-4 sm:px-6 lg:px-8 py-12">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="surface-card p-7 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-[#000000] mb-6">
                  {about.skillsTitle}
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {(siteInfo?.skills || []).map((skill, i) => (
                    <span
                      key={i}
                      className="cursor-default rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-4 py-2 text-sm font-semibold text-[#0f172a] transition hover:-translate-y-0.5 hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="font-display text-2xl font-bold text-[#000000] sm:text-3xl">
                {about.ctaTitle}
              </h2>
              <p className="mt-4 text-base leading-7 text-[#1e293b] sm:text-lg">{about.ctaDescription}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#4338ca] hover:shadow-md"
                >
                  {about.ctaPrimary}
                  <FaArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-xl border border-[#334155] bg-white px-6 py-3 text-sm font-semibold text-[#0f172a] transition hover:-translate-y-0.5 hover:bg-[#0f172a] hover:text-white"
                >
                  {about.ctaSecondary}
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
  return publicPageProps('about');
}

import { useState } from 'react';
import PageSEO from '../components/PageSEO';
import { publicPageProps } from '../lib/publicData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TechMarquee from '../components/TechMarquee';
import Link from 'next/link';
import { FaReact, FaNodeJs, FaPhp, FaPython, FaDatabase, FaTools } from 'react-icons/fa';
import { getSiteContent, defaultSkillCategories } from '../lib/siteContent';

export default function SkillsPage({ origin, siteInfo }) {
  const content = getSiteContent(siteInfo);
  const categoryIcons = { FaReact, FaNodeJs, FaPhp, FaPython, FaDatabase, FaTools };
  const skillCategories = siteInfo?.siteContent?.skills?.customCategories
    ? siteInfo.skillCategories
    : siteInfo?.skillCategories?.length
    ? siteInfo.skillCategories
    : defaultSkillCategories;

  const [selected, setSelected] = useState('All');
  const filterLabels = ['All', ...skillCategories.map((c) => c.category)];
  const visibleCategories = selected === 'All'
    ? skillCategories
    : skillCategories.filter((c) => c.category === selected);

  return (
    <>
      <PageSEO page="skills" origin={origin} />

      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        <section className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="section-eyebrow mb-4">{content.skills.eyebrow}</span>
              <h1 className="font-display text-3xl font-bold text-[#0f172a] sm:text-4xl lg:text-5xl">
                {content.skills.title}
              </h1>
              <p className="mt-4 text-lg text-[#475569]">
                {content.skills.description}
              </p>
            </div>

            {/* Interactive Skill Category Filter */}
            <div className="mb-10 flex flex-wrap justify-center gap-2">
              {filterLabels.map((label) => {
                const active = selected === label;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setSelected(label)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-[#4f46e5] bg-[#4f46e5] text-white shadow-sm'
                        : 'border-[#cbd5e1] bg-white text-[#334155] hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {visibleCategories.map((cat, idx) => {
                const Icon = categoryIcons[cat.icon] || FaTools;
                return (
                  <div
                    key={cat.category || idx}
                    className="surface-card-hover p-7 sm:p-8"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c7d2fe] bg-[#eef2ff] text-[#4f46e5]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#0f172a]">{cat.category}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {cat.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="cursor-default rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-1.5 text-sm font-semibold text-[#0f172a] transition hover:-translate-y-0.5 hover:border-[#4f46e5] hover:bg-[#eef2ff] hover:text-[#4f46e5]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Skills List from DB */}
            {siteInfo?.skills && siteInfo.skills.length > 0 && (
              <div className="surface-card mt-10 p-7 sm:p-8">
                <h3 className="font-display text-lg font-bold text-[#0f172a] mb-4">{content.skills.additionalSkillsTitle}</h3>
                <div className="flex flex-wrap gap-2">
                  {siteInfo.skills.map((s, i) => (
                    <span
                      key={i}
                      className="rounded-md border border-[#c7d2fe] bg-[#eef2ff] px-3 py-1 text-xs font-semibold text-[#4f46e5]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Marquee */}
        <div className="my-8">
          <TechMarquee />
        </div>

        {/* CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
              {content.skills.ctaTitle}
            </h2>
            <p className="mt-4 text-lg text-[#475569]">
              {content.skills.ctaDescription}
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4338ca]"
              >
                {content.skills.ctaButton}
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
  return publicPageProps('skills');
}

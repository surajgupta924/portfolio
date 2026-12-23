import { useSite } from '../lib/siteContext';

export default function TechMarquee() {
  const { content: { marqueeSkills: techs } } = useSite();

  const doubled = [...techs, ...techs];

  return (
    <section className="border-y border-white/10 bg-[#0b1120] py-5">
      <div className="marquee-container">
        <div className="marquee-track gap-6">
          {doubled.map((tech, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2.5 px-4 text-sm font-semibold text-white transition-colors hover:text-[#a5b4fc]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#5b5ce6]/40 bg-[#5b5ce6]/20 text-xs font-mono font-bold text-[#c7d2fe]">
                {tech.charAt(0)}
              </span>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

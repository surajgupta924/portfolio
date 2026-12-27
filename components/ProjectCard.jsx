import { useSite } from '../lib/siteContext';
import { FaExternalLinkAlt, FaGithub, FaExpandAlt } from 'react-icons/fa';

export default function ProjectCard({ project, onOpen }) {
  const { content: { projects: content } } = useSite();

  return (
    <article
      onClick={() => onOpen && onOpen(project)}
      className={`portfolio-card-enter surface-card-hover group flex h-full flex-col overflow-hidden ${
        onOpen ? 'cursor-pointer' : ''
      }`}
    >
      {project.imageUrl && (
        <div className="relative aspect-video overflow-hidden border-b border-[#e2e8f0] bg-[#f1f5f9]">
          <img
            src={project.imageUrl}
            alt={project.imageAlt || project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {project.isSample && (
            <span className="absolute right-3 top-3 rounded-full border border-[#334155]/30 bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0f172a] shadow-sm backdrop-blur-sm">
              Concept
            </span>
          )}
          {onOpen && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0f172a]/85 px-3 py-1 text-[11px] font-semibold text-white opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
              <FaExpandAlt className="h-2.5 w-2.5" />
              View Details
            </span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-[#0f172a] transition-colors group-hover:text-[#4f46e5]">
            {project.title}
          </h3>
        </div>
        <p className="flex-1 text-sm leading-6 text-[#475569]">
          {project.description}
        </p>

        {project.techStack && project.techStack.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-2">
            {project.techStack.map((tech, i) => (
              <li
                key={i}
                className="rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#334155]"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-4 border-t border-[#e2e8f0] pt-4 text-sm">
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group/btn inline-flex items-center gap-2 rounded-lg bg-[#4f46e5] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4338ca] hover:shadow-md active:translate-y-0"
            >
              <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              {content.demoLinkLabel || 'Live Demo'}
            </a>
          ) : (
            <a
              href={`https://wa.me/916393524941?text=${encodeURIComponent(`Hi Suraj, I would like to request a demo for "${project.title}".`)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-100 hover:shadow-md"
            >
              Demo on Request &rarr;
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#0f172a]"
            >
              <FaGithub aria-hidden="true" className="h-3.5 w-3.5" />
              {content.sourceLinkLabel || 'Source Code'}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

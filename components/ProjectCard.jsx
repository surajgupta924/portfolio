import { useSite } from '../lib/siteContext';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function ProjectCard({ project }) {
  const { content: { projects: content } } = useSite();

  return (
    <article className="portfolio-card-enter surface-card-hover group flex h-full flex-col overflow-hidden">
      {project.imageUrl && (
        <div className="relative aspect-video overflow-hidden border-b border-[#e2e8f0] bg-[#f1f5f9]">
          <img
            src={project.imageUrl}
            alt={project.imageAlt || project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {project.isSample && (
            <span className="absolute right-3 top-3 rounded-full border border-[#e2e8f0] bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#334155] shadow-sm backdrop-blur-sm">
              Concept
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
                className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#334155]"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-4 border-t border-[#e2e8f0] pt-4 text-sm">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#4f46e5] transition-colors hover:text-[#4338ca]"
            >
              <FaExternalLinkAlt aria-hidden="true" className="h-3 w-3" />
              {content.demoLinkLabel || 'Live Demo'}
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#475569] transition-colors hover:text-[#0f172a]"
            >
              <FaGithub aria-hidden="true" className="h-3.5 w-3.5" />
              {content.sourceLinkLabel || 'Source Code'}
            </a>
          )}
          {!project.demoUrl && !project.repoUrl && project.isSample && (
            <span className="text-xs font-medium text-[#64748b]">Demo &amp; source links configurable in admin</span>
          )}
        </div>
      </div>
    </article>
  );
}

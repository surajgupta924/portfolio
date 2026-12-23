import { useSite } from '../lib/siteContext';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function ProjectCard({ project }) {
  const { content: { projects: content } } = useSite();

  return (
    <article className="portfolio-card-enter surface-card-hover group flex h-full flex-col overflow-hidden">
      {project.imageUrl && (
        <div className="relative aspect-video overflow-hidden border-b border-slate-800/80 bg-slate-950">
          <img
            src={project.imageUrl}
            alt={project.imageAlt || project.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          {project.isSample && (
            <span className="absolute right-3 top-3 rounded-full border border-amber-400/30 bg-slate-950/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200 backdrop-blur-sm">
              Concept
            </span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-snug text-slate-50 transition-colors group-hover:text-blue-300">
            {project.title}
          </h3>
        </div>
        <p className="flex-1 text-sm leading-6 text-slate-400">
          {project.description}
        </p>

        {project.techStack && project.techStack.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-2">
            {project.techStack.map((tech, i) => (
              <li
                key={i}
                className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-4 border-t border-slate-800/70 pt-4 text-sm">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-blue-400 transition-colors hover:text-blue-300"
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
              className="inline-flex items-center gap-1.5 font-medium text-slate-400 transition-colors hover:text-slate-200"
            >
              <FaGithub aria-hidden="true" className="h-3.5 w-3.5" />
              {content.sourceLinkLabel || 'Source Code'}
            </a>
          )}
          {!project.demoUrl && !project.repoUrl && project.isSample && (
            <span className="text-xs text-slate-500">Demo &amp; source links configurable in admin</span>
          )}
        </div>
      </div>
    </article>
  );
}

import { useEffect } from 'react';
import { FaTimes, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="surface-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-0 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {project.imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden border-b border-[#e2e8f0] bg-[#f1f5f9]">
            <img
              src={project.imageUrl}
              alt={project.imageAlt || project.title}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#334155]/40 bg-white/95 text-[#0f172a] shadow-md transition hover:bg-[#0f172a] hover:text-white"
            >
              <FaTimes className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {project.projectType && (
              <span className="rounded-full border border-[#c7d2fe] bg-[#eef2ff] px-3 py-1 text-xs font-semibold text-[#4f46e5]">
                {project.projectType}
              </span>
            )}
            {project.isSample && (
              <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                Concept Showcase
              </span>
            )}
          </div>

          <h2 id="project-modal-title" className="mt-4 font-display text-2xl font-bold text-[#0f172a] sm:text-3xl">
            {project.title}
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">
            {project.description}
          </p>

          {project.techStack && project.techStack.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                Technologies Used
              </h3>
              <ul className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <li
                    key={i}
                    className="rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 py-1 font-mono text-xs font-semibold text-[#0f172a]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e2e8f0] pt-5">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 rounded-xl bg-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4338ca] hover:shadow-md"
              >
                <FaExternalLinkAlt className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                Live Demo
              </a>
            ) : (
              <a
                href={`https://wa.me/916393524941?text=${encodeURIComponent(`Hi Suraj, I would like to request a demo for "${project.title}".`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-100 hover:shadow-md"
              >
                Demo available on request &rarr;
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#334155] bg-white px-5 py-2.5 text-sm font-semibold text-[#0f172a] transition hover:bg-[#0f172a] hover:text-white"
              >
                <FaGithub className="h-4 w-4" />
                Source Code
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="ml-auto rounded-xl border border-[#e2e8f0] px-4 py-2.5 text-sm font-semibold text-[#475569] transition hover:bg-[#f8fafc] hover:text-[#0f172a]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

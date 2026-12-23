import { useState } from 'react';
import { FaTimes, FaPlus } from 'react-icons/fa';

const PRESET_IMAGES = [
  { label: 'Hospital Dashboard', url: '/images/projects/hospital-management.png' },
  { label: 'School Portal', url: '/images/projects/school-management.png' },
  { label: 'Gym Management', url: '/images/projects/gym-management.png' },
  { label: 'Real Estate Platform', url: '/images/projects/real-estate-management.png' },
  { label: 'Society Portal', url: '/images/projects/society-management.png' },
];

export default function AddProjectModal({ isOpen, onClose, onAdd }) {
  const [form, setForm] = useState({
    title: '',
    projectType: 'Web Application',
    description: '',
    techStack: 'React, Next.js, Node.js',
    imageUrl: '/images/projects/real-estate-management.png',
    demoUrl: '',
    repoUrl: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) return;

    const newProject = {
      _id: `custom-${Date.now()}`,
      title: form.title.trim(),
      projectType: form.projectType.trim() || 'Web Application',
      description: form.description.trim(),
      techStack: form.techStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      imageUrl: form.imageUrl.trim() || '/images/projects/real-estate-management.png',
      imageAlt: `${form.title.trim()} preview`,
      demoUrl: form.demoUrl.trim(),
      repoUrl: form.repoUrl.trim(),
      isCustom: true,
    };

    onAdd(newProject);
    setForm({
      title: '',
      projectType: 'Web Application',
      description: '',
      techStack: 'React, Next.js, Node.js',
      imageUrl: '/images/projects/real-estate-management.png',
      demoUrl: '',
      repoUrl: '',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-project-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 p-6 shadow-2xl sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 id="add-project-title" className="font-display text-xl font-bold text-slate-50">
              Add New Project
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Saved locally in your browser so it appears right away in the portfolio grid.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <FaTimes className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="proj-title" className="mb-1.5 block text-xs font-medium text-slate-300">
                Project Title *
              </label>
              <input
                id="proj-title"
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Inventory Management App"
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="proj-type" className="mb-1.5 block text-xs font-medium text-slate-300">
                Category
              </label>
              <input
                id="proj-type"
                type="text"
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                placeholder="e.g. SaaS, Web App, E-commerce"
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="proj-desc" className="mb-1.5 block text-xs font-medium text-slate-300">
              Description *
            </label>
            <textarea
              id="proj-desc"
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Briefly describe what this project solves, key features, and your role..."
              className="w-full resize-none rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="proj-tech" className="mb-1.5 block text-xs font-medium text-slate-300">
              Tech Stack (comma separated)
            </label>
            <input
              id="proj-tech"
              type="text"
              value={form.techStack}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
              placeholder="Next.js, TypeScript, Node.js, MongoDB"
              className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="proj-img" className="mb-1.5 block text-xs font-medium text-slate-300">
              Preview Image URL (or pick a preset below)
            </label>
            <input
              id="proj-img"
              type="text"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="https://... or /images/projects/..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setForm({ ...form, imageUrl: preset.url })}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition ${
                    form.imageUrl === preset.url
                      ? 'border-blue-500 bg-blue-500/20 text-blue-200'
                      : 'border-slate-700 bg-slate-800/60 text-slate-400 hover:border-slate-600 hover:text-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="proj-demo" className="mb-1.5 block text-xs font-medium text-slate-300">
                Live Demo URL
              </label>
              <input
                id="proj-demo"
                type="url"
                value={form.demoUrl}
                onChange={(e) => setForm({ ...form, demoUrl: e.target.value })}
                placeholder="https://..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="proj-repo" className="mb-1.5 block text-xs font-medium text-slate-300">
                Source Code URL
              </label>
              <input
                id="proj-repo"
                type="url"
                value={form.repoUrl}
                onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400"
            >
              <FaPlus className="h-3.5 w-3.5" />
              Add Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

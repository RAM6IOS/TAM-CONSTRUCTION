import { useEffect, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  Lang,
  PageRoute,
  PROJECT_CATEGORY_KEYS,
  ProjectCategoryKey,
  TRANSLATIONS,
} from '../data/tamData';

interface ProjectsPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute, anchor?: string, preselectProjectType?: string) => void;
}

export function ProjectsPage({ lang, onNavigate }: ProjectsPageProps) {
  const t = TRANSLATIONS[lang].projects;
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategoryKey>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? t.items
      : t.items.filter((project) => project.categoryKey === selectedCategory);

  const activeProject = activeProjectId
    ? t.items.find((p) => p.id === activeProjectId) ?? null
    : null;

  useEffect(() => {
    if (!activeProjectId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProjectId(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeProjectId]);

  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-secondary text-on-secondary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
              {t.headerEyebrow}
            </span>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-secondary max-w-3xl text-balance">
            {t.headerTitle}
          </h1>
          <p className="font-body text-body-lg text-outline-variant max-w-2xl">
            {t.headerSubtitle}
          </p>
        </div>
      </section>

      {/* FILTERS & GALLERY */}
      <section className="bg-surface py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-10">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.filterTablistLabel}
            className="flex flex-wrap items-center gap-2 border-b border-outline-variant"
          >
            {PROJECT_CATEGORY_KEYS.map((categoryKey) => {
              const isSelected = selectedCategory === categoryKey;
              return (
                <button
                  key={categoryKey}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(categoryKey)}
                  className={`px-4 py-3 font-label text-label-lg border-b-2 -mb-px transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-primary border-primary'
                      : 'text-on-surface-variant hover:text-on-surface border-transparent'
                  }`}
                >
                  {t.categoryLabels[categoryKey]}
                </button>
              );
            })}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="bg-surface border border-outline-variant rounded-xs overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface-container overflow-hidden">
                    <SafeImage
                      src={project.image}
                      alt={project.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase tracking-wider text-primary">
                      {project.categoryLabel}
                    </span>
                    <h2 className="font-title text-title-lg text-on-surface">{project.title}</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {project.shortDesc}
                    </p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-3 border-t border-outline-variant">
                  <button
                    type="button"
                    onClick={() => setActiveProjectId(project.id)}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors cursor-pointer"
                  >
                    <span>{t.cardAction}</span>
                    <span
                      className="material-symbols-outlined text-title-md rtl:rotate-180"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT DETAIL MODAL */}
      {activeProject && (
        <div
          id="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setActiveProjectId(null);
            }
          }}
          className="fixed inset-0 z-50 bg-secondary/75 flex items-center justify-center p-4 md:p-8"
        >
          <div className="bg-surface border border-outline-variant rounded-xs max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant sticky top-0 bg-surface z-10">
              <span className="font-label text-label-md uppercase tracking-wider text-primary">
                {activeProject.categoryLabel}
              </span>
              <button
                type="button"
                aria-label={t.modalCloseLabel}
                onClick={() => setActiveProjectId(null)}
                className="inline-flex items-center justify-center w-9 h-9 bg-surface hover:bg-surface-container-low text-on-surface border border-outline-variant rounded-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="aspect-video bg-surface-container overflow-hidden shrink-0">
              <SafeImage
                src={activeProject.image}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col gap-4">
              <h2 id="modal-title" className="font-headline text-headline-sm text-on-surface">
                {activeProject.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {activeProject.modalDesc}
              </p>
              <div className="border-t border-outline-variant pt-4 flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {t.modalPrestationsTitle}
                </span>
                <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                  {activeProject.prestations.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-title-md text-primary"
                        aria-hidden="true"
                      >
                        check_small
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    const typeVal = activeProject.contactTypeValue;
                    setActiveProjectId(null);
                    onNavigate('/contact', undefined, typeVal);
                  }}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-5 py-2.5 rounded-xs font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.modalCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

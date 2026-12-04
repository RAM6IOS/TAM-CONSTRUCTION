import { useEffect, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  PageRoute,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  PROJECTS,
} from '../data/tamData';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute, anchor?: string, preselectProjectType?: string) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Tous');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'Tous'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <>
      {/* PAGE HEADER */}
      <section className="bg-secondary text-on-secondary py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-wider text-on-secondary">
              Portfolio illustratif
            </span>
          </div>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-secondary max-w-3xl text-balance">
            Nos réalisations
          </h1>
          <p className="font-body text-body-lg text-outline-variant max-w-2xl">
            Galerie de démonstration présentant les typologies d&apos;ouvrages couvertes par TAM CONSTRUCTION. Ces fiches servent d&apos;exemples illustratifs en attente de vos références photographiques officielles.
          </p>
        </div>
      </section>

      {/* FILTERS & GALLERY */}
      <section className="bg-surface py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-10">
          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrer par catégorie de projet"
            className="flex flex-wrap items-center gap-2 border-b border-outline-variant"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-3 font-label text-label-lg border-b-2 -mb-px transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-primary border-primary'
                      : 'text-on-surface-variant hover:text-on-surface border-transparent'
                  }`}
                >
                  {category}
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
                      {project.category}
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
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-primary-hover transition-colors cursor-pointer"
                  >
                    <span>Consulter la fiche</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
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
              setActiveProject(null);
            }
          }}
          className="fixed inset-0 z-50 bg-secondary/75 flex items-center justify-center p-4 md:p-8"
        >
          <div className="bg-surface border border-outline-variant rounded-xs max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant sticky top-0 bg-surface z-10">
              <span className="font-label text-label-md uppercase tracking-wider text-primary">
                {activeProject.category}
              </span>
              <button
                type="button"
                aria-label="Fermer les détails du projet"
                onClick={() => setActiveProject(null)}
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
                  Prestations illustrées :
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
                    setActiveProject(null);
                    onNavigate('/contact', undefined, typeVal);
                  }}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-on-primary px-5 py-2.5 rounded-xs font-label text-label-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Discuter d&apos;un projet similaire</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

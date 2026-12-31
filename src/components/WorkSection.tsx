import {ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function DesignSystemArtwork({className = ''}: {className?: string}) {
  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-[#151514] p-6 text-[#F5F5F2] sm:p-8 ${className}`}
    >
      <div className="flex items-start justify-between border-b border-white/15 pb-4">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">Meridian Tokens</p>
          <p className="mt-0.5 text-xs text-white/60">Scale · Contrast · Motion</p>
        </div>
        <span className="font-serif text-xl italic text-white/75 tabular-nums">48</span>
      </div>

      <div className="my-6 grid grid-cols-3 gap-3 sm:gap-4">
        <div className="flex flex-col justify-between rounded-xl bg-white/[0.06] p-3.5">
          <span className="font-display text-3xl font-semibold tracking-tight text-white">Aa</span>
          <span className="mt-3 text-[11px] text-white/60">Display / 600</span>
        </div>
        <div className="flex flex-col justify-between rounded-xl bg-accent p-3.5">
          <span className="text-xs font-medium text-white/85">Primary</span>
          <span className="mt-3 text-[11px] text-white tabular-nums">#2563EB</span>
        </div>
        <div className="flex flex-col justify-between rounded-xl bg-[#F5F5F2] p-3.5 text-ink">
          <span className="text-xs font-medium text-ink-secondary">Canvas</span>
          <span className="mt-3 text-[11px] text-ink-muted tabular-nums">#F7F7F5</span>
        </div>
      </div>

      <div className="grid grid-cols-6 items-end gap-2 border-t border-white/15 pt-4">
        {[24, 38, 52, 68, 84, 100].map((heightPct) => (
          <div key={heightPct} className="flex flex-col items-center gap-1.5">
            <div
              className="w-full rounded-sm bg-white/80 transition-opacity duration-200 group-hover:bg-white"
              style={{height: `${Math.round(heightPct * 0.42)}px`}}
            />
            <span className="text-[10px] text-white/50 tabular-nums">{heightPct}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  isWide: boolean;
  onSelect: () => void;
}

function ProjectCard({project, isWide, onSelect}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`group flex flex-col ${
        isWide ? 'md:col-span-2 lg:col-span-2' : 'md:col-span-1 lg:col-span-1'
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas rounded-2xl"
      >
        <div
          className={`relative w-full overflow-hidden rounded-2xl border border-hairline bg-surface-muted ${
            isWide
              ? 'aspect-[16/10] lg:aspect-auto lg:h-[380px]'
              : 'aspect-[4/3] lg:aspect-auto lg:h-[380px]'
          }`}
        >
          {project.customVisual === 'design-system' ? (
            <DesignSystemArtwork className="transition-transform duration-500 ease-out group-hover:scale-[1.015]" />
          ) : project.image && !imgError ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-surface-muted p-6 text-center">
              <span className="font-serif text-2xl text-ink">{project.title}</span>
              <span className="mt-1 text-xs text-ink-secondary">{project.client}</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-ink-muted tabular-nums">
              <span>{project.index}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{project.category}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{project.year}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{project.client}</span>
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:text-accent sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
              {project.summary}
            </p>
            <p className="mt-2 text-xs font-medium text-ink">
              Outcome: <span className="font-normal text-ink-secondary">{project.outcomeMetric}</span>
            </p>
          </div>

          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-ink transition-colors duration-150 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </button>
    </article>
  );
}

export function WorkSection({onSelectProject}: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');

  const filteredProjects =
    activeCategory === 'All Work'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="flex flex-col gap-6 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-ink-muted">Selected Work · 2024–2026</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Projects built for clarity and longevity.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-xl border border-hairline bg-surface-muted p-1"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-surface text-ink shadow-xs'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => {
          const isWide = activeCategory === 'All Work' && Boolean(project.featured);
          return (
            <ProjectCard
              key={project.id}
              project={project}
              isWide={isWide}
              onSelect={() => onSelectProject(project)}
            />
          );
        })}
      </div>

      <p className="mt-10 text-xs text-ink-muted">
        Select any project to read the full case study, role details, and measurable outcome.
      </p>
    </section>
  );
}

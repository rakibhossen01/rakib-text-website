import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {ProjectItem} from '../data/portfolio';
import {DesignSystemArtwork} from './WorkSection';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function ProjectLightbox({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProjectLightboxProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-hairline bg-surface px-5 py-3.5 sm:px-7">
          <p className="truncate text-xs text-ink-secondary tabular-nums">
            <span>
              {currentIndex + 1} / {totalCount}
            </span>
            <span aria-hidden="true" className="mx-2 text-ink-muted">
              ·
            </span>
            <span>{project.liveLabel}</span>
            <span aria-hidden="true" className="mx-2 text-ink-muted">
              ·
            </span>
            <span>{project.year}</span>
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-canvas text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="overflow-hidden rounded-xl border border-hairline bg-surface-muted aspect-[16/10]">
            {project.customVisual === 'design-system' ? (
              <DesignSystemArtwork />
            ) : project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-surface-muted p-6 text-center">
                <span className="font-serif text-3xl text-ink">{project.title}</span>
                <span className="mt-2 text-sm text-ink-secondary">{project.client}</span>
              </div>
            )}
          </div>

          <div className="mt-7 flex flex-col gap-2">
            <h2
              id="case-study-title"
              className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
              {project.summary}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-hairline py-5 sm:grid-cols-4">
            <div>
              <p className="text-xs text-ink-muted">Client</p>
              <p className="mt-1 text-sm font-medium text-ink">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">Role</p>
              <p className="mt-1 text-sm font-medium text-ink">{project.role}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">Timeline</p>
              <p className="mt-1 text-sm font-medium text-ink tabular-nums">{project.duration}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">Measured Result</p>
              <p className="mt-1 text-sm font-medium text-accent">{project.outcomeMetric}</p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-display text-base font-semibold text-ink">Challenge</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.challenge}</p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-ink">Approach</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.approach}</p>
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-ink">Outcome</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{project.outcome}</p>
            </div>
          </div>

          <div className="mt-7 border-t border-hairline pt-5">
            <p className="text-xs text-ink-muted">Deliverables</p>
            <p className="mt-1.5 text-sm text-ink">
              {project.deliverables.join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-hairline bg-surface px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-hairline px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-hairline px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-muted whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>Next Project</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

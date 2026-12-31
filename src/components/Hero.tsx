import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import {HERO_METRICS, PROFILE} from '../data/portfolio';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pt-20">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm text-ink-secondary">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true" className="mx-2 text-ink-muted">
                ·
              </span>
              <span>{PROFILE.availability}</span>
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,4.8vw,4.15rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-ink">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.68] text-ink-secondary sm:text-[17px]">
              {PROFILE.lead}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#work"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-accent-hover whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>View Selected Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-1.5 border-b border-ink/35 pb-0.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-accent hover:text-accent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas rounded-sm"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-12 border-t border-hairline pt-6 lg:mt-16">
            <p className="font-serif text-lg italic leading-relaxed text-ink-secondary">
              “Good interfaces feel quiet at first glance—and unmistakable the moment you start working in them.”
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              Product Design · Frontend Architecture · Design Systems
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-hairline bg-surface-muted lg:min-h-[520px]">
            {!imgError ? (
              <img
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-surface-muted p-8 text-center">
                <span className="font-display text-4xl font-semibold text-ink">RH</span>
                <span className="mt-2 text-sm text-ink-secondary">{PROFILE.name}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-hairline pt-10 md:grid-cols-4 md:gap-x-8">
        {HERO_METRICS.map((metric) => (
          <div key={metric.label} className="min-w-0">
            <p className="font-display text-3xl font-semibold tracking-tight text-ink tabular-nums sm:text-[2.25rem]">
              {metric.value}
            </p>
            <p className="mt-1.5 text-sm font-medium text-ink">{metric.label}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

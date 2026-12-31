import {EXPERIENCE, SERVICES, TESTIMONIALS} from '../data/portfolio';

export function AboutExperience() {
  return (
    <section className="border-t border-hairline bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="about" className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 scroll-mt-24">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-ink-muted">About</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Design thinking, shipped in production code.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p className="font-serif text-xl leading-[1.55] text-ink sm:text-[1.45rem]">
              Over the past six years, I have helped startups, studios, and financial product teams bridge the gap between visual direction and resilient frontend engineering.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary">
              Based in Dhaka and collaborating across time zones, I treat typography, spacing math, accessibility, and code maintainability as one continuous craft—so the finished product feels just as crisp in daily use as it does in a presentation deck.
            </p>
            <p className="mt-5 text-sm text-ink-secondary">
              Core toolkit:{' '}
              <span className="text-ink">
                React · TypeScript · Next.js · Node.js · Tailwind CSS · Figma · PostgreSQL
              </span>
            </p>
          </div>
        </div>

        <div
          id="services"
          className="mt-20 grid grid-cols-1 gap-10 border-t border-hairline pt-16 lg:grid-cols-12 lg:gap-12 scroll-mt-24"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-ink-muted">Services</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              How I partner with teams.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Available for fixed-scope product builds, embedded design engineering sprints, and focused interface audits.
            </p>
          </div>

          <div className="divide-y divide-hairline border-t border-hairline lg:col-span-8 lg:border-t-0">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 first:pt-6 lg:first:pt-0"
              >
                <div className="sm:col-span-5">
                  <p className="font-display text-lg font-semibold tracking-tight text-ink">
                    <span className="mr-2 font-serif font-normal text-ink-muted tabular-nums">
                      {service.number}.
                    </span>
                    {service.title}
                  </p>
                </div>
                <div className="sm:col-span-7">
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>
                  <p className="mt-2 text-xs text-ink-muted">{service.deliverables}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          id="experience"
          className="mt-20 grid grid-cols-1 gap-10 border-t border-hairline pt-16 lg:grid-cols-12 lg:gap-12 scroll-mt-24"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-ink-muted">Experience</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Selected career timeline.
            </h2>
          </div>

          <div className="divide-y divide-hairline lg:col-span-8">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.company}-${item.period}`}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6 first:pt-0"
              >
                <p className="text-xs font-medium text-ink-muted tabular-nums sm:col-span-4 sm:pt-1">
                  {item.period}
                </p>
                <div className="sm:col-span-8">
                  <h3 className="font-display text-lg font-semibold text-ink">{item.role}</h3>
                  <p className="mt-0.5 text-sm text-ink-secondary">
                    <span>{item.company}</span>
                    <span aria-hidden="true" className="mx-1.5 text-ink-muted">
                      ·
                    </span>
                    <span>{item.location}</span>
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{item.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-hairline pt-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-ink-muted">Client Notes</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Feedback from shipped work.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:col-span-8">
            {TESTIMONIALS.map((item) => (
              <figure key={item.author} className="flex flex-col justify-between">
                <blockquote className="font-serif text-lg leading-[1.6] text-ink">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-hairline pt-4">
                  <p className="text-sm font-medium text-ink">{item.author}</p>
                  <p className="text-xs text-ink-muted">
                    {item.role} · {item.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import {MARQUEE_ITEMS} from '../data/portfolio';

export function MarqueeRibbon() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="marquee-container overflow-hidden border-y border-hairline bg-surface py-4 select-none"
    >
      <div className="marquee-track">
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex items-center">
            {repeated.map((item, idx) => (
              <span key={`${copyIndex}-${idx}`} className="flex items-center whitespace-nowrap">
                <span className="font-serif text-base text-ink-secondary sm:text-lg">
                  {item}
                </span>
                <span className="mx-7 text-xs text-ink-muted">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

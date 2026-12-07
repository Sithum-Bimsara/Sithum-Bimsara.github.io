import { useState } from 'react';
import config from '../portfolio.config';
import { asset, linkProps, Reveal, Rich, SectionLabel, sectionIndex } from '../lib';

export function Certifications() {
  if (!config.certifications.length) return null;
  return (
    <section id="certs" className="section-pad py-24 md:py-32">
      <SectionLabel index={sectionIndex('certs')} label="Certifications" />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
            <Rich text="Always *learning.*" />
          </h2>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {config.certifications.map((c, i) => (
            <Reveal key={c.name} delay={0.05 * i}>
              <a
                {...(c.href ? linkProps(c.href) : {})}
                className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-ink"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                  <span>{c.issuer}</span>
                  <span>{c.year}</span>
                </div>
                <div className="text-lg font-semibold leading-snug tracking-tight">{c.name}</div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);

  return (
    <div className="mt-5">
      <div className="overflow-hidden rounded-2xl border border-line bg-paper">
        <img
          src={asset(images[active])}
          alt={`${title} screenshot ${active + 1}`}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-2.5">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {expanded ? 'Hide gallery' : `View gallery (${images.length})`}
            <span aria-hidden="true">{expanded ? '↑' : '↓'}</span>
          </button>

          {expanded && (
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`View ${title} screenshot ${idx + 1}`}
                  className={`overflow-hidden rounded-xl border transition-all ${
                    idx === active
                      ? 'border-ink ring-1 ring-ink'
                      : 'border-line opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={asset(src)}
                    alt={`${title} thumbnail ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="section-pad py-24 md:py-32">
      <SectionLabel index={sectionIndex('work')} label="Work" />
      <Reveal>
        <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
          <Rich text="Selected *work.*" />
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {config.projects.map((p, i) => {
          const gallery = p.images?.length ? p.images : p.image ? [p.image] : [];
          return (
            <Reveal key={p.title} delay={0.06 * (i % 2)}>
              <div className="group flex h-full flex-col rounded-3xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.25)] md:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-10 text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.03em]">
                  {p.title}
                </h3>
                <p className="serif-accent mt-1 text-xl text-muted">{p.tagline}</p>
                {gallery.length > 0 && <ProjectGallery title={p.title} images={gallery} />}
                <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
                {p.highlights && p.highlights.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
                    {p.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="rounded-full bg-paper px-3 py-1.5 text-[12px] font-medium">
                      {s}
                    </span>
                  ))}
                </div>
                {p.link && (
                  <a
                    {...linkProps(p.link.href)}
                    className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold transition-colors hover:text-accent"
                  >
                    {p.link.label}
                    <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </a>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

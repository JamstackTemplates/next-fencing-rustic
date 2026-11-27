import type { ReactNode } from 'react';

export function PageHead({ art, children }: { art: ReactNode; children: ReactNode }) {
  return <section className="route-head decor-sky edge-gouge-bottom">
    <div className="wrap grid items-center gap-6 py-10 md:grid-cols-[1.05fr_1fr] md:gap-12 md:py-15">
      <div>{children}</div>
      <div className="route-head-art flex items-center justify-center">{art}</div>
    </div>
  </section>;
}

export function PageLabel({ children }: { children: ReactNode }) {
  return <p className="stamp mb-3 text-accent-ink">{children}</p>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="font-display text-[clamp(2.3rem,5.8vw,5.35rem)] leading-[1.04]">{children}</h1>;
}

export function PageIntro({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-[47ch] text-base text-muted sm:text-lg">{children}</p>;
}

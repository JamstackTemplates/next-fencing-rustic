import type { ReactNode } from 'react';
import { HawthornSprig, SwingGate } from './boundary-art';
import { SiteLink } from './site-link';
import { business } from '../content/business';

export function MeasureAction({ children }: { children: ReactNode }) {
  return <SiteLink href="/contact/" className="button measure-action">{children}</SiteLink>;
}

export function QuietLink({ href, children }: { href: string; children: ReactNode }) {
  return <SiteLink href={href} className="button button-quiet">{children}</SiteLink>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <SiteLink href={href} className="text-link">{children}</SiteLink>;
}

export function MeasureLead() {
  return <>Measures are currently running about {business.measureLeadDays} working {business.measureLeadDays === 1 ? 'day' : 'days'} out.</>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="section-title">{children}</h2>;
}

export function Subheading({ children }: { children: ReactNode }) {
  return <h3 className="text-xl font-extrabold leading-tight">{children}</h3>;
}

export function SectionIntro({ children }: { children: ReactNode }) {
  return <p className="mt-3 max-w-[58ch] text-muted">{children}</p>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="stamp mb-3 flex items-center gap-2 text-accent-ink"><HawthornSprig className="w-7 shrink-0"/>{children}</p>;
}

export function SprigList({ children }: { children: ReactNode }) {
  return <ul className="grid gap-3">{children}</ul>;
}

export function SprigItem({ children }: { children: ReactNode }) {
  return <li className="flex items-start gap-3"><HawthornSprig className="mt-1 w-6 shrink-0"/><div>{children}</div></li>;
}

export function ClosingGate({ children }: { children: ReactNode }) {
  return <section className="wrap section-space grid items-center gap-5 md:grid-cols-[1fr_1fr] md:gap-14">
    <SwingGate className="w-full max-w-lg"/>
    <div>{children}</div>
  </section>;
}

import type { CSSProperties, ReactNode } from 'react';
import { wordmark } from '../content/business';
import { asset } from '../lib/paths';
import { fences, materials, materialStartingPrice } from '../content/fences';
import { uses } from '../content/uses';
import { BrandIron, FenceLine, HawthornSprig, MaterialMark, TapeRule } from './boundary-art';
import { SiteLink } from './site-link';

export function Hero({ children, lead }: { children: ReactNode; lead: ReactNode }) {
  return <section className="home-hero">
    <div className="hero-print" role="img"
      aria-label="Linocut print of a hardwood paling fence and a braced timber farm gate standing open onto a gravel track, with hawthorn berries, a steel palisade fence and paddocks under a low sun."
      style={{ '--hero-light': `url(${asset('/hero-gate-light.webp')})`, '--hero-dark': `url(${asset('/hero-gate-dark.webp')})` } as CSSProperties}/>
    <div className="hero-wash" aria-hidden="true"/>
    <div className="hero-copy wrap">{children}</div>
    <div className="hero-stamp relative">
      <TapeRule/>
      <div className="wrap flex items-center gap-3 py-3 pt-4 text-sm font-extrabold sm:text-base">
        <BrandIron className="w-6 shrink-0 text-accent-ink"/><p>{lead}</p>
      </div>
    </div>
  </section>;
}

/** Large faded hawthorn sprig used as a background decoration behind a section. */
export function SprigWatermark({ className = '' }: { className?: string }) {
  return <HawthornSprig className={`sprig-watermark ${className}`}/>;
}

export function HeroWordmark() {
  return <p className="hero-wordmark mb-3 wrap-anywhere font-display text-[clamp(1.6rem,4.2vw,3.1rem)] leading-tight text-accent-ink sm:mb-4"><span className="min-w-0">{wordmark}</span></p>;
}
export function HeroLocation({ children }: { children: ReactNode }) {
  return <p className="stamp mb-2 text-muted">{children}</p>;
}
export function HeroHeadline({ children }: { children: ReactNode }) {
  return <h1 className="hero-title max-w-[12ch] wrap-anywhere text-wrap-normal">{children}</h1>;
}
export function HeroIntroduction({ children }: { children: ReactNode }) {
  return <p className="hero-intro mt-4 max-w-[40ch] text-base leading-snug text-ink sm:mt-5 sm:text-lg">{children}</p>;
}
export function HeroActions({ children }: { children: ReactNode }) {
  return <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 sm:mt-7 sm:gap-x-4 [&_.button]:px-2.5 [&_.button]:text-sm sm:[&_.button]:px-5 sm:[&_.button]:text-base">{children}</div>;
}

export function HomeFenceBays() {
  return <div className="fence-bays mt-8 pb-2" role="region" aria-label="Compare three fence materials" tabIndex={0}>
    {materials.map(material => {
      const price = materialStartingPrice(material.id);
      const pictured = fences.find(fence => fence.id === material.displayFence && fence.available);
      return <div className="fence-bay min-w-0 pt-2" key={material.id}>
        <FenceLine material={material.id}/>
        <div className="px-4 pb-4 pt-1 sm:px-6">
          <h3 className="stamp text-muted">{material.title}</h3>
          {price === undefined ? <p className="my-2 font-bold">Not taking new orders</p> :
            <p className="my-1.5 flex items-baseline gap-2"><span className="text-sm font-bold">from</span>
              <span className="font-display text-[clamp(1.95rem,3.65vw,3.3rem)] leading-none">${price}</span><span className="text-sm font-bold">/ m</span></p>}
          {pictured && <p className="mt-2 text-sm text-muted">{pictured.name} from ${pictured.priceFromPerMetre}/m</p>}
          <SiteLink href={`/fences/#${material.id}`} className="text-link mt-3 inline-block">Compare {material.label.toLowerCase()}</SiteLink>
        </div>
      </div>;
    })}
  </div>;
}

export function PurposeTabs() {
  return <ul className="latch-tabs grid gap-2">
    {uses.map(use => <li key={use.id}>
      <SiteLink href={`/fences/?use=${use.id}`} className="latch-tab grid min-h-14 grid-cols-[auto_1fr_auto] items-center gap-3 px-3 py-2 sm:px-4">
        <MaterialMark kind={use.id} className="text-accent-ink"/>
        <span><span className="stamp mr-3 text-muted">{use.label}</span><span className="latch-question font-extrabold">{use.question}</span></span>
        <span className="latch-pin" aria-hidden="true"/>
      </SiteLink>
    </li>)}
  </ul>;
}

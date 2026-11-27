import { business } from '../content/business';
import { BrandIron, Hedge } from './boundary-art';
import { navigation } from './site-header';
import { SiteLink } from './site-link';
import { Email, Phone, Towns, YardAddress, YardHours } from './yard';

export function SiteFooter() {
  return <footer className="iron-band mt-8">
    <Hedge className="hedge-edge"/>
    <div className="wrap grid gap-x-8 gap-y-8 py-12 sm:grid-cols-2 xl:grid-cols-[1.2fr_1fr_.7fr_1.15fr]">
      <div>
        <SiteLink href="/" className="mb-4 flex items-center gap-2">
          <BrandIron className="size-9"/>
          <span className="font-display text-xl leading-tight">{business.wordmark}</span>
        </SiteLink>
        <div className="grid gap-2 text-sm"><Phone/><Email/></div>
      </div>
      <div className="text-sm">
        <h2 className="stamp mb-3">Display yard</h2>
        <YardAddress/>
        <div className="mt-4"><YardHours status={false}/></div>
      </div>
      <nav aria-label="Footer">
        <ul className="space-y-1.5 text-sm">{navigation.map(({ href, label }) =>
          <li key={href}><SiteLink href={href} markCurrent="page">{label}</SiteLink></li>)}</ul>
      </nav>
      <div><h2 className="stamp mb-2">Central Highlands</h2><Towns band/></div>
    </div>
    <div className="wrap border-t border-(--band-line) py-4 text-sm text-(--band-muted)">Iron &amp; Hawthorn is a fictitious business for the Jamstacks gallery.</div>
  </footer>;
}

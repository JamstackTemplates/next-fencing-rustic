import { DarkModeToggle } from 'jamstacks';
import { wordmark } from '../content/business';
import { site } from '../lib/site';
import { BrandIron } from './boundary-art';
import { MobileMenu } from './mobile-menu';
import { SiteLink } from './site-link';

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/fences/', label: 'Fences & gates' },
  { href: '/projects/', label: 'Projects' },
  { href: '/measure/', label: 'Measure' },
  { href: '/contact/', label: 'Contact' },
];

function MainNav({ mobile = false }: { mobile?: boolean }) {
  return <nav aria-label="Main" className={mobile ? 'wrap grid gap-1 py-4' : 'hidden items-center gap-6 lg:flex'}>
    {navigation.slice(0, -1).map(({ href, label }) =>
      <SiteLink key={href} href={href} markCurrent="page" className="min-h-11 content-center text-sm font-bold">{label}</SiteLink>)}
    <SiteLink href="/contact/" markCurrent="page" className="button measure-action whitespace-nowrap text-sm">
      Request a measure
    </SiteLink>
  </nav>;
}

export function SiteHeader() {
  return <header className="site-header">
    <div className="wrap flex min-h-16 items-center justify-between gap-4 lg:min-h-22">
      <SiteLink href="/" className="flex min-w-0 items-center gap-3 hover:no-underline" aria-label={`${site.name} home`}>
        <BrandIron className="size-10 shrink-0 text-accent-ink lg:size-12"/>
        <span className="hidden min-w-0 py-2 lg:block">
          <span className="block wrap-anywhere font-display text-[1.32rem] leading-tight">{wordmark}</span>
          <span className="stamp block text-[.7rem] text-muted">Fencing & gates</span>
        </span>
      </SiteLink>
      <div className="flex shrink-0 items-center gap-3 lg:gap-5">
        <MainNav/>
        <div className="nav-toggle"><DarkModeToggle /></div>
        <MobileMenu><MainNav mobile /></MobileMenu>
      </div>
    </div>
  </header>;
}

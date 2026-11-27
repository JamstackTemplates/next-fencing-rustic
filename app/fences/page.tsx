import { fences } from '../../content/fences';
import { uses } from '../../content/uses';
import { FenceLine } from '../../components/boundary-art';
import { CatalogFilter } from '../../components/catalog-filter';
import { FenceComparison, FenceMaterials, GatesOnRail, guidePriceNote } from '../../components/fence-catalog';
import { PageHead, PageIntro, PageLabel, PageTitle } from '../../components/page-head';
import { ClosingGate, MeasureAction, SectionIntro, SectionTitle, SprigItem, SprigList, Subheading } from '../../components/section-parts';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/fences/', 'Fences & gates', 'Compare installed guide prices per metre, heights, upkeep and matching gates for timber, steel and pool fencing.');

export default function FencesPage() {
  const anchors = Object.fromEntries(uses.flatMap(({ id }) => {
    const match = fences.find(fence => fence.uses.includes(id));
    return match ? [[id, `use-${match.id}`]] : [];
  }));
  return <>
    <PageHead art={<FenceLine/>}>
      <PageLabel>The fence catalogue</PageLabel>
      <PageTitle>Fences &amp; gates</PageTitle>
      <PageIntro>Compare timber for privacy or stock, steel for security, and tubular or glass barriers for the pool.</PageIntro>
      <PageIntro>{guidePriceNote}</PageIntro>
    </PageHead>
    <CatalogFilter purposeAnchors={anchors}>
      <FenceMaterials poolNote={
        <aside className="stamped-note mt-2 max-w-3xl bg-surface p-4 sm:p-5">
          <Subheading>Pool barrier compliance</Subheading>
          <SectionIntro>Our pool barriers are built to suit AS 1926.1. The property owner’s registered inspector checks the barrier against the applicable standard and issues the compliance certificate.</SectionIntro>
          <p className="mt-2"><a className="text-link" href="https://www.bpc.vic.gov.au/home-owners/home-renovation-and-building-essentials/swimming-pools-and-spas/pool-and-spa-inspections-and-compliance">Victorian pool inspection guidance</a></p>
        </aside>
      }/>
      <section className="section-rail edge-palings bg-sunk">
        <div className="wrap py-12 md:py-16">
          <SectionTitle>Side by side</SectionTitle>
          <SectionIntro>{guidePriceNote}</SectionIntro>
          <p className="mt-4 text-sm text-muted md:hidden">Scroll the table to see all specifications.</p>
          <FenceComparison/>
        </div>
      </section>
    </CatalogFilter>

    <section className="wrap section-space">
      <SectionTitle>Gates to match</SectionTitle>
      <SectionIntro>{guidePriceNote} Gate prices are per gate or set.</SectionIntro>
      <p className="mt-3 text-sm text-muted xl:hidden">Scroll along the rail to see all gate types.</p>
      <GatesOnRail/>
    </section>

    <section className="edge-gouge-top bg-surface">
      <div className="wrap grid gap-7 py-12 md:grid-cols-[.8fr_1.2fr] md:py-16">
        <SectionTitle>What changes a price</SectionTitle>
        <SprigList>
          <SprigItem><strong>Slope.</strong> A run may need stepped bays, taller posts or extra work at the bottom edge.</SprigItem>
          <SprigItem><strong>Rock.</strong> Shallow bedrock can change the tools and time needed to set the posts.</SprigItem>
          <SprigItem><strong>Old fence removal.</strong> Allow for pulling posts, lifting rails and taking the old material away.</SprigItem>
          <SprigItem><strong>Access.</strong> A narrow side yard can mean carrying timber and concrete in by hand.</SprigItem>
          <SprigItem><strong>Shared boundaries.</strong> We can set out the work and who it’s quoted to so both owners can review the same scope.</SprigItem>
        </SprigList>
      </div>
    </section>
    <ClosingGate>
      <SectionTitle>Price it on the boundary</SectionTitle>
      <SectionIntro>We’ll measure the run and look at the site before writing your quote.</SectionIntro>
      <div className="mt-6"><MeasureAction>Request an on-site measure</MeasureAction></div>
    </ClosingGate>
  </>;
}

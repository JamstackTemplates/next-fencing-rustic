import { serviceArea, serviceAreaNote, serviceTowns, yardAddress } from '../../content/business';
import { StepArt } from '../../components/boundary-art';
import { MeasureDay, MeasureStep } from '../../components/measure-day';
import { PageHead, PageIntro, PageLabel, PageTitle } from '../../components/page-head';
import { ClosingGate, MeasureAction, SectionIntro, SectionTitle, SprigItem, SprigList, Subheading } from '../../components/section-parts';
import { Towns, YardMap } from '../../components/yard';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/measure/', 'On-site measure', 'Find out what happens at a free on-site fencing measure, what to have ready and where the crew works.');

export default function MeasurePage() {
  return <>
    <PageHead art={<><StepArt kind="ute"/><StepArt kind="line"/></>}>
      <PageLabel>From kerb to quote</PageLabel>
      <PageTitle>On-site measure</PageTitle>
      <PageIntro>The crew that quotes the fence walks the line with you and looks at what will work on the site. The visit is free.</PageIntro>
      <div className="mt-6"><MeasureAction>Request an on-site measure</MeasureAction></div>
    </PageHead>
    <section className="decor-survey"><div className="wrap section-space grid gap-8 lg:grid-cols-[1.35fr_.8fr] lg:gap-14">
      <div>
        <SectionTitle>Measure day in four steps</SectionTitle>
        <div className="mt-7">
          <MeasureDay vertical>
            <MeasureStep art="ute" vertical><Subheading>Meet at the kerb</Subheading><SectionIntro>Show us the start and end points, where we can park the ute and how we’ll get tools and materials to the line.</SectionIntro></MeasureStep>
            <MeasureStep art="line" vertical><Subheading>Walk the line</Subheading><SectionIntro>We measure each run, note corners and level changes, and check gate openings and swing clearances with you.</SectionIntro></MeasureStep>
            <MeasureStep art="auger" vertical><Subheading>Look at the ground</Subheading><SectionIntro>We look for visible rock and discuss post setting, slopes, old fence removal and any access issues that affect the work.</SectionIntro></MeasureStep>
            <MeasureStep art="quote" vertical><Subheading>Get it in writing</Subheading><SectionIntro>We follow up with a written quote that sets out the fence, the gates and the agreed site work.</SectionIntro></MeasureStep>
          </MeasureDay>
        </div>
      </div>
      <div className="grid content-start gap-7">
        <aside className="clipboard p-5 sm:p-7">
          <SectionTitle>Have these handy</SectionTitle>
          <div className="mt-5"><SprigList>
            <SprigItem>A title or boundary plan, if you have one</SprigItem>
            <SprigItem>Your neighbour’s name for a shared boundary</SprigItem>
            <SprigItem>Pool plans or your inspector’s details</SprigItem>
            <SprigItem>Photos of the existing fence and any tricky spots</SprigItem>
          </SprigList></div>
        </aside>
        <aside className="stamped-note bg-surface p-5 sm:p-7">
          <Subheading>Sharing a boundary?</Subheading>
          <SectionIntro>Under Victoria’s Fences Act 1968, neighbours usually share the cost of a sufficient dividing fence. We can quote both owners. The agreement is between neighbours.</SectionIntro>
          <p className="mt-3"><a className="text-link" href="https://www.legislation.vic.gov.au/in-force/acts/fences-act-1968">Fences Act 1968 (Vic)</a></p>
        </aside>
      </div>
    </div></section>
    {(serviceArea || yardAddress) && <section className="edge-palings bg-sunk">
      <div className={`wrap grid items-start gap-7 py-12 md:gap-10 md:py-16${serviceArea && yardAddress ? ' md:grid-cols-[.8fr_1.2fr]' : ''}`}>
        {serviceArea && <div>
          <SectionTitle>Where we measure</SectionTitle>
          <SectionIntro>{serviceArea}{serviceAreaNote && ` · ${serviceAreaNote}`}</SectionIntro>
          {serviceTowns.length > 0 && <div className="mt-5"><Towns/></div>}
        </div>}
        {!serviceArea && <SectionTitle>Find the display yard</SectionTitle>}
        <YardMap/>
      </div>
    </section>}
    <ClosingGate>
      <SectionTitle>Ready to walk the line?</SectionTitle>
      <SectionIntro>Send us the town and a few days that suit. We’ll reply to arrange a time.</SectionIntro>
      <div className="mt-6"><MeasureAction>Request an on-site measure</MeasureAction></div>
    </ClosingGate>
  </>;
}

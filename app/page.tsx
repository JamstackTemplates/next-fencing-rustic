import { headline, introduction, publicPhone, serviceArea, serviceAreaNote, yardAddress, yardHours } from '../content/business';
import { projects } from '../content/projects';
import { HawthornSprig, Hedge, TapeRule } from '../components/boundary-art';
import { guidePriceNote } from '../components/fence-catalog';
import { Hero, HeroActions, HeroHeadline, HeroIntroduction, HeroLocation, HeroWordmark, HomeFenceBays, PurposeTabs, SprigWatermark } from '../components/home-parts';
import { MeasureDay, MeasureStep } from '../components/measure-day';
import { ProjectTag } from '../components/project-tag';
import { ClosingGate, MeasureAction, MeasureLead, QuietLink, SectionIntro, SectionLabel, SectionTitle, Subheading, TextLink } from '../components/section-parts';
import { Phone, Towns, YardAddress, YardHours } from '../components/yard';
import { pageMetadata } from '../lib/metadata';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata = pageMetadata('/');

export default function HomePage() {
  return <>
    <Hero lead={<MeasureLead/>}>
      <HeroLocation>Fencing &amp; gates{serviceArea && ` · ${serviceArea}`}</HeroLocation>
      <HeroWordmark/>
      <HeroHeadline>{headline}</HeroHeadline>
      <HeroIntroduction>{introduction}</HeroIntroduction>
      <HeroActions>
        <MeasureAction>Request an on-site measure</MeasureAction>
        <QuietLink href="/fences/">Compare fences</QuietLink>
      </HeroActions>
    </Hero>

    <section className="section-rail edge-palings bg-sunk">
      <div className="wrap py-11 md:py-16">
        <SectionLabel>Materials &amp; guide prices</SectionLabel>
        <SectionTitle>The fence line</SectionTitle>
        <HomeFenceBays/>
        <SectionIntro>{guidePriceNote}</SectionIntro>
      </div>
    </section>

    <section className="decor-sky overflow-clip">
      <SprigWatermark className="-left-10 bottom-4 hidden w-[26rem] rotate-[-14deg] md:block"/>
      <div className="wrap section-space grid items-start gap-7 md:grid-cols-[.85fr_1.15fr] md:gap-14">
      <div>
        <SectionLabel>Find your fence</SectionLabel>
        <SectionTitle>What are you fencing in?</SectionTitle>
        <SectionIntro>Start with what the fence needs to do on your side of the line.</SectionIntro>
        <HawthornSprig className="ml-4 mt-9 hidden w-28 rotate-[-18deg] md:block"/>
      </div>
      <PurposeTabs/>
      </div>
    </section>

    <section className="edge-gouge-top edge-gouge-bottom bg-surface">
      <div className="wrap py-12 md:py-18">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle>Installed lately</SectionTitle>
          <TextLink href="/projects/">See installed projects</TextLink>
        </div>
        <ul className="tag-rail mt-9 grid items-start gap-x-5 gap-y-9 pl-7 md:grid-cols-[1fr_1.1fr_.95fr] md:pl-0">
          {projects.filter(project => project.featured).map(project => <li key={project.id}><ProjectTag project={project} summary/></li>)}
        </ul>
      </div>
    </section>

    <section className="decor-survey">
      <div className="wrap section-space">
      <SectionLabel>On your boundary</SectionLabel>
      <SectionTitle>Measure day in four steps</SectionTitle>
      <div className="mb-4 mt-7"><TapeRule/></div>
      <MeasureDay>
        <MeasureStep art="ute"><Subheading>Meet at the kerb</Subheading><SectionIntro>Show us where the fence starts and how the crew can get in.</SectionIntro></MeasureStep>
        <MeasureStep art="line"><Subheading>Walk the line</Subheading><SectionIntro>Measure the run, mark corners and work out where gates go.</SectionIntro></MeasureStep>
        <MeasureStep art="auger"><Subheading>Look at the ground</Subheading><SectionIntro>Talk through slope, rock and what’s coming out.</SectionIntro></MeasureStep>
        <MeasureStep art="quote"><Subheading>Get it in writing</Subheading><SectionIntro>We send a written quote with the fence, gates and site work set out.</SectionIntro></MeasureStep>
      </MeasureDay>
      <div className="mt-6"><TextLink href="/measure/">What to expect on measure day</TextLink></div>
      </div>
    </section>

    {(yardAddress || publicPhone || yardHours.length > 0 || serviceArea) && <section className="iron-band mt-7">
      <Hedge className="hedge-edge"/>
      <div className="wrap grid gap-7 py-12 lg:grid-cols-[1fr_.98fr_1.15fr] lg:gap-11 lg:py-16">
        {(yardAddress || publicPhone) && <div>
          <SectionTitle>{yardAddress ? 'Come by the yard' : 'Call the crew'}</SectionTitle>
          {yardAddress && <div className="mt-4"><YardAddress/></div>}
          {publicPhone && <p className="mt-3"><Phone/></p>}
        </div>}
        {yardHours.length > 0 && <div className="self-start"><h3 className="stamp mb-2">Yard &amp; office hours</h3><YardHours/></div>}
        {serviceArea && <div>
          <h3 className="stamp mb-2">{serviceArea}</h3>
          {serviceAreaNote && <p className="mb-2 text-sm">{serviceAreaNote}</p>}
          <Towns band/>
        </div>}
      </div>
    </section>}

    <ClosingGate>
      <SectionTitle>Walk the boundary with us</SectionTitle>
      <SectionIntro>We’ll look at where the fence needs to go, what it needs to do and where the gates will work best.</SectionIntro>
      <div className="mt-6"><MeasureAction>Request an on-site measure</MeasureAction></div>
    </ClosingGate>

    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}/>
  </>;
}

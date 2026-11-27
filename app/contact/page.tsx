import { business } from '../../content/business';
import { SwingGate, TapeRule } from '../../components/boundary-art';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead, PageIntro, PageLabel, PageTitle } from '../../components/page-head';
import { MeasureLead, SectionIntro, SectionLabel, SectionTitle, SprigItem, SprigList, Subheading } from '../../components/section-parts';
import { Email, Phone, YardAddress, YardHours, YardMap } from '../../components/yard';
import { pageMetadata } from '../../lib/metadata';
import { site } from '../../lib/site';

export const metadata = pageMetadata('/contact/', 'Contact', 'Request an on-site measure or enquire about a fence or gate. Find Iron & Hawthorn’s email, phone and display yard hours.');

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead art={<SwingGate className="gate-ajar max-w-lg"/>}>
      <PageLabel>Fencing &amp; gate enquiries</PageLabel>
      <PageTitle>Request an on-site measure</PageTitle>
      <PageIntro>{business.enquiries.introduction}</PageIntro>
      <p className="mt-5 inline-block border-y-2 border-line py-2 text-sm font-extrabold"><MeasureLead/></p>
      <div className="mt-5">
        <a className="button measure-action" href={hosted ? '#enquiry' : `mailto:${business.email}`}>{hosted ? 'Send an enquiry' : 'Email the crew'}</a>
      </div>
    </PageHead>
    <div className="wrap grid items-start gap-9 py-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <section id="enquiry" className="clipboard p-5 sm:p-8">
        <SectionLabel>Contact the crew</SectionLabel>
        <SectionTitle>{hosted ? 'Send an enquiry' : 'Email your enquiry'}</SectionTitle>
        <div className="mt-5">
          {hosted
            ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email}/>
            : <SectionIntro>Send us an email about the fence or gate you have in mind.</SectionIntro>}
        </div>
        <div className="mt-5 grid gap-3 border-t border-line pt-4">
          <Email/>
          <Phone/>
          <div><CopyEmail email={business.email}/></div>
        </div>
      </section>
      <section className="grid gap-5">
        <SectionTitle>Put these in your message</SectionTitle>
        <TapeRule/>
        <SprigList>{business.enquiries.usefulToInclude.map(tip => <SprigItem key={tip}>{tip}</SprigItem>)}</SprigList>
        <div className="mt-3 grid gap-4"><Subheading>Display yard &amp; office</Subheading><YardAddress/><YardHours/></div>
      </section>
    </div>
    <section className="wrap pb-12">
      <SectionTitle>Find the display yard</SectionTitle>
      <div className="mt-5"><YardMap/></div>
    </section>
  </>;
}

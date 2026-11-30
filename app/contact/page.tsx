import { enquiries, measureLead, publicEmail, yardAddress, yardHours } from '../../content/business';
import { SwingGate, TapeRule } from '../../components/boundary-art';
import { CopyEmail } from '../../components/copy-email';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead, PageIntro, PageLabel, PageTitle } from '../../components/page-head';
import { MeasureLead, SectionIntro, SectionLabel, SectionTitle, SprigItem, SprigList, Subheading } from '../../components/section-parts';
import { Email, Phone, YardAddress, YardHours, YardMap } from '../../components/yard';
import { pageMetadata } from '../../lib/metadata';
import { site } from '../../lib/site';

export const metadata = pageMetadata('/contact/', 'Contact', `Contact ${site.name} to request an on-site measure or enquire about a fence or gate.`);

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead art={<SwingGate className="gate-ajar max-w-lg"/>}>
      <PageLabel>Fencing &amp; gate enquiries</PageLabel>
      <PageTitle>Request an on-site measure</PageTitle>
      <PageIntro>{enquiries.introduction}</PageIntro>
      {measureLead && <p className="mt-5 inline-block border-y-2 border-line py-2 text-sm font-extrabold"><MeasureLead/></p>}
      <div className="mt-5">
        <a className="button measure-action" href={hosted ? '#enquiry' : `mailto:${publicEmail}`}>{hosted ? 'Send an enquiry' : 'Email the crew'}</a>
      </div>
    </PageHead>
    <div className="wrap grid items-start gap-9 py-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
      <section id="enquiry" className="clipboard p-5 sm:p-8">
        <SectionLabel>Contact the crew</SectionLabel>
        <SectionTitle>{hosted ? 'Send an enquiry' : 'Email your enquiry'}</SectionTitle>
        <div className="mt-5">
          {hosted
            ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={publicEmail}/>
            : <SectionIntro>Send us an email about the fence or gate you have in mind.</SectionIntro>}
        </div>
        <div className="mt-5 grid gap-3 border-t border-line pt-4">
          <Email/>
          <Phone/>
          <div><CopyEmail email={publicEmail}/></div>
        </div>
      </section>
      <section className="grid gap-5">
        <SectionTitle>Put these in your message</SectionTitle>
        <TapeRule/>
        <SprigList>{enquiries.usefulToInclude.map(tip => <SprigItem key={tip}>{tip}</SprigItem>)}</SprigList>
        {(yardAddress || yardHours.length > 0) && <div className="mt-3 grid gap-4"><Subheading>Display yard &amp; office</Subheading><YardAddress/><YardHours/></div>}
      </section>
    </div>
    {yardAddress && <section className="wrap pb-12">
      <SectionTitle>Find the display yard</SectionTitle>
      <div className="mt-5"><YardMap/></div>
    </section>}
  </>;
}

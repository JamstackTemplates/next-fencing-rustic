import { BrokenGate } from '../components/boundary-art';
import { PageHead, PageIntro, PageLabel, PageTitle } from '../components/page-head';
import { QuietLink } from '../components/section-parts';
import { Email } from '../components/yard';

export default function NotFound() {
  return <PageHead art={<BrokenGate/>}>
    <PageLabel>Page not found</PageLabel>
    <PageTitle>This boundary’s not on our plan.</PageTitle>
    <PageIntro>Pick up the fence line from one of these pages.</PageIntro>
    <div className="mt-6 flex flex-wrap gap-2.5">
      <QuietLink href="/">Home</QuietLink>
      <QuietLink href="/fences/">Fences &amp; gates</QuietLink>
      <QuietLink href="/contact/">Contact</QuietLink>
    </div>
    <p className="mt-5"><Email/></p>
  </PageHead>;
}

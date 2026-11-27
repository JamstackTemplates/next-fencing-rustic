import { fences } from '../../content/fences';
import { projects } from '../../content/projects';
import { CatalogEntry, CatalogFilter } from '../../components/catalog-filter';
import { PageHead, PageIntro, PageLabel, PageTitle } from '../../components/page-head';
import { ProjectHeadTags, ProjectTag } from '../../components/project-tag';
import { ClosingGate, MeasureAction, SectionIntro, SectionTitle, SprigItem, SprigList } from '../../components/section-parts';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/projects/', 'Installed projects', 'See installed timber, steel and pool fences around Ballarat and the Central Highlands, with dimensions and matching gates.');

export default function ProjectsPage() {
  const installed = projects.map(project => ({ project, material: fences.find(fence => fence.id === project.fenceId)!.material }));
  return <>
    <PageHead art={<ProjectHeadTags/>}>
      <PageLabel>From the job sheets</PageLabel>
      <PageTitle>Installed projects</PageTitle>
      <PageIntro>Walk a few finished lines around the Central Highlands, from a stepped lakeside boundary to a 640 metre paddock re-fence.</PageIntro>
    </PageHead>
    <CatalogFilter>
      <div className="wrap py-12 md:py-16">
        <CatalogEntry empty matches={installed}><p>No projects are listed for this material yet.</p></CatalogEntry>
        <ul className="tag-rail grid items-start gap-x-5 gap-y-10 pl-7 sm:grid-cols-[1fr_1.08fr] md:pl-0 lg:grid-cols-[1.03fr_1.12fr_.95fr]">
          {installed.map(({ project, material }, index) => <CatalogEntry as="li" className="min-w-0" matches={[{ material }]} id={`project-${project.id}`} key={project.id}>
            {installed.findIndex(entry => entry.material === material) === index && <span className="block" id={`project-${material}`} />}
            <ProjectTag project={project}/>
          </CatalogEntry>)}
        </ul>
      </div>
    </CatalogFilter>
    <section className="edge-gouge-top bg-sunk">
      <div className="wrap py-12 md:py-16">
        <div className="job-sheet grid gap-5 p-5 sm:p-8 md:grid-cols-[.9fr_1.1fr]">
          <SectionTitle>Before the crew left</SectionTitle>
          <SprigList>
            <SprigItem><strong>Post depth.</strong> Check the posts are set to suit the ground and the height of the run.</SprigItem>
            <SprigItem><strong>String-line.</strong> Sight the rails, check the step-downs and swing every gate.</SprigItem>
            <SprigItem><strong>Clean-up.</strong> Take offcuts and agreed demolition waste, and leave access clear.</SprigItem>
          </SprigList>
        </div>
      </div>
    </section>
    <ClosingGate>
      <SectionTitle>See something that suits?</SectionTitle>
      <SectionIntro>Tell us which job caught your eye and we’ll talk through what would work on your boundary.</SectionIntro>
      <div className="mt-6"><MeasureAction>Request an on-site measure</MeasureAction></div>
    </ClosingGate>
  </>;
}

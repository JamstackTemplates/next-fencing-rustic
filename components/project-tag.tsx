import { fences } from '../content/fences';
import { gates } from '../content/gates';
import type { Project } from '../content/projects';
import { BrandIron, MaterialMark } from './boundary-art';
import { SiteLink } from './site-link';

export function ProjectTag({ project, summary = false }: { project: Project; summary?: boolean }) {
  const fence = fences.find(item => item.id === project.fenceId)!;
  const matchingGates = project.gateIds.map(id => gates.find(gate => gate.id === id)!.name);
  return <article className="post-tag p-5 sm:px-6 sm:pb-6" data-material={fence.material}>
    <div className="mb-4 flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-accent-ink"><MaterialMark kind={fence.id}/><span className="stamp">{fence.material}</span></span>
      <span className="tag-bolt" aria-hidden="true"/>
      <BrandIron className="size-8 text-muted"/>
    </div>
    <p className="stamp text-muted">{project.town && `${project.town} · `}{project.year}</p>
    <h3 className="my-2 font-display text-[clamp(1.25rem,2.35vw,2rem)] leading-tight">
      {summary ? <SiteLink href={`/projects/#project-${project.id}`}>{project.title}</SiteLink> : project.title}
    </h3>
    <p className="border-y border-line py-2 text-base font-bold">{project.lengthM} m run <span className="px-1 text-muted">/</span> {project.heightMm} mm high</p>
    {!summary && <>
      <p className="mt-3 text-sm font-bold">{fence.name}</p>
      <p className="text-sm text-muted">{matchingGates.length ? matchingGates.join(' · ') : 'Fence only'}</p>
      <p className="mt-3">{project.note}</p>
    </>}
  </article>;
}

export function ProjectHeadTags() {
  return <div className="flex w-full max-w-sm items-center justify-center gap-3 py-5">
    {(['timber', 'steel', 'pool'] as const).map((material, i) =>
      <div key={material} aria-hidden="true" className="post-tag flex flex-1 flex-col items-center gap-4 px-4 py-4" style={{ transform: `translateY(${[0,20,8][i]}px) rotate(${[-7,2,6][i]}deg)` }}>
        <span className="tag-bolt"/><MaterialMark kind={material} className="mark-large"/><BrandIron className="size-7 text-accent-ink"/>
      </div>)}
  </div>;
}

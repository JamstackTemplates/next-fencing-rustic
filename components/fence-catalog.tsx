import type { ReactNode } from 'react';
import { fences, materials, type Fence } from '../content/fences';
import { gates, type Gate } from '../content/gates';
import { uses } from '../content/uses';
import { MaterialMark } from './boundary-art';
import { CatalogEntry } from './catalog-filter';

export const guidePriceNote = 'Guide prices are installed and GST inclusive. Your written quote follows the measure.';

const aud = new Intl.NumberFormat('en-AU', { maximumFractionDigits: 0 });
const dollars = (price: number) => `$${aud.format(price)}`;
const range = (fence: Fence) => `${dollars(fence.priceFromPerMetre)}–${dollars(fence.priceToPerMetre)}/m`;

function FenceBoard({ fence }: { fence: Fence }) {
  return <CatalogEntry matches={[fence]} id={`use-${fence.id}`}>
    <article className="spec-board grid gap-4 px-5 py-5 lg:grid-cols-[1.4fr_1fr] lg:gap-8 lg:px-7" data-material={fence.material}>
      <div>
        <h3 className="flex items-start gap-3 text-xl font-extrabold leading-tight">
          <MaterialMark kind={fence.id} className="text-accent-ink"/>{fence.name}
        </h3>
        <p className="mt-2">{fence.summary}</p>
        <p className="mt-2 text-sm text-muted">{fence.finishes.join(' · ')}</p>
      </div>
      <div>
        <p className="font-display text-[1.45rem] leading-tight text-accent-ink">{range(fence)}</p>
        {!fence.available && <p className="mt-2 font-bold">Not taking new orders</p>}
        <p className="step-scale mt-2 inline-block px-2 pb-1 pt-2 text-sm font-bold">{fence.heightsMm.join(' / ')} mm</p>
        <p className="mt-1.5 text-sm">{fence.lifespanYears} years guide life · {fence.upkeep} upkeep</p>
      </div>
    </article>
  </CatalogEntry>;
}

export function FenceMaterials({ poolNote }: { poolNote: ReactNode }) {
  return <div className="wrap grid gap-11 py-12">
    <CatalogEntry matches={fences} empty>
      <p className="border border-line bg-surface p-5">No fences match these choices. Try a different material or purpose.</p>
    </CatalogEntry>
    {materials.map(material => {
      const group = fences.filter(fence => fence.material === material.id);
      return <CatalogEntry as="section" matches={group} id={material.id} key={material.id} className="grid gap-4">
        <div className="flex items-center gap-4 border-b-4 border-double border-line pb-3">
          <MaterialMark kind={material.id} className="mark-large text-accent-ink"/>
          <h2 className="section-title">{material.title}</h2>
        </div>
        {group.map(fence => <FenceBoard fence={fence} key={fence.id}/>)}
        {material.id === 'pool' && poolNote}
      </CatalogEntry>;
    })}
  </div>;
}

export function FenceComparison() {
  return <div className="comparison-scroll wood-sheet mt-6 overflow-x-auto border border-line" role="region" aria-label="Fence specifications" tabIndex={0}>
    <table className="w-full min-w-[49rem] border-collapse text-left text-sm">
      <thead className="bg-surface">
        <tr>{['Fence', 'Guide per metre', 'Heights (mm)', 'Purpose', 'Guide life', 'Upkeep'].map(column =>
          <th scope="col" className="border-b border-line px-4 py-3" key={column}>{column}</th>)}</tr>
      </thead>
      <tbody>
        {fences.map(fence => <CatalogEntry key={fence.id} as="tr" className="border-b border-line last:border-b-0" matches={[fence]}>
          <th scope="row" className="max-w-60 px-4 py-3 font-bold">{fence.name}{!fence.available && <span className="block text-muted">Not taking new orders</span>}</th>
          <td className="px-4 py-3 tabular-nums">{range(fence)}</td>
          <td className="px-4 py-3 tabular-nums">{fence.heightsMm.join(', ')}</td>
          <td className="px-4 py-3">{fence.uses.map(id => uses.find(use => use.id === id)?.label).join(', ')}</td>
          <td className="px-4 py-3">{fence.lifespanYears} years</td>
          <td className="px-4 py-3 capitalize">{fence.upkeep}</td>
        </CatalogEntry>)}
        <CatalogEntry as="tr" matches={fences} empty><td colSpan={6} className="p-4">No matching fences</td></CatalogEntry>
      </tbody>
    </table>
  </div>;
}

function GateOnRail({ gate }: { gate: Gate }) {
  return <li className="gate-on-rail px-4 pb-4">
    <div className="gate-silhouette flex h-24 items-center justify-center">
      <MaterialMark kind={gate.id} className="mark-large"/>
    </div>
    <p className="stamp mt-4 text-muted">{gate.kind}</p>
    <h3 className="mt-1 text-lg font-extrabold leading-tight">{gate.name}</h3>
    <p className="mt-2">
      <strong className="text-accent-ink">From {dollars(gate.priceFrom)}</strong>
      <span className="block text-sm">{gate.widthMm[0]}–{gate.widthMm[1]} mm · {gate.automationReady ? 'Automation-ready' : 'Manual'}</span>
      {!gate.available && <span className="block font-bold">Not taking new orders</span>}
    </p>
    <p className="mt-2 text-sm text-muted"><strong className="block">Pairs with</strong> {gate.pairsWith.map(id => fences.find(fence => fence.id === id)!.name).join(' · ')}</p>
  </li>;
}

export function GatesOnRail() {
  return <div className="gate-rack mt-6" role="region" aria-label="Matching gates" tabIndex={0}>
    <ul>{gates.map(gate => <GateOnRail key={gate.id} gate={gate}/>)}</ul>
  </div>;
}

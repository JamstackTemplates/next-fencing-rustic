import type { UseId } from './uses.ts';

/** Material IDs are shared by the fence and project filters and by page anchors. */
export const materials = [
  { id: 'timber', label: 'Timber', title: 'Hardwood & timber', displayFence: 'hardwood-paling' },
  { id: 'steel', label: 'Steel', title: 'Steel & palisade', displayFence: 'forged-palisade' },
  { id: 'pool', label: 'Pool', title: 'Pool barriers', displayFence: 'pool-glass' },
] as const;

export type Material = typeof materials[number]['id'];

export interface Fence {
  /** Stable URL-safe ID. Projects and matching gates refer to this ID. */
  id: string;
  material: Material;
  name: string;
  /** One sentence about what the fence suits. */
  summary: string;
  heightsMm: readonly number[];
  /** Installed whole Australian dollars per metre, GST inclusive. */
  priceFromPerMetre: number;
  priceToPerMetre: number;
  /** References purpose IDs in uses.ts. */
  uses: readonly UseId[];
  lifespanYears: number;
  upkeep: 'low' | 'medium' | 'high';
  finishes: readonly string[];
  /** Unavailable fences remain listed and are excluded from starting prices. */
  available: boolean;
  /** True only for pool barriers. */
  poolBarrier: boolean;
}

const timberFinishes = ['Natural', 'Oiled', 'Stained'];
const steelFinishes = ['Satin black powder coat', 'Charcoal powder coat', 'Bronze powder coat'];

export const fences: readonly Fence[] = [
  {
    id: 'hardwood-paling', material: 'timber', name: 'Hardwood paling, lapped and capped',
    summary: 'Overlapping palings and a capped top make a solid back or side boundary.',
    heightsMm: [1500, 1800, 2100], priceFromPerMetre: 165, priceToPerMetre: 210, uses: ['privacy'],
    lifespanYears: 25, upkeep: 'medium', finishes: timberFinishes, available: true, poolBarrier: false,
  },
  {
    id: 'cypress-picket', material: 'timber', name: 'Cypress picket frontage',
    summary: 'Open pickets give a cottage frontage a clear street line and leave the garden in view.',
    heightsMm: [900, 1200], priceFromPerMetre: 190, priceToPerMetre: 240, uses: ['frontage'],
    lifespanYears: 20, upkeep: 'medium', finishes: timberFinishes, available: true, poolBarrier: false,
  },
  {
    id: 'post-and-rail', material: 'timber', name: 'Three-rail hardwood post and rail',
    summary: 'Three wide hardwood rails follow paddock edges and long rural driveways.',
    heightsMm: [1200], priceFromPerMetre: 85, priceToPerMetre: 120, uses: ['stock', 'frontage'],
    lifespanYears: 30, upkeep: 'low', finishes: ['Natural sawn hardwood', 'Oiled hardwood'], available: true, poolBarrier: false,
  },
  {
    id: 'steel-sheet', material: 'steel', name: 'Pre-painted steel sheet panel',
    summary: 'Solid panels in six colours give both sides of a shared boundary a tidy finish.',
    heightsMm: [1500, 1800, 2100], priceFromPerMetre: 125, priceToPerMetre: 160, uses: ['privacy'],
    lifespanYears: 25, upkeep: 'low', finishes: ['Ironbark', 'Slate', 'Paperbark', 'Woodland', 'Basalt', 'Hawthorn'],
    available: true, poolBarrier: false,
  },
  {
    id: 'tubular-steel', material: 'steel', name: 'Galvanised tubular security fence',
    summary: 'Close-set galvanised uprights secure a yard while keeping the street visible.',
    heightsMm: [1200, 1500, 1800], priceFromPerMetre: 180, priceToPerMetre: 260, uses: ['security', 'frontage'],
    lifespanYears: 30, upkeep: 'low', finishes: steelFinishes, available: true, poolBarrier: false,
  },
  {
    id: 'forged-palisade', material: 'steel', name: 'Forged-look palisade with spear tops',
    summary: 'Spear tops and substantial steel posts suit heritage frontages and long driveway runs.',
    heightsMm: [1200, 1500, 1800], priceFromPerMetre: 320, priceToPerMetre: 450, uses: ['security', 'frontage'],
    lifespanYears: 40, upkeep: 'low', finishes: steelFinishes, available: true, poolBarrier: false,
  },
  {
    id: 'pool-tubular', material: 'pool', name: 'Aluminium tubular pool barrier',
    summary: 'Slim aluminium uprights work well around planted pool surrounds and sloping yards.',
    heightsMm: [1200, 1350], priceFromPerMetre: 160, priceToPerMetre: 220, uses: ['pool'],
    lifespanYears: 25, upkeep: 'low', finishes: ['Satin black', 'Pearl white'], available: true, poolBarrier: true,
  },
  {
    id: 'pool-glass', material: 'pool', name: 'Frameless toughened-glass pool barrier',
    summary: 'Toughened glass on low spigots keeps the view open across the pool.',
    heightsMm: [1200, 1300], priceFromPerMetre: 420, priceToPerMetre: 600, uses: ['pool'],
    lifespanYears: 30, upkeep: 'low', finishes: ['Satin black spigots', 'Brushed spigots'], available: true, poolBarrier: true,
  },
];

/** Cheapest available fence within each material. An empty bay has no starting price. */
export function materialStartingPrice(material: Material, items = fences): number | undefined {
  return items.filter(fence => fence.available && fence.material === material)
    .reduce<number | undefined>((lowest, fence) => Math.min(lowest ?? Infinity, fence.priceFromPerMetre), undefined);
}

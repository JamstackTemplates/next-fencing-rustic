export interface Gate {
  /** Stable URL-safe ID referenced by projects. */
  id: string;
  name: string;
  kind: 'pedestrian' | 'driveway' | 'pool' | 'rural';
  /** Minimum and maximum opening width, millimetres. */
  widthMm: readonly [min: number, max: number];
  /** Installed starting price in whole Australian dollars, GST inclusive. */
  priceFrom: number;
  /** References fence IDs in fences.ts. */
  pairsWith: readonly string[];
  automationReady: boolean;
  available: boolean;
}

export const gates: readonly Gate[] = [
  { id: 'timber-ledge-gate', name: 'Ledged and braced timber side gate', kind: 'pedestrian',
    widthMm: [900, 1200], priceFrom: 690, pairsWith: ['hardwood-paling', 'cypress-picket'], automationReady: false, available: true },
  { id: 'steel-framed-gate', name: 'Steel-framed infill side gate', kind: 'pedestrian',
    widthMm: [900, 1200], priceFrom: 850, pairsWith: ['steel-sheet', 'hardwood-paling'], automationReady: false, available: true },
  { id: 'double-swing-driveway', name: 'Double swing driveway gates', kind: 'driveway',
    widthMm: [3000, 4200], priceFrom: 3200, pairsWith: ['tubular-steel', 'forged-palisade', 'cypress-picket'], automationReady: true, available: true },
  { id: 'sliding-driveway', name: 'Track-mounted sliding driveway gate', kind: 'driveway',
    widthMm: [3500, 5000], priceFrom: 4600, pairsWith: ['tubular-steel', 'forged-palisade', 'steel-sheet'], automationReady: true, available: true },
  { id: 'pool-self-closing', name: 'Self-closing, self-latching pool gate', kind: 'pool',
    widthMm: [900, 1000], priceFrom: 780, pairsWith: ['pool-tubular', 'pool-glass'], automationReady: false, available: true },
  { id: 'farm-gate', name: 'Galvanised farm gate with chain latch', kind: 'rural',
    widthMm: [3000, 4800], priceFrom: 560, pairsWith: ['post-and-rail'], automationReady: false, available: true },
];

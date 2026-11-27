export interface Project {
  /** Stable URL-safe ID. Add the latest installation at the top of the list. */
  id: string;
  title: string;
  /** Must match a town in business.serviceTowns. */
  town: string;
  year: number;
  fenceId: string;
  /** References gate IDs in gates.ts. An empty list indicates no gate. */
  gateIds: readonly string[];
  lengthM: number;
  /** Must be a offered height for the chosen fence. */
  heightMm: number;
  note: string;
  /** Exactly three projects appear on Home. */
  featured: boolean;
}

export const projects: readonly Project[] = [
  { id: 'lake-wendouree-paling', title: 'Lakeside back boundary', town: 'Wendouree', year: 2026, fenceId: 'hardwood-paling',
    gateIds: ['timber-ledge-gate'], lengthM: 46, heightMm: 1800, featured: true,
    note: 'Old pine palings out, ironbark posts set 900 mm deep and a capped paling run that steps down the slope in four even bays.' },
  { id: 'buninyong-palisade', title: 'Heritage frontage', town: 'Buninyong', year: 2026, fenceId: 'forged-palisade',
    gateIds: ['double-swing-driveway'], lengthM: 22, heightMm: 1500, featured: true,
    note: 'Spear-top palisade on a bluestone plinth to suit an 1880s cottage, with automation-ready driveway gates.' },
  { id: 'creswick-glass', title: 'Family pool surround', town: 'Creswick', year: 2025, fenceId: 'pool-glass',
    gateIds: ['pool-self-closing'], lengthM: 31, heightMm: 1200, featured: true,
    note: 'Frameless glass on core-drilled spigots, with the gate swinging out from the pool and the latch set high.' },
  { id: 'clunes-post-rail', title: 'Paddock re-fence', town: 'Clunes', year: 2025, fenceId: 'post-and-rail',
    gateIds: ['farm-gate'], lengthM: 640, heightMm: 1200, featured: false,
    note: 'Three-rail hardwood around two paddocks, strained plain wire between, and a 4.2 m farm gate on the laneway.' },
  { id: 'daylesford-picket', title: 'Cottage picket', town: 'Daylesford', year: 2025, fenceId: 'cypress-picket',
    gateIds: ['timber-ledge-gate'], lengthM: 18, heightMm: 1200, featured: false,
    note: 'Hand-cut picket tops in oiled cypress with a matching arbour-side gate.' },
  { id: 'smythesdale-steel', title: 'Shared boundary, two owners', town: 'Smythesdale', year: 2024, fenceId: 'steel-sheet',
    gateIds: [], lengthM: 58, heightMm: 1800, featured: false,
    note: 'Quoted to both neighbours, built in Basalt on one side and Paperbark facing the other.' },
  { id: 'bacchus-marsh-tubular', title: 'Corner block security', town: 'Bacchus Marsh', year: 2024, fenceId: 'tubular-steel',
    gateIds: ['sliding-driveway'], lengthM: 37, heightMm: 1800, featured: false,
    note: 'Charcoal tubular around a corner block with a 4.8 m sliding gate on the long side.' },
  { id: 'beaufort-pool-tubular', title: 'Farmhouse pool', town: 'Beaufort', year: 2024, fenceId: 'pool-tubular',
    gateIds: ['pool-self-closing'], lengthM: 26, heightMm: 1200, featured: false,
    note: 'Satin-black tubular barrier set back from garden beds so nothing climbable sits within reach.' },
];

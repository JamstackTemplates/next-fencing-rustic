import { parseOpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const wordmark = site.name.replace(/\s+fencing$/i, '');
export const headline: string = "Good fences, built to outlast the hawthorn.";
export const introduction: string = "Hardwood, steel and pool fencing with gates to match, measured on your boundary and built by the same crew that quotes it.";
export const publicEmail = "measure@ironandhawthorn.example";
export const publicPhone: string = "(03) 5550 4821";
export const serviceArea: string = "Ballarat and the Central Highlands";
export const serviceAreaNote: string = "Up to 60 km from Ballarat.";
export const serviceTowns: readonly string[] = ['Ballarat', 'Wendouree', 'Buninyong', 'Creswick', 'Clunes', 'Daylesford', 'Smythesdale', 'Beaufort', 'Bacchus Marsh'];
export const measureLead: string = "Measures are currently running about 6 working days out.";

// The five lines hold street, locality, region, postcode and country in that order.
export const addressLines: string = "27 Forge Lane\nWendouree\nVIC\n3355\nAU";
export const yardDirections: string = "Two minutes west of Lake Wendouree.";
const demoMapPin: string = "-37.553,143.829";
const [streetAddress, addressLocality, addressRegion, postalCode, addressCountry] = addressLines.split('\n');
export const postalAddress = streetAddress ? { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } : null;
export const yardAddress = [streetAddress, [addressLocality, addressRegion, postalCode].filter(Boolean).join(' '), addressCountry]
  .filter(Boolean).join(', ');
export const yardMapQuery = yardAddress && (demoMapPin || yardAddress);
export const phoneHref = `tel:${publicPhone.replace(/[^\d+]/g, '')}`;

// Local same-day intervals in 24-hour time. Omitted days are closed.
export const openingSchedule: string = "Mo-Fr 07:00–16:30; Sa 08:00–12:00";
export const yardHours = parseOpeningHours(openingSchedule);

export const enquiries = {
  introduction: 'Tell us where you’re fencing and what you have in mind. We’ll reply to arrange a time to walk the boundary with you.',
  usefulToInclude: [
    'The property’s town or street',
    'Roughly how many metres of fence',
    'The fence or gate you’re considering',
    'Whether an old fence needs removing',
    'Whether the boundary is shared with a neighbour',
    'Any slope or access issues',
    'A few days that suit for the measure',
  ],
};

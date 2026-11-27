import { DAYS, type OpeningHours } from '../lib/hours.ts';

export const business = {
  /** Public name. Keep site.config.json's name in sync when renaming. */
  name: 'Iron & Hawthorn Fencing',
  wordmark: 'Iron & Hawthorn',
  tagline: 'Good fences, built to outlast the hawthorn.',
  introduction: 'Hardwood, steel and pool fencing with gates to match, measured on your boundary and built by the same crew that quotes it.',
  /** Public contact details used in links and structured data. */
  email: 'measure@ironandhawthorn.example',
  phone: '(03) 5550 4821',
  address: {
    street: '27 Forge Lane', locality: 'Wendouree', region: 'VIC', postcode: '3355', country: 'AU',
  },
  /** Map pin marks the public landmark used by this sample. */
  landmark: 'Lake Wendouree',
  directions: 'Two minutes west of Lake Wendouree.',
  coordinates: { latitude: -37.5530, longitude: 143.8290 },
  serviceRadiusKm: 60,
  serviceTowns: ['Ballarat', 'Wendouree', 'Buninyong', 'Creswick', 'Clunes', 'Daylesford', 'Smythesdale', 'Beaufort', 'Bacchus Marsh'],
  /** Local inclusive opening and exclusive closing, HH:MM. Omit both on closed days. */
  hours: DAYS.map((day): OpeningHours => day === 'Sunday' ? { day } :
    day === 'Saturday' ? { day, opens: '08:00', closes: '12:00' } : { day, opens: '07:00', closes: '16:30' }),
  /** Approximate lead time in working days. Measures run Monday to Saturday. */
  measureLeadDays: 6,
  enquiries: {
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
  },
};

export const yardAddress = `${business.address.street}, ${business.address.locality} ${business.address.region} ${business.address.postcode}`;
export const yardMapPin = `${business.coordinates.latitude},${business.coordinates.longitude}`;
export const phoneHref = `tel:${business.phone.replace(/[^\d+]/g, '')}`;

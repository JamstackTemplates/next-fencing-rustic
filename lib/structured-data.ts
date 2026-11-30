import { introduction, postalAddress, publicEmail, publicPhone, serviceArea, serviceTowns, yardHours } from '../content/business.ts';
import { fences } from '../content/fences.ts';
import { absoluteUrl, shareImagePath } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = yardHours.flatMap(({ day, opens, closes }) => opens && closes ? [{
    '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes,
  }] : []);
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: site.name,
    description: site.description || introduction,
    email: publicEmail,
    ...(publicPhone ? { telephone: publicPhone } : {}),
    ...(url ? { url, image: `${site.url}${shareImagePath}` } : {}),
    ...(postalAddress ? { address: { '@type': 'PostalAddress', ...postalAddress } } : {}),
    ...(serviceArea ? { areaServed: serviceTowns.length ? serviceTowns.map(name => ({ '@type': 'City', name })) : serviceArea } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    makesOffer: fences.map(fence => ({
      '@type': 'Offer',
      availability: fence.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: absoluteUrl(`/fences/#use-${fence.id}`),
      itemOffered: { '@type': 'Service', name: fence.name, description: fence.summary },
      priceSpecification: {
        '@type': 'UnitPriceSpecification', priceCurrency: 'AUD',
        minPrice: fence.priceFromPerMetre, maxPrice: fence.priceToPerMetre, unitCode: 'MTR', valueAddedTaxIncluded: true,
        description: 'Guide price per metre, installed. A written quote follows the measure.',
      },
    })),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

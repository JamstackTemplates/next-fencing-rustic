import { business } from '../content/business.ts';
import { fences } from '../content/fences.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: business.name,
    description: site.description || business.introduction,
    email: business.email,
    telephone: business.phone,
    ...(url ? { url, image: `${site.url}/og.png` } : {}),
    address: {
      '@type': 'PostalAddress', streetAddress: business.address.street, addressLocality: business.address.locality,
      addressRegion: business.address.region, postalCode: business.address.postcode, addressCountry: business.address.country,
    },
    areaServed: business.serviceTowns.map(name => ({ '@type': 'City', name })),
    openingHoursSpecification: business.hours.flatMap(({ day, opens, closes }) => opens && closes ? [{
      '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes,
    }] : []),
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

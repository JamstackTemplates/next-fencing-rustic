import type { Metadata } from 'next';
import { business } from '../content/business';
import { absoluteUrl, asset } from './paths';
import { site } from './site';

export function pageMetadata(path: string, title = business.name, description = site.description || business.introduction): Metadata {
  const url = absoluteUrl(path);
  const image = site.url ? `${site.url}/og.png` : asset('/og.png');
  const alt = 'Iron & Hawthorn Fencing gate and paddock illustration';
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: 'website', locale: 'en_AU', siteName: business.name,
      images: [{ url: image, width: 1200, height: 630, alt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] },
  };
}

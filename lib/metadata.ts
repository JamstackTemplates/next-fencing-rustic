import type { Metadata } from 'next';
import { introduction } from '../content/business';
import { absoluteUrl, asset, shareImagePath } from './paths';
import { site } from './site';

export function pageMetadata(path: string, title = site.name, description = site.description || introduction): Metadata {
  const url = absoluteUrl(path);
  const image = site.url ? `${site.url}${shareImagePath}` : asset(shareImagePath);
  const alt = 'Linocut illustration of an open timber gate and paddock';
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: 'website', siteName: site.name,
      images: [{ url: image, width: 1334, height: 720, alt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] },
  };
}

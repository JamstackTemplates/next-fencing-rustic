import { site } from './site.ts';

export const shareImagePath = '/hero-gate-light.webp';

// Centralised URL helpers. next/link and file-convention metadata add the base path themselves;
// these helpers are only for plain <a href> and <img src> values that Next.js does not rewrite.

/** Prefix a public asset path with the deployment base path. */
export function asset(path: string): string {
  if (!path.startsWith('/')) throw new Error(`Asset paths must start with "/": ${path}`);
  return `${site.basePath}${path}`;
}

/** Ensure a site route ends with a trailing slash to match the static export layout. */
export function route(path: string): string {
  if (!path.startsWith('/')) throw new Error(`Routes must start with "/": ${path}`);
  const suffixStart = path.search(/[?#]/);
  const pathname = suffixStart < 0 ? path : path.slice(0, suffixStart);
  const suffix = path.slice(pathname.length);
  return `${pathname.endsWith('/') ? pathname : `${pathname}/`}${suffix}`;
}

/** Full-document href for a site route, including the base path. */
export function documentHref(path: string): string {
  return `${site.basePath}${route(path)}`;
}

/** Absolute URL for metadata, or undefined when the deployed URL is not known at build time. */
export function absoluteUrl(path: string): string | undefined {
  return site.url ? `${site.url}${route(path)}` : undefined;
}

export const CONTACT_ROUTE = '/contact/';

/** Contact is entered and left with full-document navigation (see components/site-link.tsx). */
export function isContactRoute(path: string | null | undefined): boolean {
  if (!path) return false;
  const pathname = path.split(/[?#]/, 1)[0];
  return route(pathname) === CONTACT_ROUTE;
}

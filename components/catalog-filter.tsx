'use client';

import { createContext, useContext, useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { materials, type Material } from '../content/fences';
import { uses, type UseId } from '../content/uses';

type Filter = { material?: Material; use?: UseId };
const FilterContext = createContext<Filter>({});

function readFilter(allowUse: boolean): Filter {
  const url = new URL(window.location.href);
  return {
    material: materials.find(item => item.id === url.searchParams.get('material'))?.id,
    use: allowUse ? uses.find(item => item.id === url.searchParams.get('use'))?.id : undefined,
  };
}

export function CatalogFilter({ children, purposeAnchors }: {
  children: ReactNode;
  /** First fence using each purpose. Chips jump to these anchors without JavaScript. */
  purposeAnchors?: Readonly<Partial<Record<UseId, string>>>;
}) {
  const allowUse = Boolean(purposeAnchors);
  const [filter, setFilter] = useState<Filter>({});

  useEffect(() => {
    const sync = () => setFilter(readFilter(allowUse));
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [allowUse]);

  function select(event: MouseEvent<HTMLAnchorElement>, facet: keyof Filter, value?: Material | UseId) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(window.location.href);
    url.hash = '';
    if (value) url.searchParams.set(facet, value);
    else url.searchParams.delete(facet);
    if (url.href !== window.location.href) window.history.pushState(null, '', url);
    setFilter(readFilter(allowUse));
  }

  const anchor = (facet: keyof Filter, label: string, href: string, value?: Material | UseId) =>
    <a key={value ?? facet} href={href} className="filter-chip" aria-current={filter[facet] === value ? 'true' : undefined}
      onClick={event => select(event, facet, value)}>{label}</a>;

  return <FilterContext.Provider value={filter}>
    <div className="filter-bar" id="catalog">
      <div className="wrap grid gap-1 py-2">
        <div className="filter-group flex gap-1.5 px-1 py-1" role="group" aria-label="Filter by material">
          <span className="stamp mr-1 shrink-0 text-muted">Material</span>
          {anchor('material', 'All', '#catalog')}
          {materials.map(({ id, label }) => anchor('material', label, `#${allowUse ? id : `project-${id}`}`, id))}
        </div>
        {purposeAnchors && <div className="filter-group flex gap-1.5 px-1 py-1" role="group" aria-label="Filter by purpose">
          <span className="stamp mr-1 shrink-0 text-muted">Purpose</span>
          {anchor('use', 'All', '#catalog')}
          {uses.map(({ id, label }) => anchor('use', label, purposeAnchors[id] ? `#${purposeAnchors[id]}` : '#catalog', id))}
        </div>}
        <span className="sr-only" role="status">{[
          filter.material && materials.find(item => item.id === filter.material)?.label,
          filter.use && uses.find(item => item.id === filter.use)?.label,
        ].filter(Boolean).join(' · ') || 'Showing all materials and purposes'}</span>
      </div>
    </div>
    {children}
  </FilterContext.Provider>;
}

type CatalogMatch = { material: Material; uses?: readonly UseId[] };

export function CatalogEntry({ matches, empty = false, as: Tag = 'div', id, className, children }: {
  matches: readonly CatalogMatch[];
  empty?: boolean;
  as?: 'section' | 'tr' | 'div' | 'li';
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const filter = useContext(FilterContext);
  const match = matches.some(item => (!filter.material || item.material === filter.material) &&
    (!filter.use || item.uses?.includes(filter.use)));
  return <Tag id={id} className={className} hidden={empty ? match : !match}>{children}</Tag>;
}

'use client';

import type { ReactNode } from 'react';

export function MobileMenu({ children }: { children: ReactNode }) {
  return <details className="mobile-menu lg:hidden" onKeyDown={event => {
    const menu = event.currentTarget;
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  }} onClick={event => {
    const menu = event.currentTarget;
    if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
  }}>
    <summary className="flex min-h-11 items-center gap-2 border border-line px-2.5 font-bold">
      <svg viewBox="0 0 18 18" className="size-4" aria-hidden="true" stroke="currentColor" strokeWidth="1.5"><path d="M1 4h16M1 9h16M1 14h16" /></svg>
      Menu
    </summary>
    <div className="mobile-menu-panel">{children}</div>
  </details>;
}

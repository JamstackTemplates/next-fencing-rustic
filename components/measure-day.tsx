import { Children, type ReactNode } from 'react';
import { StepArt } from './boundary-art';

export function MeasureDay({ vertical = false, children }: { vertical?: boolean; children: ReactNode }) {
  return <ol className={`steps grid ${vertical ? 'steps-vertical' : 'md:grid-cols-4'}`}>
    {Children.map(children, (child, i) => <li className={vertical ? 'flex items-stretch' : 'flex items-stretch md:flex-col'}>
      <span className={`step-scale stamp px-1 pt-2 text-center md:px-2 ${vertical ? 'w-10 shrink-0' : 'w-9 shrink-0 md:w-auto md:text-left'}`} aria-hidden="true">{i} m</span>
      {child}
    </li>)}
  </ol>;
}

export function MeasureStep({ art, children, vertical = false }: {
  art: 'ute' | 'line' | 'auger' | 'quote'; children: ReactNode; vertical?: boolean;
}) {
  return <div className={`flex flex-1 gap-4 border-line p-4 ${vertical ? 'flex-col border-b sm:flex-row sm:items-center sm:gap-7 sm:p-6' : 'flex-col border-b md:border-b-0 md:border-r'}`}>
    <div className={vertical ? 'w-24 shrink-0 sm:w-36' : 'w-24 md:w-auto'}><StepArt kind={art}/></div>
    <div>{children}</div>
  </div>;
}

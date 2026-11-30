import { phoneHref, publicEmail, publicPhone, serviceTowns, yardAddress, yardDirections, yardHours, yardMapQuery } from '../content/business';
import { displayClock, type OpeningHours } from '../lib/hours';
import { mapDirectionsUrl } from '../lib/maps';
import { HawthornSprig } from './boundary-art';
import { GoogleMap } from './google-map';
import { OpenBadge } from './open-badge';

export function YardAddress() {
  if (!yardAddress) return null;
  return <address className="not-italic">
    <a className="text-link" href={mapDirectionsUrl(yardMapQuery)}>{yardAddress}</a>
    {yardDirections && <span className="mt-1 block">{yardDirections}</span>}
  </address>;
}

export function YardMap() {
  if (!yardMapQuery) return null;
  return <div className="border border-line bg-surface">
    <GoogleMap address={yardMapQuery} title={`Map for the display yard at ${yardAddress}`} />
    <div className="p-4 text-sm"><YardAddress /></div>
  </div>;
}

function groupedHours() {
  const groups: { first: OpeningHours; last: OpeningHours }[] = [];
  for (const interval of yardHours) {
    const last = groups.at(-1);
    if (last && last.last.opens === interval.opens && last.last.closes === interval.closes) last.last = interval;
    else groups.push({ first: interval, last: interval });
  }
  return groups;
}

export function YardHours({ status = true }: { status?: boolean }) {
  if (!yardHours.length) return null;
  return <div className={status ? 'yard-sign px-4 py-4 sm:px-5' : ''}>
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      {groupedHours().map(({ first, last }) => {
        const label = first.day === last.day ? first.day : `${first.day}–${last.day}`;
        return <div key={first.day} className="contents">
          <dt className="font-bold">{label}</dt>
          <dd className="text-right tabular-nums">{first.opens && first.closes ? `${displayClock(first.opens)}–${displayClock(first.closes)}` : 'Closed'}</dd>
        </div>;
      })}
    </dl>
    {status && <p className="yard-status mt-3 border-t border-current/25 pt-3 text-sm font-bold">
      <OpenBadge hours={yardHours}/>
    </p>}
  </div>;
}

export function Towns({ band = false }: { band?: boolean }) {
  if (!serviceTowns.length) return null;
  return <ul className={band ? 'fingerpost grid grid-cols-2 gap-x-4 text-sm' : 'grid grid-cols-2 gap-x-3 gap-y-2'}>
    {serviceTowns.map(town => <li key={town} className="flex items-center gap-2 py-1">
      {!band && <HawthornSprig className="w-6 shrink-0"/>}{town}
    </li>)}
  </ul>;
}

export function Phone() {
  return publicPhone ? <a className="text-link" href={phoneHref}>{publicPhone}</a> : null;
}

export function Email() {
  return <a className="text-link wrap-anywhere" href={`mailto:${publicEmail}`}>{publicEmail}</a>;
}

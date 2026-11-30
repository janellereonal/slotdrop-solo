// VIEW layer: the shared pieces every screen uses to draw its four states,
// plus the workshop card. Drawing only: no fetch, no state, no rules.
import { peso } from './format.js';

function Loading({ what }) {
  return <p className="state state-loading" role="status">Loading {what}…</p>;
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <p><strong>Something went wrong.</strong> {message}</p>
      <button type="button" className="button" onClick={onRetry}>Retry</button>
    </div>
  );
}

function SeatBadge({ status }) {
  return <span className={`badge badge-${status.key}`}>{status.label}</span>;
}

function WorkshopCard({ item }) {
  return (
    <li className="card">
      <a className="card-link" href={`#/workshops/${item.id}`}>
        <span className="card-meta">{item.studio} · {item.area}</span>
        <span className="card-title">{item.name}</span>
        <span className="card-meta">{item.schedule}</span>
        <span className="card-foot">
          <span className="price">{peso(item.price)} <small>per seat</small></span>
          <SeatBadge status={item.seatStatus} />
        </span>
      </a>
    </li>
  );
}

SlotDrop.register('States', { Loading, ErrorState, SeatBadge, WorkshopCard });

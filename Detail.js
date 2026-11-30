// VIEW layer for the Detail screen. Draws one state of useDetailViewModel.
import { useDetailViewModel } from './DetailViewModel.js';
import { peso } from './format.js';

function Detail({ route }) {
  const vm = useDetailViewModel(route.id);
  const { Loading, ErrorState, SeatBadge } = SlotDrop.views.States;
  const item = vm.item;

  return (
    <main className="page">
      <a className="back" href="#/workshops">← All workshops</a>

      {vm.status === 'loading' && <Loading what="this workshop" />}
      {vm.status === 'error' && <ErrorState message={vm.error} onRetry={vm.retry} />}
      {vm.status === 'empty' && (
        <div className="state state-empty">
          <h1>Workshop not found</h1>
          <p>No workshop has the id “{vm.requestedId}”. It may have been removed, or the link is wrong.</p>
          <a className="button" href="#/workshops">Browse all workshops</a>
        </div>
      )}
      {vm.status === 'ready' && (
        <article className="detail">
          <p className="card-meta">{item.studio} · {item.area}</p>
          <h1>{item.name}</h1>
          <SeatBadge status={item.seatStatus} />
          <dl className="facts">
            <dt>When</dt><dd>{item.schedule}</dd>
            <dt>Price</dt><dd>{peso(item.price)} per seat</dd>
            <dt>Seats left</dt><dd>{item.stock}</dd>
            <dt>Category</dt><dd className="cap">{item.category}</dd>
            <dt>Code</dt><dd>{item.sku}</dd>
          </dl>
          <p className="note">Session dates and seat counts are simulated for a class project. No real studio booking is made here.</p>
          <a className="button button-quiet" href={`#/workshops?category=${item.category}`}>More {item.category} workshops</a>
        </article>
      )}
    </main>
  );
}

SlotDrop.register('Detail', Detail);

// VIEW layer for the Home screen. Draws one state of useHomeViewModel.
import { useHomeViewModel } from './HomeViewModel.js';

function Home() {
  const vm = useHomeViewModel();
  const { Loading, ErrorState, WorkshopCard } = SlotDrop.views.States;

  return (
    <main className="page">
      <section className="hero">
        <h1>Last-minute craft workshop seats, 10% off.</h1>
        <p>SlotDrop sells the seats Metro Manila studios release before a session, so you get a cheaper spot and the studio fills a chair that would sit empty.</p>
        <a className="button" href="#/workshops">Browse all workshops</a>
      </section>

      <section aria-labelledby="featured-heading">
        <h2 id="featured-heading">Seats still open</h2>
        {vm.status === 'loading' && <Loading what="featured workshops" />}
        {vm.status === 'error' && <ErrorState message={vm.error} onRetry={vm.retry} />}
        {vm.status === 'empty' && (
          <p className="state state-empty">No sessions have open seats right now. <a href="#/workshops">See every workshop</a>.</p>
        )}
        {vm.status === 'ready' && (
          <ul className="grid">{vm.featured.map(item => <WorkshopCard key={item.id} item={item} />)}</ul>
        )}
      </section>
    </main>
  );
}

SlotDrop.register('Home', Home);

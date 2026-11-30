// VIEW layer for the List screen. Draws one state of useCatalogViewModel.
// No fetch, no state of its own, no rules: the search box and chips only call ViewModel actions.
import { useCatalogViewModel } from './CatalogViewModel.js';

function Catalog({ route, rememberListParams }) {
  const vm = useCatalogViewModel({
    initialSearch: route.search,
    initialCategory: route.category,
    onParamsChange: rememberListParams
  });
  const { Loading, ErrorState, WorkshopCard } = SlotDrop.views.States;

  return (
    <main className="page">
      <h1>Workshops</h1>
      <div className="filters">
        <label className="search">
          <span>Search by workshop or studio</span>
          <input
            type="search"
            value={vm.search}
            placeholder="e.g. wheel, Laro"
            onChange={e => vm.setSearch(e.target.value)}
          />
        </label>
        <div className="chips" role="group" aria-label="Category">
          {vm.categories.map(c => (
            <button
              key={c}
              type="button"
              className={c === vm.category ? 'chip chip-on' : 'chip'}
              aria-pressed={c === vm.category}
              onClick={() => vm.setCategory(c)}
            >{c}</button>
          ))}
        </div>
      </div>

      {vm.status === 'loading' && <Loading what="workshops" />}
      {vm.status === 'error' && <ErrorState message={vm.error} onRetry={vm.retry} />}
      {vm.status === 'empty' && (
        <div className="state state-empty">
          <p>No workshops match {vm.searchedFor}.</p>
          <button type="button" className="button button-quiet" onClick={vm.clearFilters}>Clear search</button>
        </div>
      )}
      {vm.status === 'ready' && (
        <ul className="grid">{vm.items.map(item => <WorkshopCard key={item.id} item={item} />)}</ul>
      )}
    </main>
  );
}

SlotDrop.register('Catalog', Catalog);

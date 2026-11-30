// VIEWMODEL layer for the List (Catalog) screen. Owns state, derived values and actions.
// No DOM and no fetch: data comes from the Model, drawing happens in the View.
import { listProducts } from './CatalogModel.js';

export const LOW_SEATS_AT = 2;
export const CATEGORIES = ['all', 'pottery', 'painting'];

// The one computed field: a seat status worked out from stock.
// It is not a column in the table and it is not calculated in the JSX.
export function seatStatus(stock) {
  if (stock <= 0) return { key: 'sold-out', label: 'Sold out' };
  if (stock <= LOW_SEATS_AT) return { key: 'low', label: `Only ${stock} ${stock === 1 ? 'seat' : 'seats'} left` };
  return { key: 'open', label: `${stock} seats open` };
}

// Adds the computed field to a row from the Model.
export function withSeatStatus(row) {
  return { ...row, seatStatus: seatStatus(row.stock) };
}

// The hook the Catalog view consumes.
// status is one of: 'loading' | 'empty' | 'error' | 'ready'.
export function useCatalogViewModel({ initialSearch = '', initialCategory = 'all', onParamsChange } = {}) {
  const [search, setSearch] = React.useState(initialSearch);
  const [category, setCategory] = React.useState(CATEGORIES.includes(initialCategory) ? initialCategory : 'all');
  const [query, setQuery] = React.useState({ search: initialSearch.trim(), category });
  const [status, setStatus] = React.useState('loading');
  const [items, setItems] = React.useState([]);
  const [error, setError] = React.useState('');
  const [attempt, setAttempt] = React.useState(0);
  const latest = React.useRef(0);

  // Wait until typing pauses before asking the database.
  React.useEffect(() => {
    const next = { search: search.trim(), category };
    const timer = setTimeout(() => setQuery(prev =>
      prev.search === next.search && prev.category === next.category ? prev : next), 300);
    return () => clearTimeout(timer);
  }, [search, category]);

  // Run the list request whenever the committed query changes or Retry is pressed.
  React.useEffect(() => {
    const requestNumber = ++latest.current;
    setStatus('loading');
    setError('');
    listProducts({ search: query.search, category: query.category === 'all' ? '' : query.category })
      .then(rows => {
        if (requestNumber !== latest.current) return;   // a newer search already started
        setItems(rows.map(withSeatStatus));
        setStatus(rows.length === 0 ? 'empty' : 'ready');
      })
      .catch(err => {
        if (requestNumber !== latest.current) return;
        setItems([]);
        setError(err.message);
        setStatus('error');
      });
    if (onParamsChange) onParamsChange(query);
  }, [query, attempt]);

  // What the empty state says was searched for.
  const searchedFor = [
    query.search ? `“${query.search}”` : '',
    query.category !== 'all' ? `in ${query.category}` : ''
  ].filter(Boolean).join(' ') || 'all workshops';

  return {
    status, items, error, searchedFor,
    search, category, categories: CATEGORIES,
    setSearch,
    setCategory,
    clearFilters: () => { setSearch(''); setCategory('all'); },
    retry: () => setAttempt(n => n + 1)
  };
}

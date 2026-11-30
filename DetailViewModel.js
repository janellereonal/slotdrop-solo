// VIEWMODEL layer for the Detail screen. Owns state and actions for one workshop session.
// No DOM and no fetch: it asks the Model and reuses the List screen's computed field.
import { getProduct } from './CatalogModel.js';
import { withSeatStatus } from './CatalogViewModel.js';

// status is one of: 'loading' | 'empty' (not found) | 'error' | 'ready'.
export function useDetailViewModel(id) {
  const [status, setStatus] = React.useState('loading');
  const [item, setItem] = React.useState(null);
  const [error, setError] = React.useState('');
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    let current = true;
    setStatus('loading');
    setError('');
    // Ids are positive whole numbers. Anything else cannot match a row, so it is "not found".
    if (!/^[1-9]\d{0,15}$/.test(String(id))) {
      setItem(null);
      setStatus('empty');
      return;
    }
    getProduct(id)
      .then(row => {
        if (!current) return;
        setItem(row ? withSeatStatus(row) : null);
        setStatus(row ? 'ready' : 'empty');
      })
      .catch(err => {
        if (!current) return;
        setError(err.message);
        setStatus('error');
      });
    return () => { current = false; };
  }, [id, attempt]);

  return { status, item, error, requestedId: id, retry: () => setAttempt(n => n + 1) };
}

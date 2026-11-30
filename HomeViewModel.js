// VIEWMODEL layer for the Home screen: the featured sessions and their four states.
import { listFeatured } from './CatalogModel.js';
import { withSeatStatus } from './CatalogViewModel.js';

// status is one of: 'loading' | 'empty' | 'error' | 'ready'.
export function useHomeViewModel() {
  const [status, setStatus] = React.useState('loading');
  const [featured, setFeatured] = React.useState([]);
  const [error, setError] = React.useState('');
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    let current = true;
    setStatus('loading');
    setError('');
    listFeatured()
      .then(rows => {
        if (!current) return;
        setFeatured(rows.map(withSeatStatus));
        setStatus(rows.length === 0 ? 'empty' : 'ready');
      })
      .catch(err => {
        if (!current) return;
        setError(err.message);
        setStatus('error');
      });
    return () => { current = false; };
  }, [attempt]);

  return { status, featured, error, retry: () => setAttempt(n => n + 1) };
}

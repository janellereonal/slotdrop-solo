// VIEWMODEL for navigation. Turns the address bar's #hash into the current screen and its
// parameters, so Back, Refresh and pasted links all land on the right screen.
// Routes:  #/  ·  #/workshops?q=clay&category=pottery  ·  #/workshops/3

export function parseRoute(hash) {
  const [path, queryString = ''] = hash.replace(/^#/, '').split('?');
  const params = new URLSearchParams(queryString);
  const parts = path.split('/').filter(Boolean);
  if (parts[0] === 'workshops' && parts.length === 2) return { screen: 'detail', id: decodeURIComponent(parts[1]) };
  if (parts[0] === 'workshops' && parts.length === 1) {
    return { screen: 'list', search: params.get('q') || '', category: params.get('category') || 'all' };
  }
  if (parts.length === 0) return { screen: 'home' };
  return { screen: 'missing' };
}

export function listHash({ search = '', category = 'all' } = {}) {
  const params = new URLSearchParams();
  if (search) params.set('q', search);
  if (category && category !== 'all') params.set('category', category);
  const qs = params.toString();
  return '#/workshops' + (qs ? '?' + qs : '');
}

export function useAppViewModel() {
  // visit counts real navigations (links, Back, Forward), so the screen restarts from the
  // address bar each time, while the list's own replaceState updates do not restart it.
  const [route, setRoute] = React.useState(() => ({ ...parseRoute(window.location.hash), visit: 0 }));

  React.useEffect(() => {
    const onChange = () => setRoute(prev => ({ ...parseRoute(window.location.hash), visit: prev.visit + 1 }));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return {
    route,
    // Keeps the list's search in the address bar without adding a Back step per keystroke.
    rememberListParams: params => {
      const next = listHash(params);
      if (window.location.hash !== next) window.history.replaceState(null, '', next);
    }
  };
}

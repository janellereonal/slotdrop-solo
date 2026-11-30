// VIEW layer: the page frame. Picks which screen to draw from useAppViewModel's route.
import { useAppViewModel } from './AppViewModel.js';

function NotFoundPage() {
  return (
    <main className="page state state-empty">
      <h1>Page not found</h1>
      <a className="button" href="#/">Go to Home</a>
    </main>
  );
}

function App() {
  const vm = useAppViewModel();
  const { Home, Catalog, Detail } = SlotDrop.views;
  const { route } = vm;

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#/">SlotDrop</a>
        <nav><a href="#/workshops">Workshops</a></nav>
      </header>
      {route.screen === 'home' && <Home />}
      {route.screen === 'list' && (
        // key: every real navigation to the list starts it fresh from the address bar
        <Catalog key={route.visit} route={route} rememberListParams={vm.rememberListParams} />
      )}
      {route.screen === 'detail' && <Detail route={route} />}
      {route.screen === 'missing' && <NotFoundPage />}
    </>
  );
}

// Babel loads each JSX file on its own, so the page waits until every screen has registered.
SlotDrop.whenReady(['States', 'Home', 'Catalog', 'Detail'], () => {
  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
});

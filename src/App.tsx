import { AppStateProvider } from './app/AppState';
import { useRoute } from './app/router';
import LandingPage from './pages/LandingPage';
import PlaceholderPage from './pages/PlaceholderPage';

function RouterView() {
  const route = useRoute();
  switch (route.name) {
    case 'landing':
      return <LandingPage />;
    case 'assessment':
      return (
        <PlaceholderPage
          title="Assessment"
          description="The Quick and Deeper profile screens will appear here."
        />
      );
    case 'review':
      return (
        <PlaceholderPage
          title="Review your profile"
          description="The profile review screen will appear here."
        />
      );
    case 'result':
      return (
        <PlaceholderPage
          title="Your result"
          description="The mapped result screen will appear here."
        />
      );
    case 'atlas':
      return (
        <PlaceholderPage
          title="China Life Atlas"
          description="The public archetype directory will appear here."
        />
      );
    case 'archetype':
      return (
        <PlaceholderPage
          title="Archetype profile"
          description={`The public profile for ${route.id} will appear here.`}
        />
      );
    case 'postcard':
      return (
        <PlaceholderPage
          title="Create a postcard"
          description="The privacy-safe postcard editor will appear here."
        />
      );
    case 'model-card':
      return (
        <PlaceholderPage
          title="Model card"
          description="The model card and data limitations will appear here."
        />
      );
    case 'studio':
      return (
        <PlaceholderPage
          title="Content studio"
          description="The evidence and review workflow will appear here."
        />
      );
    case 'share':
      return (
        <PlaceholderPage
          title="Shared postcard"
          description={`The public postcard for ${route.id} will appear here.`}
        />
      );
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <AppStateProvider>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#/">
          SAME LIFE
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#/atlas">Atlas</a>
          <a href="#/studio">Studio</a>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <RouterView />
      </main>
    </AppStateProvider>
  );
}
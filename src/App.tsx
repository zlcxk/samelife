import { AppStateProvider, useApp } from './app/AppState';
import { useRoute } from './app/router';
import ArchetypePage from './pages/ArchetypePage';
import AssessmentPage from './pages/AssessmentPage';
import AtlasPage from './pages/AtlasPage';
import LandingPage from './pages/LandingPage';
import ModelCardPage from './pages/ModelCardPage';
import PostcardPage from './pages/PostcardPage';
import ResultPage from './pages/ResultPage';
import ReviewPage from './pages/ReviewPage';
import SharedPostcardPage from './pages/SharedPostcardPage';
import StudioPage from './pages/StudioPage';

function RouterView() {
  const route = useRoute();
  switch (route.name) {
    case 'landing':
      return <LandingPage />;
    case 'assessment':
      return <AssessmentPage />;
    case 'review':
      return <ReviewPage />;
    case 'result':
      return <ResultPage />;
    case 'atlas':
      return <AtlasPage />;
    case 'archetype':
      return <ArchetypePage />;
    case 'postcard':
      return <PostcardPage />;
    case 'model-card':
      return <ModelCardPage />;
    case 'studio':
      return <StudioPage />;
    case 'share':
      return <SharedPostcardPage />;
    default:
      return <LandingPage />;
  }
}

function AppShell() {
  const { startAssessment } = useApp();

  return (
    <>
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
        <div className="site-header__inner">
          <a className="brand" href="#/" aria-label="SAME LIFE home">
            <span className="brand__mark" aria-hidden="true">SL</span>
            <span className="brand__wordmark">SAME LIFE</span>
          </a>
          <nav className="site-nav" aria-label="Primary">
            <a href="#/atlas">Explore lives</a>
            <a href="#/model-card">How it works</a>
            <button type="button" className="nav-cta" onClick={startAssessment}>
              Find my match <span aria-hidden="true">↗</span>
            </button>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <RouterView />
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  );
}

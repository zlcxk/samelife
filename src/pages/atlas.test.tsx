import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('Atlas and archetype pages', () => {
  beforeEach(() => {
    window.location.hash = '#/atlas';
  });

  it('lists only published archetypes without social ranking', () => {
    render(<App />);

    expect(screen.getByTestId('atlas')).toBeInTheDocument();
    expect(screen.getByTestId('atlas-card-archetype-factory')).toBeInTheDocument();
    expect(screen.getByTestId('atlas-card-archetype-service')).toBeInTheDocument();
    expect(screen.getByTestId('atlas-card-archetype-rural')).toBeInTheDocument();
    expect(screen.getByText(/not ranked by social status/i)).toBeInTheDocument();
    expect(screen.getByTestId('domain-Rural & Agricultural Life')).toBeInTheDocument();
  });

  it('filters by domain and can clear filters', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Youth & Education' }));
    expect(screen.getByText(/no published profiles match/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Clear filters$/ }));
    expect(screen.getByTestId('atlas-card-archetype-factory')).toBeInTheDocument();
  });

  it('renders a published archetype with evidence and labels', () => {
    window.location.hash = '#/atlas/archetype-factory';
    render(<App />);

    expect(screen.getByTestId('archetype-page')).toBeInTheDocument();
    expect(screen.getByTestId('life-profile')).toHaveTextContent('Definition');
    expect(screen.getByTestId('life-story')).toHaveTextContent('Where Home Is');
    expect(screen.getByTestId('life-story')).toHaveTextContent('Home & Family');
    expect(screen.getByTestId('life-story')).toHaveTextContent('Work & Money');
    expect(screen.getByTestId('life-story')).toHaveTextContent('Everyday Life');
    expect(screen.getByTestId('life-story')).toHaveTextContent('Hopes & Choices');
    expect(screen.getByTestId('persona-persona-mei')).toHaveTextContent('Composite Persona');
    expect(screen.getByTestId('persona-persona-jun')).toHaveTextContent('Illustrative Profile');
    expect(screen.getByTestId('life-card-lc-1')).toHaveTextContent('Research finding');
    expect(screen.getByTestId('evidence-ev-1')).toHaveTextContent('Statistical fact');
    expect(screen.getByTestId('media-media-1')).toHaveTextContent('AI illustration');
    expect(document.title).toContain('Factory Shift Worker Household');
    expect(
      document.querySelector('meta[property="og:title"]')?.getAttribute('content'),
    ).toContain('Factory Shift Worker Household');
  });

  it('renders the service pilot role with truth labels and updated date', () => {
    window.location.hash = '#/atlas/archetype-service';
    render(<App />);

    expect(screen.getByTestId('archetype-page')).toHaveTextContent('County Service Worker');
    expect(screen.getByTestId('persona-persona-lina')).toHaveTextContent('Composite Persona');
    expect(screen.getByTestId('life-card-svc-lc-1')).toHaveTextContent('Illustrative detail');
    expect(screen.getByTestId('evidence-svc-ev-1')).toHaveTextContent('Illustrative detail');
    expect(screen.getByTestId('geographic-context')).toHaveTextContent('Where They Live & Work');
    expect(screen.getByTestId('public-support')).toHaveTextContent('Illustrative scenario');
    expect(screen.getByTestId('public-support-0')).toHaveTextContent('No claim');
    expect(screen.getByText(/last updated 2026-11-30/i)).toBeInTheDocument();
  });

  it('does not expose an unpublished or unknown profile', () => {
    window.location.hash = '#/atlas/unknown';
    render(<App />);
    expect(screen.getByText(/profile not found or not published/i)).toBeInTheDocument();
  });
});
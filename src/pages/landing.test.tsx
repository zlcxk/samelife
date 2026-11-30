import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('landing page', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  it('shows the editorial title, boundary, privacy and one primary action', () => {
    render(<App />);

    expect(screen.getByTestId('landing')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /your life,\s*seen from another side/i }),
    ).toBeInTheDocument();
    expect(screen.queryByTestId('sample-card')).not.toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /find my match/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/how it works/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('boundary-notice')).toHaveTextContent(/not a personal prediction/i);
    expect(screen.getByTestId('privacy-notice')).toHaveTextContent(/no account is required/i);
    expect(screen.getByTestId('method-link')).toHaveAttribute('href', '#/model-card');
    const primaryActions = screen
      .getAllByRole('button')
      .filter((button) => button.dataset.primary === 'true');
    expect(primaryActions).toHaveLength(1);
  });

  it('starts the assessment from the primary action', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByTestId('start-assessment'));
    expect(screen.getByTestId('assessment')).toBeInTheDocument();
  });

  it('opens the Atlas from the secondary action', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByTestId('browse-atlas'));
    expect(screen.getByTestId('atlas')).toBeInTheDocument();
  });
});
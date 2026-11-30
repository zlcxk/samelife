import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('content studio page', () => {
  beforeEach(() => {
    window.location.hash = '#/studio';
  });

  it('shows sources, records, funnel and quality sections', () => {
    render(<App />);

    expect(screen.getByTestId('studio')).toBeInTheDocument();
    expect(screen.getByTestId('studio-sources')).toHaveTextContent('Synthetic statistical yearbook');
    expect(screen.getByTestId('studio-records')).toHaveTextContent('Published');
    expect(screen.getByTestId('studio-funnel')).toHaveTextContent('Referral visit');
    expect(screen.getByTestId('studio-quality')).toHaveTextContent('Result misunderstanding rate');
    expect(screen.getByTestId('research-export')).toHaveTextContent('Research session export');
    expect(screen.getByTestId('download-research')).toBeInTheDocument();
  });

  it('queues review tasks after a source update check', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId('studio-check-source'));
    expect(screen.getByRole('status')).toHaveTextContent(/queued review tasks/i);
    expect(screen.getByText(/source-nbs-2024 → content-archetype-factory/i)).toBeInTheDocument();
  });
});
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

async function choose(user: ReturnType<typeof userEvent.setup>, value: string) {
  await user.click(screen.getByTestId(`option-${value}`));
  await user.click(screen.getByTestId('continue'));
}

async function enterNumber(user: ReturnType<typeof userEvent.setup>, id: string, value: string) {
  await user.type(screen.getByTestId(`question-${id}`), value);
  await user.click(screen.getByTestId('continue'));
}

async function completeToPostcard(user: ReturnType<typeof userEvent.setup>) {
  window.location.hash = '#/assessment';
  render(<App />);

  await choose(user, 'urban');
  await enterNumber(user, 'household_size', '3');
  await enterNumber(user, 'earners', '2');
  await choose(user, '50_75k');
  await choose(user, 'variable');
  await choose(user, 'employed_full_time');
  await choose(user, 'manufacturing');
  await choose(user, 'rent');
  await choose(user, 'heavy');
  await choose(user, 'high_school');
  await choose(user, 'mid_career');
  await choose(user, 'employer_partial');
  await user.click(screen.getByTestId('decline-deeper'));
  await user.click(screen.getByTestId('confirm-result'));
  await user.click(screen.getByTestId('create-postcard'));
}

describe('postcard page', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
    Object.defineProperty(navigator, 'share', {
      value: vi.fn().mockResolvedValue(undefined),
      configurable: true,
    });
    Object.defineProperty(URL, 'createObjectURL', {
      value: vi.fn(() => 'blob:postcard'),
      configurable: true,
    });
    Object.defineProperty(URL, 'revokeObjectURL', {
      value: vi.fn(),
      configurable: true,
    });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
  });

  it('shows a preview with sensitive fields hidden by default', async () => {
    const user = userEvent.setup();
    await completeToPostcard(user);

    expect(screen.getByTestId('postcard')).toBeInTheDocument();
    expect(screen.getByTestId('postcard-front')).toHaveTextContent('Factory Shift Worker Household');
    expect(screen.getByTestId('postcard-back')).toHaveTextContent('Three traits');
    expect(screen.queryByTestId('postcard-income')).not.toBeInTheDocument();
    expect(screen.queryByTestId('postcard-assets')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('toggle-income'));
    expect(screen.getByTestId('postcard-income')).toBeInTheDocument();
  });

  it('copies a share link without raw answers', async () => {
    const user = userEvent.setup();
    await completeToPostcard(user);

    await user.click(screen.getByTestId('copy-link'));
    const copied = await navigator.clipboard.readText();
    expect(copied).toContain('#/share/archetype-factory');
    expect(copied).not.toContain('50_75k');
    expect(copied).not.toContain('manufacturing');
    expect(screen.getByTestId('postcard-message')).toHaveTextContent(/copied/i);
  });

  it('confirms before a public share action', async () => {
    const user = userEvent.setup();
    await completeToPostcard(user);

    await user.click(screen.getByTestId('share-card'));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAccessibleName('Share this postcard?');
    expect(within(dialog).getByTestId('confirm-share-summary')).toHaveTextContent(
      'Final card: Factory Shift Worker Household',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Share card' }));
    expect(navigator.share).toHaveBeenCalledOnce();
  });

  it('downloads the card', async () => {
    const user = userEvent.setup();
    await completeToPostcard(user);

    await user.click(screen.getByTestId('download-card'));
    expect(URL.createObjectURL).toHaveBeenCalledOnce();
    expect(HTMLAnchorElement.prototype.click).toHaveBeenCalled();
    expect(screen.getByTestId('postcard-message')).toHaveTextContent(/downloaded/i);
  });

  it('renders a shared card without editing controls', () => {
    window.location.hash = '#/share/archetype-factory';
    render(<App />);

    expect(screen.getByTestId('shared-postcard')).toBeInTheDocument();
    expect(screen.getByText('Factory Shift Worker Household')).toBeInTheDocument();
    expect(screen.queryByTestId('toggle-income')).not.toBeInTheDocument();
  });

  it('rejects an unknown shared card', () => {
    window.location.hash = '#/share/unknown';
    render(<App />);
    expect(screen.getByText(/this shared card is not available/i)).toBeInTheDocument();
  });
});
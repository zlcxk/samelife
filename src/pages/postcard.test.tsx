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
  await choose(user, 'west');
  await choose(user, '35_44');
  await enterNumber(user, 'household_size', '3');
  await choose(user, 'couple_children');
  await choose(user, '50_75k');
  await choose(user, 'variable');
  await choose(user, 'employed_full_time');
  await choose(user, 'manufacturing');
  await choose(user, 'rent');
  await choose(user, 'heavy');
  await choose(user, 'high_school');
  await user.click(screen.getByTestId('decline-deeper'));
  await user.click(screen.getByTestId('confirm-result'));
  await user.click(screen.getByTestId('create-postcard'));
}

describe('postcard page', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockResolvedValue(undefined), readText: vi.fn().mockResolvedValue('') },
      configurable: true,
    });
    Object.defineProperty(navigator, 'share', {
      value: vi.fn().mockResolvedValue(undefined),
      configurable: true,
    });
  });

  it('renders the front and back with the role image and default modules', async () => {
    const user = userEvent.setup();
    await completeToPostcard(user);

    const front = screen.getByTestId('postcard-front');
    const back = screen.getByTestId('postcard-back');
    expect(front).toHaveTextContent(/SAME LIFE/);
    expect(front).toHaveTextContent(/in China/);
    expect(front).toHaveTextContent(/CHINA/);
    expect(within(front).getByRole('img').getAttribute('alt')).toMatch(/illustrative industrial/i);
    expect(back).toHaveTextContent('A Life Around the Factory');
    expect(back).toHaveTextContent('工厂轮班工人家庭');
    expect(screen.getByTestId('postcard-module-work')).toBeInTheDocument();
    expect(screen.getByTestId('postcard-module-home')).toBeInTheDocument();
    expect(screen.getByTestId('postcard-module-family')).toBeInTheDocument();
    expect(screen.queryByTestId('postcard-module-publicSupport')).not.toBeInTheDocument();
    expect(screen.queryByTestId('postcard-income')).not.toBeInTheDocument();
    expect(screen.queryByTestId('toggle-income')).not.toBeInTheDocument();
  });

  it('updates the back preview immediately when modules change', async () => {
    const user = userEvent.setup();
    await completeToPostcard(user);

    await user.click(screen.getByTestId('module-family'));
    expect(screen.queryByTestId('postcard-module-family')).not.toBeInTheDocument();

    await user.click(screen.getByTestId('module-publicSupport'));
    expect(screen.getByTestId('postcard-module-publicSupport')).toBeInTheDocument();
    expect(screen.queryByText(/income band:/i)).not.toBeInTheDocument();
  });

  it('copies a share link with modules and no raw answers', async () => {
    const user = userEvent.setup();
    await completeToPostcard(user);

    await user.click(screen.getByTestId('module-family'));
    await user.click(screen.getByTestId('module-publicSupport'));
    await user.click(screen.getByTestId('copy-link'));
    const copied = decodeURIComponent(await navigator.clipboard.readText());
    expect(copied).toContain('#/share/archetype-factory');
    expect(copied).toContain('modules=work,home,publicSupport');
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
      'A Life Around the Factory',
    );
    await user.click(within(dialog).getByRole('button', { name: 'Share card' }));
    expect(navigator.share).toHaveBeenCalledOnce();
  });

  it('restores the selected modules on the shared page', () => {
    window.location.hash = '#/share/archetype-factory?modules=work,publicSupport';
    render(<App />);

    expect(screen.getByTestId('shared-postcard')).toBeInTheDocument();
    expect(screen.getByTestId('postcard-module-work')).toBeInTheDocument();
    expect(screen.getByTestId('postcard-module-publicSupport')).toBeInTheDocument();
    expect(screen.queryByTestId('postcard-module-home')).not.toBeInTheDocument();
    expect(screen.queryByTestId('module-work')).not.toBeInTheDocument();
  });

  it('ignores unknown module ids in a shared link', () => {
    window.location.hash = '#/share/archetype-factory?modules=work,unknown';
    render(<App />);

    expect(screen.getByTestId('shared-postcard')).toBeInTheDocument();
    expect(screen.getByTestId('postcard-module-work')).toBeInTheDocument();
    expect(screen.queryByText('unknown')).not.toBeInTheDocument();
  });

  it('rejects an unknown shared card', () => {
    window.location.hash = '#/share/unknown';
    render(<App />);
    expect(screen.getByText(/this shared card is not available/i)).toBeInTheDocument();
  });
});
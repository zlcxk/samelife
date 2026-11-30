import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

async function choose(user: ReturnType<typeof userEvent.setup>, value: string) {
  await user.click(screen.getByTestId(`option-${value}`));
  await user.click(screen.getByTestId('continue'));
}

async function enterNumber(
  user: ReturnType<typeof userEvent.setup>,
  id: string,
  value: string,
) {
  await user.type(screen.getByTestId(`question-${id}`), value);
  await user.click(screen.getByTestId('continue'));
}

describe('assessment UI', () => {
  beforeEach(() => {
    window.location.hash = '#/assessment';
  });

  it('moves through Quick Profile and reaches review', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('assessment')).toBeInTheDocument();
    expect(screen.getByText('Step 1 of 12')).toBeInTheDocument();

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

    expect(screen.getByTestId('deeper-prompt')).toBeInTheDocument();
    await user.click(screen.getByTestId('decline-deeper'));

    expect(screen.getByTestId('review')).toBeInTheDocument();
    expect(screen.getByTestId('review-coverage')).toHaveTextContent('Complete');
  });

  it('supports Skip on an optional question', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByTestId('skip')).toBeInTheDocument();
    await user.click(screen.getByTestId('skip'));
    expect(screen.getByText('Step 2 of 12')).toBeInTheDocument();
  });

  it('distinguishes Skip from Prefer not to say', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByTestId('skip'));
    await user.click(screen.getByTestId('skip'));
    await user.click(screen.getByTestId('skip'));
    expect(screen.getByTestId('decline')).toBeInTheDocument();
    await user.click(screen.getByTestId('decline'));
    expect(screen.getByText('Step 5 of 12')).toBeInTheDocument();
  });

  it('recomputes coverage when an answer is edited in review', async () => {
    const user = userEvent.setup();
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

    await user.selectOptions(screen.getByTestId('review-household_income'), '');
    expect(screen.getByTestId('review-coverage')).toHaveTextContent('Partial');
  });
});
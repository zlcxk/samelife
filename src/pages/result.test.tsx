import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

async function choose(user: ReturnType<typeof userEvent.setup>, value: string) {
  await user.click(screen.getByTestId(`option-${value}`));
  await user.click(screen.getByTestId('continue'));
}

async function enterNumber(user: ReturnType<typeof userEvent.setup>, id: string, value: string) {
  await user.type(screen.getByTestId(`question-${id}`), value);
  await user.click(screen.getByTestId('continue'));
}

async function completeToResult(user: ReturnType<typeof userEvent.setup>) {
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
}

describe('result page', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('shows the primary match with separated confidence fields', async () => {
    const user = userEvent.setup();
    await completeToResult(user);

    expect(screen.getByTestId('result')).toBeInTheDocument();
    expect(screen.getByTestId('primary-match')).toHaveTextContent('Factory Shift Worker Household');
    expect(screen.getByTestId('exploratory-match')).toHaveTextContent('Exploratory match');
    expect(screen.queryByText(/strong basis|high confidence/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('coverage')).toHaveTextContent('Complete');
    expect(screen.getByTestId('why-match')).toHaveTextContent(/comparable/i);
    expect(screen.getByTestId('material-differences')).toBeInTheDocument();
    expect(screen.getByTestId('role-preview')).toBeInTheDocument();
    expect(screen.queryByText(/\d+%/)).not.toBeInTheDocument();
    expect(screen.getByTestId('similar-dimensions')).toHaveTextContent(
      'Income and household economy',
    );
    expect(screen.getByTestId('non-comparable-dimensions')).toHaveTextContent(
      'Geography and mobility',
    );
    expect(screen.getByTestId('create-postcard')).toBeInTheDocument();
  });

  it('queues lightweight feedback', async () => {
    const user = userEvent.setup();
    await completeToResult(user);

    await user.click(screen.getByTestId('feedback-accurate'));
    expect(screen.getByRole('status')).toHaveTextContent(/feedback is queued/i);
  });

  it('requires consent before saving and supports deletion', async () => {
    const user = userEvent.setup();
    await completeToResult(user);

    expect(screen.queryByTestId('save-result')).not.toBeInTheDocument();
    await user.click(screen.getByTestId('grant-consent'));
    expect(screen.getByTestId('save-result')).toBeInTheDocument();

    await user.click(screen.getByTestId('save-result'));
    expect(screen.getByRole('status')).toHaveTextContent(/saved for this browser/i);

    await user.click(screen.getByTestId('delete-saved'));
    expect(screen.getByRole('status')).toHaveTextContent(/deleted/i);
  });

  it('renders the model card with limitations and synthetic labels', () => {
    window.location.hash = '#/model-card';
    render(<App />);

    expect(screen.getByTestId('model-card')).toBeInTheDocument();
    expect(screen.getByText(/synthetic fixture data/i)).toBeInTheDocument();
    expect(screen.getByText(/not a real population model/i)).toBeInTheDocument();
  });
});
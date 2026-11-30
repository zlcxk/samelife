import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Button,
  ConfirmDialog,
  ErrorState,
  Field,
  LoadingState,
  ProgressBar,
  StepShell,
} from './interaction';

describe('interaction primitives', () => {
  it('marks exactly one primary action in a step', () => {
    render(
      <StepShell
        title="A question"
        progress={<ProgressBar current={2} total={5} />}
        actions={
          <>
            <Button variant="secondary">Back</Button>
            <Button>Continue</Button>
          </>
        }
      >
        <p>Question body</p>
      </StepShell>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'A question' })).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2');
    expect(screen.getAllByRole('button').filter((button) => button.dataset.primary === 'true')).toHaveLength(1);
  });

  it('associates field hints and errors with the input', () => {
    render(
      <Field label="Household size" hint="People in your home" error="Enter a number">
        {({ inputId, describedBy }) => (
          <input id={inputId} aria-describedby={describedBy} />
        )}
      </Field>,
    );

    const input = screen.getByLabelText('Household size');
    expect(input).toHaveAccessibleDescription(/people in your home/i);
    expect(input).toHaveAccessibleDescription(/enter a number/i);
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a number');
  });

  it('shows the final effect before confirming a public action', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onCancel = vi.fn();

    render(
      <ConfirmDialog
        open
        title="Share this postcard?"
        description="This will make the card visible to anyone with the link."
        confirmLabel="Share card"
        onConfirm={onConfirm}
        onCancel={onCancel}
      >
        <p>Final card: Factory Shift Worker Household</p>
      </ConfirmDialog>,
    );

    expect(screen.getByRole('dialog')).toHaveAccessibleName('Share this postcard?');
    expect(screen.getByText(/final card: factory shift worker household/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Share card' })).toHaveFocus();

    await user.click(screen.getByRole('button', { name: 'Share card' }));
    expect(onConfirm).toHaveBeenCalledOnce();

    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalledOnce();
  });

  it('offers a next action in error and loading states', () => {
    const onAction = vi.fn();
    render(
      <>
        <ErrorState
          title="Could not build the result"
          description="A required field is missing."
          actionLabel="Review answers"
          onAction={onAction}
        />
        <LoadingState label="Building your result" />
      </>,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Could not build the result');
    expect(screen.getByRole('button', { name: 'Review answers' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Building your result');
  });

  it('keeps keyboard focus order predictable', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Button>First</Button>
        <Button variant="secondary">Second</Button>
      </>,
    );

    await user.tab();
    expect(screen.getByRole('button', { name: 'First' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Second' })).toHaveFocus();
  });
});
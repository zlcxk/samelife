import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App shell', () => {
  it('renders the product name', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /same life home/i })).toBeInTheDocument();
  });
});
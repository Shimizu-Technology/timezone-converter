import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

vi.hoisted(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

import App from './App';

describe('App footer contact link', () => {
  it('renders an accessible support email link in the footer', () => {
    render(<App />);
    const link = screen.getByRole('link', { name: /support@shimizu-technology\.com/i });
    expect(link).toBeTruthy();
    expect(link.getAttribute('href')).toBe('mailto:support@shimizu-technology.com');
  });
});

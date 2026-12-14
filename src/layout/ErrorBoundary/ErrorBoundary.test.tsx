import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ErrorBoundary } from './ErrorBoundary';

function Crash(): never {
  throw new Error('boom');
}

describe('ErrorBoundary', () => {
  const textError = 'Something went wrong.';

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the fallback and logs the error when a child throws', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <ErrorBoundary title={textError}>
        <Crash />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(textError);
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(consoleError).toHaveBeenCalledWith(
      'ErrorBoundary caught an error',
      expect.objectContaining({ name: 'Error', message: 'boom' }),
    );
  });
});

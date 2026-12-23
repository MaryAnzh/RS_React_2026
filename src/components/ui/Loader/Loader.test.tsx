import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Loader } from './Loader';
import { DOTS_COUNT } from './constants';

describe('Loader', () => {
  it('renders the spinner dots', () => {
    const { container } = render(<Loader />);

    expect(container.querySelectorAll('span')).toHaveLength(DOTS_COUNT);
  });
});

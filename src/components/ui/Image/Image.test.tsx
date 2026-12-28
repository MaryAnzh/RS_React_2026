import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Image } from './Image';

const SRC = 'https://example.com/avatar.png';
const ALT = 'Rick Sanchez';

describe('Image', () => {
  it('keeps the image hidden until it has loaded', () => {
    render(<Image src={SRC} alt={ALT} />);

    expect(screen.getByAltText(ALT)).not.toBeVisible();
  });

  it('shows the image after it has loaded', () => {
    render(<Image src={SRC} alt={ALT} />);

    fireEvent.load(screen.getByAltText(ALT));

    expect(screen.getByAltText(ALT)).toBeVisible();
  });

  it('replaces the image with the fallback icon on error', () => {
    const { container } = render(<Image src={SRC} alt={ALT} />);

    fireEvent.error(screen.getByAltText(ALT));

    expect(screen.queryByAltText(ALT)).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});

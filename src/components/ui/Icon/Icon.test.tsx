import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Icon } from './Icon';

describe('Icon', () => {
  it('renders an svg for the chosen icon', () => {
    const { container } = render(<Icon iconName="logo" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('sets width and height from size', () => {
    const { container } = render(<Icon iconName="logo" size={24} />);
    expect(container.querySelector('svg')).toHaveStyle({
      width: '24px',
      height: '24px',
    });
  });

  it('sets only width when width is passed together with size', () => {
    const { container } = render(<Icon iconName="logo" size={24} width={100} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveStyle({ width: '100px' });
    expect(svg).not.toHaveStyle({ height: '24px' });
  });

  it('rotates the icon', () => {
    const { container } = render(<Icon iconName="logo" rotate={90} />);
    expect(container.querySelector('svg')).toHaveStyle({
      transform: 'rotate(90deg)',
    });
  });
});

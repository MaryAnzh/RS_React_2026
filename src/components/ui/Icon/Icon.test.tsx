import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { Icon } from './Icon';

const svgSources = import.meta.glob<string>('../../../assets/svg/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('svg assets', () => {
  it('finds svg files', () => {
    expect(Object.keys(svgSources).length).toBeGreaterThan(0);
  });

  it.each(Object.entries(svgSources))('%s uses currentColor', (_path, source) => {
    const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
    const strokes = Array.from(doc.querySelectorAll('[stroke]'))
      .map((el) => el.getAttribute('stroke'))
      .filter((value) => value !== 'none');
    expect(strokes.length).toBeGreaterThan(0);
    expect(strokes.every((value) => value === 'currentColor')).toBe(true);
  });
});

describe('Icon', () => {
  it('renders an svg for the chosen icon', () => {
    const { container } = render(<Icon iconName="logo" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('sets width and height from size', () => {
    const { container } = render(<Icon iconName="logo" size={24} />);
    expect(container.querySelector('span')).toHaveStyle({
      width: '24px',
      height: '24px',
    });
  });

  it('sets only width when width is passed together with size', () => {
    const { container } = render(<Icon iconName="logo" size={24} width={100} />);
    const svg = container.querySelector('span');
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

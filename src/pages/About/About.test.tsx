import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutPage } from './About';
import { LINK_TO_RS } from './constants';

describe('AboutPage', () => {
  it('shows the author name and location', () => {
    render(<AboutPage />);

    expect(
      screen.getByRole('heading', { level: 3, name: 'Maryia Vashchayeva' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Minsk, Belarus')).toBeInTheDocument();
  });

  it('links to the RS School React course in a new tab', () => {
    render(<AboutPage />);

    const link = screen.getByRole('link', { name: LINK_TO_RS });
    expect(link).toHaveAttribute('href', 'https://rs.school/ru/courses/reactjs');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});

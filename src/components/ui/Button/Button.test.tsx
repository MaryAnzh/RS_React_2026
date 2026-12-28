import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { SM } from '~constants';
import { Button } from './Button';
import { BUTTON_SIZES } from './constants';

describe('Button', () => {
  const text = 'Hello';

  it('renders the text passed in `text`', () => {
    render(<Button text={text} />);
    expect(screen.getByRole('button', { name: text })).toBeInTheDocument();
  });

  it('renders an icon when `iconName` is passed', () => {
    render(<Button iconName="logo" />);
    expect(screen.getByRole('button').querySelector('svg')).toBeInTheDocument();
  });

  it('applies the height of the chosen size', () => {
    render(<Button text={text} size={SM} />);
    expect(screen.getByRole('button')).toHaveStyle({
      height: BUTTON_SIZES[SM].height,
    });
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button text={text} onClick={onClick} />);
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(<Button text="Click me" disabled onClick={onClick} />);
    expect(screen.getByRole('button')).toBeDisabled();
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });
});

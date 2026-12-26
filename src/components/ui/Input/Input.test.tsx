import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect } from 'vitest';

import { Input } from './Input';
import type { InputProps } from './types';

const renderInput = (overrides: Partial<InputProps> = {}) => {
  const props: InputProps = {
    id: 'city',
    label: 'City',
    value: '',
    onChange: vi.fn(),
    ...overrides,
  };
  render(<Input {...props} />);
  return props;
};

describe('Input', () => {
  it('shows the value passed by the parent', () => {
    renderInput({ value: 'Berlin' });
    expect(screen.getByLabelText('City')).toHaveValue('Berlin');
  });

  it('reports typed text through onChange', async () => {
    const user = userEvent.setup();
    const { onChange } = renderInput();
    await user.type(screen.getByLabelText('City'), 'a');
    expect(onChange).toHaveBeenCalledWith('a');
  });

  it('keeps the value controlled by the parent', async () => {
    const user = userEvent.setup();
    renderInput({ value: 'Berlin' });
    await user.type(screen.getByLabelText('City'), 'x');
    expect(screen.getByLabelText('City')).toHaveValue('Berlin');
  });

  it('links the error through aria-describedby', () => {
    renderInput({ error: 'City is required' });
    const input = screen.getByLabelText('City');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('City is required');
  });

  it('has no error description without an error', () => {
    renderInput();
    const input = screen.getByLabelText('City');
    expect(input).toHaveAttribute('aria-invalid', 'false');
    expect(input).not.toHaveAccessibleDescription();
  });
});

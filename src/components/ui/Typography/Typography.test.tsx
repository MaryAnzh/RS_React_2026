import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect } from 'vitest';
import { Typography } from './Typography';

const getFirstLetterRules = (element: HTMLElement): CSSStyleRule[] => {
  const selectors = Array.from(element.classList, (cls) => `.${cls}::first-letter`);
  return Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules))
    .filter((rule): rule is CSSStyleRule => 'selectorText' in rule)
    .filter((rule) => selectors.includes(rule.selectorText));
};

describe('Typography', () => {
  it('renders children as a paragraph by default', () => {
    render(<Typography>Hello</Typography>);
    expect(screen.getByText('Hello').tagName).toBe('P');
  });

  it('renders the element passed in `as`', () => {
    render(<Typography as="h1">Title</Typography>);
    expect(screen.getByRole('heading', { level: 1, name: 'Title' })).toBeInTheDocument();
  });

  it('applies the size of the chosen view', () => {
    render(<Typography view="heading-md">Title</Typography>);
    expect(screen.getByText('Title')).toHaveStyle({
      fontSize: '32px',
      lineHeight: '38px',
      fontWeight: '700',
    });
  });

  it('uses the light weight when isRegular is set', () => {
    render(<Typography isRegular>Text</Typography>);
    expect(screen.getByText('Text')).toHaveStyle({ fontWeight: '300' });
  });

  it('capitalizes the first letter by default', () => {
    render(<Typography>hello</Typography>);
    const rules = getFirstLetterRules(screen.getByText('hello'));
    expect(rules).toHaveLength(1);
    expect(rules[0].style.getPropertyValue('text-transform')).toBe('uppercase');
  });

  it('does not capitalize the first letter when withoutUppercase is set', () => {
    render(<Typography withoutUppercase>hello</Typography>);
    expect(getFirstLetterRules(screen.getByText('hello'))).toHaveLength(0);
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Typography onClick={onClick}>Click me</Typography>);
    await user.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

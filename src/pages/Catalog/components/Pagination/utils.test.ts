import { describe, expect, it } from 'vitest';
import { getPaginationItems } from './utils';

describe('getPaginationItems', () => {
  it('shows only an ellipsis when there are no pages', () => {
    expect(getPaginationItems(1, 0)).toEqual(['ellipsis']);
  });

  it('shows a single page without ellipsis', () => {
    expect(getPaginationItems(1, 1)).toEqual([1]);
  });

  it('shows every page when there are 7 or fewer', () => {
    expect(getPaginationItems(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('shows an ellipsis before the last page when there are 8 pages', () => {
    expect(getPaginationItems(1, 8)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 8]);
  });

  it('shows an ellipsis after the first page when the last page is active among 8', () => {
    expect(getPaginationItems(8, 8)).toEqual([1, 'ellipsis', 4, 5, 6, 7, 8]);
  });

  it('keeps the start window for pages 1 to 5', () => {
    expect(getPaginationItems(5, 42)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 42]);
  });

  it('shows ellipses on both sides for a middle page', () => {
    expect(getPaginationItems(20, 42)).toEqual([1, 'ellipsis', 19, 20, 21, 'ellipsis', 42]);
  });

  it('keeps the end window for the last pages', () => {
    expect(getPaginationItems(42, 42)).toEqual([1, 'ellipsis', 38, 39, 40, 41, 42]);
  });
});

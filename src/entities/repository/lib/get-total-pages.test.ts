import { describe, expect, it } from 'vitest';
import { getTotalPages } from './get-total-pages';

describe('getTotalPages', () => {
  it('returns zero when there are no results', () => {
    expect(getTotalPages(0)).toBe(0);
  });

  it('returns one page when results fit on one page', () => {
    expect(getTotalPages(10)).toBe(1);
    expect(getTotalPages(20)).toBe(1);
    expect(getTotalPages(30)).toBe(2);
  });

  it('rounds up when results exceed a full page', () => {
    expect(getTotalPages(31)).toBe(2);
  });

  it('limits the number of pages to 1000 results', () => {
    expect(getTotalPages(1000)).toBe(50);
    expect(getTotalPages(5000)).toBe(50);
  });
});

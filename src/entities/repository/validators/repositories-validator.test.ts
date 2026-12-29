import { describe, expect, it } from 'vitest';
import { isRepositoriesResponse } from './repositories-validator';
import { validRepositoriesResponse } from './repositories-response.fixture';

describe('isRepositoriesResponse', () => {
  it('returns true for a valid response', () => {
    expect(isRepositoriesResponse(validRepositoriesResponse)).toBe(true);
  });

  it('returns true for an empty items array', () => {
    expect(isRepositoriesResponse({ ...validRepositoriesResponse, items: [] })).toBe(true);
  });

  it('returns false for invalid total_count', () => {
    expect(
      isRepositoriesResponse({
        ...validRepositoriesResponse,
        total_count: '1',
      }),
    ).toBe(false);
  });

  it('returns false for invalid incomplete_results', () => {
    expect(
      isRepositoriesResponse({
        ...validRepositoriesResponse,
        incomplete_results: 'false',
      }),
    ).toBe(false);
  });

  it('returns false for invalid repository items', () => {
    expect(
      isRepositoriesResponse({
        ...validRepositoriesResponse,
        items: [{ ...validRepositoriesResponse.items[0], id: 'invalid' }],
      }),
    ).toBe(false);
  });

  it('returns false for null', () => {
    expect(isRepositoriesResponse(null)).toBe(false);
  });
});

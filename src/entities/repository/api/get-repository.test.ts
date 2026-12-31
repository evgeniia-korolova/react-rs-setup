import { describe, expect, it, vi, afterEach } from 'vitest';
import { mapRepository } from '../mappers/repository-mapper';
import { getRepository } from './get-repository';
import { validRepositoriesResponse } from '../validators/repositories-response.fixture';
import { fetchData } from '../../../shared/api/fetch-data';

vi.mock('../../../shared/api/fetch-data', () => ({
  fetchData: vi.fn(),
}));

vi.mock('../mappers/repository-mapper', () => ({
  mapRepository: vi.fn(),
}));

describe('getRepository', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('fetches repository details from GitHub API', async () => {
    vi.mocked(fetchData).mockResolvedValue(validRepositoriesResponse.items[0]);

    await getRepository('facebook', 'react');

    expect(fetchData).toHaveBeenCalledWith('https://api.github.com/repos/facebook/react');
  });

  it('returns mapped repository details', async () => {
    const dto = validRepositoriesResponse.items[0];
    const repository = { id: dto.id, name: dto.name };

    vi.mocked(fetchData).mockResolvedValue(dto);
    vi.mocked(mapRepository).mockReturnValue(repository as never);

    const result = await getRepository('facebook', 'react');

    expect(result).toBe(repository);
    expect(mapRepository).toHaveBeenCalledWith(dto);
  });

  it('throws when the API response is invalid', async () => {
    vi.mocked(fetchData).mockResolvedValue({ invalid: true });

    await expect(getRepository('facebook', 'react')).rejects.toThrow(
      'Invalid GitHub repository response',
    );

    expect(mapRepository).not.toHaveBeenCalled();
  });

  it('propagates HTTP errors', async () => {
    vi.mocked(fetchData).mockRejectedValue(new Error('HTTP error! Status: 404'));

    await expect(getRepository('facebook', 'react')).rejects.toThrow('HTTP error! Status: 404');
  });
});

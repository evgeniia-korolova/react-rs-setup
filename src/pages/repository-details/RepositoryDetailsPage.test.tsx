import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Repository } from '../../entities/repository/model/repository';
import { useRepository } from '../../entities/repository/api/use-repository';
import RepositoryDetailsPage from './RepositoryDetailsPage';

vi.mock('../../entities/repository/api/use-repository', () => ({
  useRepository: vi.fn(),
}));

const mockRepository = {
  id: 1,
  name: 'react',
  fullName: 'facebook/react',
  description: 'A JavaScript library',
  htmlUrl: 'https://github.com/facebook/react',
  owner: {
    id: 2,
    login: 'facebook',
    avatarUrl: 'https://avatars.githubusercontent.com/u/69631',
    htmlUrl: 'https://github.com/facebook',
    type: 'Organization',
  },
  language: 'JavaScript',
  stargazersCount: 250000,
  forksCount: 50000,
  openIssuesCount: 1000,
  watchersCount: 7000,
  topics: ['react'],
  createdAt: '2013-05-24T16:15:54Z',
  updatedAt: '2026-12-31T10:00:00Z',
  visibility: 'public',
} satisfies Repository;

const refetch = vi.fn();

function mockRepositoryQuery(overrides: Partial<ReturnType<typeof useRepository>> = {}) {
  vi.mocked(useRepository).mockReturnValue({
    data: mockRepository,
    isLoading: false,
    isError: false,
    error: null,
    refetch,
    ...overrides,
  } as ReturnType<typeof useRepository>);
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/repositories/facebook/react']}>
      <Routes>
        <Route path="/repositories/:owner/:repo" element={<RepositoryDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  mockRepositoryQuery();
});

describe('RepositoryDetailsPage loading state', () => {
  it('displays a loader while fetching repository details', () => {
    mockRepositoryQuery({ data: undefined, isLoading: true });

    renderPage();

    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });
});

describe('RepositoryDetailsPage error state', () => {
  it('displays an error message and retries the request', () => {
    mockRepositoryQuery({
      data: undefined,
      isError: true,
      error: new Error('Failed to load repository'),
    });

    renderPage();

    expect(screen.getByText('Failed to load repository')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(refetch).toHaveBeenCalledOnce();
  });
});

describe('RepositoryDetailsPage success state', () => {
  it('fetches the repository using route params and displays its details', () => {
    renderPage();

    expect(useRepository).toHaveBeenCalledWith('facebook', 'react');
    expect(screen.getByRole('heading', { name: 'facebook/react' })).toBeInTheDocument();
    expect(screen.getByText('A JavaScript library')).toBeInTheDocument();
  });
});

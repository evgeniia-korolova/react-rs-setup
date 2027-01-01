import { render, screen } from '@testing-library/react';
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

const refresh = vi.fn();

function mockRepositoryQuery(overrides: Partial<ReturnType<typeof useRepository>> = {}) {
  vi.mocked(useRepository).mockReturnValue({
    data: mockRepository,
    isLoading: false,
    isError: false,
    error: null,
    refresh,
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
  it('displays an error message', () => {
    mockRepositoryQuery({
      data: undefined,
      isError: true,
      error: new Error('Failed to load repository'),
    });

    renderPage();

    expect(screen.getByText('Failed to load repository')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });
});

describe('RepositoryDetailsPage success state', () => {
  it('fetches the repository using route params and displays its details', () => {
    renderPage();

    expect(useRepository).toHaveBeenCalledWith('facebook', 'react');
    expect(screen.getByRole('heading', { name: 'facebook/react' })).toBeInTheDocument();
    expect(screen.getByText('A JavaScript library')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeInTheDocument();
  });
});

describe('RepositoryDetailsPage empty state', () => {
  it('renders nothing when repository data is unavailable', () => {
    mockRepositoryQuery({ data: undefined });

    const { container } = renderPage();

    expect(container).toBeEmptyDOMElement();
  });

  it('uses empty strings when route params are missing', () => {
    render(
      <MemoryRouter initialEntries={['/repositories']}>
        <Routes>
          <Route path="/repositories" element={<RepositoryDetailsPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(useRepository).toHaveBeenCalledWith('', '');
  });
});

describe('RepositoryDetailsPage request status states', () => {
  it('displays a connection message when the request is paused', () => {
    mockRepositoryQuery({
      data: undefined,
      isPaused: true,
    });

    renderPage();

    expect(screen.getByRole('alert')).toHaveTextContent('Please check your internet connection.');
  });
});

describe('RepositoryDetailsPage refresh', () => {
  it('disables the refresh button while fetching repository details', () => {
    mockRepositoryQuery({ isFetching: true });

    renderPage();

    const refreshButton = screen.getByRole('button', { name: 'Refresh' });

    expect(refreshButton).toBeDisabled();
    expect(refreshButton).toHaveAttribute('aria-busy', 'true');
  });
});

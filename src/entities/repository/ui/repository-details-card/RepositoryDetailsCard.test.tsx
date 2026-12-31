import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Repository } from '../../model/repository';
import { RepositoryDetailsCard } from './RepositoryDetailsCard';

const mockRepository = {
  id: 1,
  name: 'react',
  fullName: 'facebook/react',
  description: 'A JavaScript library for building user interfaces',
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

function renderCard() {
  return render(<RepositoryDetailsCard repository={mockRepository} />);
}

describe('RepositoryDetailsCard identity', () => {
  it('renders repository name and description', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'facebook/react' })).toBeInTheDocument();

    expect(screen.getByText(mockRepository.description)).toBeInTheDocument();
  });
});

describe('RepositoryDetailsCard owner', () => {
  it('renders owner avatar and profile link', () => {
    renderCard();

    expect(screen.getByRole('img', { name: 'facebook avatar' })).toHaveAttribute(
      'src',
      mockRepository.owner.avatarUrl,
    );

    expect(screen.getByRole('link', { name: 'facebook' })).toHaveAttribute(
      'href',
      mockRepository.owner.htmlUrl,
    );
  });
});

describe('RepositoryDetailsCard statistics', () => {
  it('renders all repository statistics', () => {
    renderCard();

    expect(screen.getByText('Stars:').closest('li')).toHaveTextContent('250,000');
    expect(screen.getByText('Forks:').closest('li')).toHaveTextContent('50,000');
    expect(screen.getByText('Open issues:').closest('li')).toHaveTextContent('1,000');
    expect(screen.getByText('Watchers:').closest('li')).toHaveTextContent('7,000');
  });
});

describe('RepositoryDetailsCard metadata', () => {
  it('renders metadata and formatted dates', () => {
    renderCard();

    expect(screen.getByText('Language')).toBeInTheDocument();
    expect(screen.getByText('JavaScript')).toBeInTheDocument();
    expect(screen.getByText('Visibility')).toBeInTheDocument();
    expect(screen.getByText('public')).toBeInTheDocument();
    expect(screen.getByText('Created')).toBeInTheDocument();
    expect(screen.getByText('May 24, 2013')).toBeInTheDocument();
    expect(screen.getByText('Last updated')).toBeInTheDocument();
    expect(screen.getByText('December 31, 2026')).toBeInTheDocument();
  });
});

describe('RepositoryDetailsCard GitHub link', () => {
  it('renders a link to the GitHub repository', () => {
    renderCard();

    expect(screen.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute(
      'href',
      mockRepository.htmlUrl,
    );
  });
});

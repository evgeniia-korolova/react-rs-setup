export const validRepositoriesResponse = {
  total_count: 1,
  incomplete_results: false,
  items: [
    {
      id: 123,
      name: 'react',
      full_name: 'facebook/react',
      description: 'A JavaScript library',
      html_url: 'https://github.com/facebook/react',
      owner: {
        id: 1,
        login: 'facebook',
        avatar_url: 'https://avatars.githubusercontent.com/u/69631',
        html_url: 'https://github.com/facebook',
        type: 'Organization',
      },
      language: 'JavaScript',
      stargazers_count: 200000,
      forks_count: 40000,
      open_issues_count: 1000,
      watchers_count: 6000,
      topics: ['javascript', 'react'],
      created_at: '2013-05-24T16:15:54Z',
      updated_at: '2026-12-29T12:00:00Z',
      visibility: 'public',
    },
  ],
};

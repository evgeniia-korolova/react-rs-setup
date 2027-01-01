function getHttpErrorMessage(status: number): string {
  if (status === 401) {
    return 'GitHub API authentication failed.';
  }

  if (status === 403 || status === 429) {
    return 'GitHub API access is restricted or the rate limit has been exceeded. Please try again later.';
  }

  if (status === 404) {
    return 'The requested resource was not found.';
  }

  if (status >= 500) {
    return 'GitHub service is temporarily unavailable. Please try again later.';
  }

  return 'Something went wrong while loading data. Please try again.';
}

export async function fetchData(url: string): Promise<unknown> {
  let response: Response;

  try {
    response = await fetch(url);
  } catch {
    throw new Error('Unable to connect to GitHub. Check your internet connection.');
  }

  if (!response.ok) {
    throw new Error(getHttpErrorMessage(response.status));
  }

  return response.json();
}

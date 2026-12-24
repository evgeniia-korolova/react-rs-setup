import { render, screen } from '@testing-library/react';
import { App } from './App';

const mockProducts = [
  {
    id: 1,
    title: 'Test product',
    price: 99.99,
    description: 'Test description',
    category: 'electronics',
    image: 'https://example.com/image.jpg',
    rating: {
      rate: 4.5,
      count: 10,
    },
  },
];

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: vi.fn().mockResolvedValue(mockProducts),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the application layout and catalog page', async () => {
    render(<App />);

    expect(
      await screen.findByRole('navigation', { name: /main navigation/iu }),
    ).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: /catalog/iu })).toBeInTheDocument();

    expect(await screen.findByText('Test product')).toBeInTheDocument();
  });
});

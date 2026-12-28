import type { LoaderFunctionArgs } from 'react-router';
import { getProduct } from '../api/get-product';

export function loadProduct({ params }: LoaderFunctionArgs) {
  const productId = Number(params.productId);

  if (!Number.isInteger(productId) || productId <= 0) {
    throw new Response('Product not found', { status: 404 });
  }

  return getProduct(productId);
}

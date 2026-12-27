import { useLoaderData } from 'react-router';
import ProductCard from '../../entities/ui/ProductCard/ProductCard';
import type { loadProducts } from '../../entities/product/model/load-products';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  const products = useLoaderData<typeof loadProducts>();
  return (
    <section>
      <h1 className={styles.heading}>Catalog</h1>
      <div className={styles.catalog}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

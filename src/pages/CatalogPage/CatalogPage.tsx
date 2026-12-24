import { useLoaderData } from 'react-router';
import type { Product } from '../../entities/product/model/product';
import ProductCard from '../../entities/ui/ProductCard/ProductCard';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  const products = useLoaderData() as Product[];
  return (
    <section>
      <h1>Catalog</h1>
      <div className={styles.catalog}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

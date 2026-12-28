import { Link, useLoaderData } from 'react-router';
import type { loadProduct } from '../../entities/product/model/load-product';
import { useCartStore } from '../../entities/cart/model/cart.store';
import styles from './ProductDetailsPage.module.css';

export default function ProductDetailsPage() {
  const product = useLoaderData<typeof loadProduct>();
  const addItem = useCartStore((state) => state.addItem);
  return (
    <section className={styles.container}>
      <h1 className={styles.heading}>Product details</h1>

      <div className={styles.product}>
        <div className={styles.imageWrapper}>
          <img className={styles.image} src={product.imageUrl} alt={product.title} />
        </div>

        <div className={styles.info}>
          <h2 className={styles.title}>{product.title}</h2>

          <p className={styles.price}>{product.price.toFixed(2)} $</p>

          <p className={styles.description}>{product.description}</p>

          <button className={styles.button} type="button" onClick={() => addItem(product)}>
            Add to cart
          </button>

          <Link className={styles.backLink} to="/">
            Back to catalog
          </Link>
        </div>
      </div>
    </section>
  );
}

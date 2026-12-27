import { Link } from 'react-router';
import { useCartStore } from '../../cart/model/cart.store';
import type { Product } from './../../product/model/product';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img className={styles.image} src={product.imageUrl} alt={product.title} />
      </div>

      <p className={styles.category}>{product.category}</p>
      <h2 className={styles.title}>{product.title}</h2>
      <p className={styles.description}>{product.description}</p>

      <p className={styles.rating}>
        Rating: {product.rating.rate} ({product.rating.count} reviews)
      </p>

      <p className={styles.price}>${product.price.toFixed(2)}</p>

      <button className={styles.button} type="button" onClick={() => addItem(product)}>
        Add to cart
      </button>
      <Link to={`/products/${product.id}`} className={styles.detailsLink}>
        Details
      </Link>
    </article>
  );
}

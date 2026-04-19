import styles from './ProductCard.module.css';

function ProductCard() {
  return (
    <div className={styles.card}>
      <div className={styles.imagePlaceholder}>Image</div>
      <div className={styles.info}>
        <span className={styles.brand}>Brand</span>
        <h3 className={styles.model}>Model Name</h3>
        <div className={styles.price}>$0.00</div>
        <button className={styles.addButton}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
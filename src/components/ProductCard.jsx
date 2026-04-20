import { useState } from 'react';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const { make, model, price, images, isSpecialOffer } = product;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [cartQuantity, setCartQuantity] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const increaseQuantity = () => setCartQuantity(q => q + 1);
  const decreaseQuantity = () => setCartQuantity(q => Math.max(0, q - 1));

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <div
      className={styles.card}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageContainer}>
        {isSpecialOffer && (
          <span className={styles.specialOfferBadge}>Special Offer</span>
        )}
        <img
          src={images[currentImageIndex]}
          alt={model}
          className={styles.productImage}
        />
        {isHovered && (
          <button
            className={`${styles.favoriteButton} ${isFavorite ? styles.favoriteActive : ''}`}
            onClick={() => setIsFavorite(!isFavorite)}
            aria-label="Add to favorites"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        )}
        {isHovered && images.length > 1 && (
          <>
            <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prevImage}>‹</button>
            <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={nextImage}>›</button>
          </>
        )}
        {images.length > 1 && (
          <div className={styles.imageIndicator}>
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>
      <div className={styles.info}>
        <span className={styles.brand}>{make}</span>
        <h3 className={styles.model}>{model}</h3>
        <div className={styles.price}>{formattedPrice}</div>
        <div className={styles.cartSection}>
          {cartQuantity === 0 ? (
            <button className={styles.addButton} onClick={increaseQuantity}>
              Add to Cart
            </button>
          ) : (
            <div className={styles.cartControls}>
              <button className={styles.cartButton} onClick={decreaseQuantity}>−</button>
              <span className={styles.cartQuantity}>{cartQuantity} in cart</span>
              <button className={styles.cartButton} onClick={increaseQuantity}>+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products/products';
import styles from './Home.module.css';

function Home() {
  const tvProducts = productsData.filter(product => product.category === 'tv');

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.mainLayout}>
        <Sidebar />
        <main className={styles.content}>
          <div className={styles.toolbar}>
            <span className={styles.productCount}>{tvProducts.length} products</span>
            <div className={styles.sortWrapper}>
              <label htmlFor="sort">Sort by:</label>
              <select id="sort" defaultValue="" className={styles.sortSelect}>
                <option value="" disabled></option>
                <option>Price: High to Low</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>
          <div className={styles.productGrid}>
            {tvProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Home;
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import styles from './Home.module.css';

function Home() {
  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.mainLayout}>
        <Sidebar />
        <main className={styles.content}>
          <div className={styles.toolbar}>
            <span>8 products</span>
            <select defaultValue="">
              <option value="" disabled></option>
              <option>Price: High to Low</option>
              <option>Price: Low to High</option>
            </select>
          </div>
          <div className={styles.productGrid}>
            {/* Пока заглушка */}
            <ProductCard />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default Home;
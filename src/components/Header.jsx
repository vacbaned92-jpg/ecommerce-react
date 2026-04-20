import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.leftGroup}>
          <div className={styles.logo}>
            <a href="/tv">TechStore</a>
          </div>
          <nav className={styles.nav}>
            <button className={styles.navButton}>TV</button>
            <button className={styles.navButton}>Phone</button>
            <button className={styles.navButton}>Laptop</button>
          </nav>
        </div>
        <div className={styles.actions}>
          <button className={styles.iconButton}>🛒</button>
          <button className={styles.iconButton}>👤</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
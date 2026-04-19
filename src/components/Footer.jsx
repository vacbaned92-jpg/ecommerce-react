import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.column}>
          <h4>About</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Carears</a></li>
            <li><a href="#">Press</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Support</h4>
          <ul>
            <li><a href="#">Contact</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Shipping</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h4>Newsletter</h4>
          <div className={styles.newsletter}>
            <ul>
                <li><a>Subscribe for exclusive deals</a></li>
                <li><input type="email" placeholder="Email" /></li>
            </ul>
            <button>Subscribe</button>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        © 2026 TechStore. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
import styles from './Sidebar.module.css';

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h3>Filters</h3>
      <div className={styles.filterGroup}>
        <label>Brand</label>
        <select>
          <option></option>
          <option>Samsung</option>
          <option>LG</option>
          <option>Sony</option>
          {/* позже бутет динамически */}
        </select>
      </div>
      <div className={styles.filterGroup}>
        <label>Price Range</label>
        <div className={styles.priceInputs}>
          <input type="number" placeholder="0" />
          <input type="number" placeholder="5000" />
        </div>
      </div>
      <button className={styles.applyButton}>Apply Filters</button>
      <div className={styles.specialDeal}>
        <h4>Special Deal!</h4>
        <b>Register now to unlock exclusive offers and discounts Offer expires in:</b>
        <div className={styles.timer}>0:59:59</div>
      </div>
    </aside>
  );
}

export default Sidebar;
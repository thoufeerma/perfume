import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={`${styles.header} glass`}>
      <div className={styles.container}>
        <div className={styles.logo}>
          NOIR ÉLITE
        </div>
        
        <nav className={styles.nav}>
          <a href="#story" className={styles.link}>Story</a>
          <a href="#craftsmanship" className={styles.link}>Craftsmanship</a>
          <a href="#notes" className={styles.link}>Notes</a>
          <a href="#design" className={styles.link}>Bottle Design</a>
          <a href="#experience" className={styles.link}>Experience</a>
        </nav>
        
        <div className={styles.ctaContainer}>
          <button className={styles.cta}>
            Discover the Fragrance
          </button>
        </div>
      </div>
    </header>
  );
}

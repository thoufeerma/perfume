import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import CanvasSequence from './components/CanvasSequence';
import styles from './App.module.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Fade up animations for sections
    const elements = gsap.utils.toArray(`.${styles.fadeUp}`);
    
    elements.forEach((el: any) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className={styles.main}>
      <Navbar />
      
      {/* The canvas stays fixed in the background while we scroll over it */}
      <CanvasSequence />

      <div className={styles.scrollContainer}>
        
        {/* HERO INTRO */}
        <section id="story" className={`${styles.section} ${styles.heroSection}`}>
          <div className={`${styles.sectionContent} ${styles.heroContent} ${styles.fadeUp}`}>
            <h1 className={styles.headline}>
              Crafted for those who<br />leave an impression.
            </h1>
            <h2 className={styles.subheadline}>
              A fragrance of depth, mystery, and refinement.
            </h2>
            <p>
              An unforgettable composition designed to linger long after the moment has passed.
            </p>
          </div>
        </section>

        {/* THE BOTTLE DESIGN */}
        <section id="design" className={`${styles.section} ${styles.alignLeft}`}>
          <div className={`${styles.sectionContent} ${styles.fadeUp}`}>
            <h2 className={styles.sectionHeadline}>Sculpted with precision.</h2>
            <p>
              Every curve, reflection, and material has been designed to embody modern luxury.
            </p>
            <p>
              Crafted from premium glass and refined metal accents, the bottle becomes an object of desire before the first spray.
            </p>
          </div>
        </section>

        {/* THE ART OF FRAGRANCE */}
        <section id="notes" className={`${styles.section} ${styles.alignRight}`}>
          <div className={`${styles.sectionContent} ${styles.fadeUp}`}>
            <h2 className={styles.sectionHeadline}>An intricate composition.</h2>
            <p>
              Fresh openings unfold into rich heart notes before settling into a deep, captivating signature.
            </p>
            <p>
              Every layer reveals a new dimension of character.
            </p>
            <ul className={styles.highlightsList}>
              <li>Vibrant opening notes</li>
              <li>Sophisticated heart accords</li>
              <li>Long-lasting woody base</li>
            </ul>
          </div>
        </section>

        {/* THE CRAFTSMANSHIP */}
        <section id="craftsmanship" className={`${styles.section} ${styles.alignLeft}`}>
          <div className={`${styles.sectionContent} ${styles.fadeUp}`}>
            <h2 className={styles.sectionHeadline}>Luxury in every detail.</h2>
            <p>
              From the precision-engineered atomizer to the handcrafted finishing touches, every element exists to elevate the ritual of fragrance.
            </p>
            <p>
              Designed to be admired. Created to be remembered.
            </p>
          </div>
        </section>

        {/* REASSEMBLY & FINAL REVEAL */}
        <section id="experience" className={`${styles.section} ${styles.reassemblySection}`}>
          <div className={`${styles.sectionContent} ${styles.fadeUp}`}>
            <h2 className={styles.sectionHeadline}>Leave a lasting impression.</h2>
            <p>
              A fragrance designed for those who command attention without saying a word.
            </p>
            <div className={styles.ctaGroup}>
              <button className={styles.primaryCta}>Discover the Fragrance</button>
              <button className={styles.secondaryCta}>Explore the Notes</button>
            </div>
            <p className={styles.microCopy}>
              Crafted for evenings, occasions, and unforgettable moments.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}

export default App;

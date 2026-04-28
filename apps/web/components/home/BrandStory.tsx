import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './BrandStory.module.css';

export function BrandStory() {
  return (
    <section className={`section ${styles.section}`} aria-label="Brand story">
      <div className="container">
        <div className={styles.grid}>
          {/* Images */}
          <div className={styles.imageGrid}>
            <div className={styles.imgWrap1}>
              <Image
                src="https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=800&fit=crop&q=85"
                alt="Master craftsman at work"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className={styles.img}
              />
            </div>
            <div className={styles.imgWrap2}>
              <Image
                src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=300&fit=crop&q=85"
                alt="Purobi signature jewelry piece"
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className={styles.img}
              />
              <div className={styles.floatingBadge}>
                <span className={styles.badgeNum}>30+</span>
                <span className={styles.badgeLabel}>Years of<br/>Heritage</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className={styles.text}>
            <span className="section-label">✦ Our Story</span>
            <h2 className={styles.title}>
              A Legacy Forged<br />
              <em className="gradient-gold">in Gold & Passion</em>
            </h2>
            <div className={styles.goldLine} />
            <p className={styles.lead}>
              Purobi Jewellers was born from a simple belief — that every woman deserves 
              to wear something extraordinary. Since 1995, we have transformed that belief 
              into thousands of handcrafted pieces worn across Bangladesh and Canada.
            </p>
            <p className={styles.body}>
              From the intricate Kundan work of our Dhaka ateliers to the clean, modern 
              lines favored in our Scarborough boutique — every piece bridges two worlds, 
              honoring heritage while embracing the contemporary.
            </p>

            <div className={styles.values}>
              {[
                { title: 'Ethical Sourcing', desc: 'Conflict-free gems and responsibly mined gold.' },
                { title: 'Master Craftsmanship', desc: 'Every piece hand-finished by certified artisans.' },
                { title: 'Lifetime Guarantee', desc: 'We stand behind the quality of every creation.' },
              ].map((v) => (
                <div key={v.title} className={styles.value}>
                  <div className={styles.valueDot} />
                  <div>
                    <h4 className={styles.valueTitle}>{v.title}</h4>
                    <p className={styles.valueDesc}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn btn-primary">
              Our Full Story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

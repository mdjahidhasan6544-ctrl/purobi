import Link from 'next/link';
import { Facebook, Instagram, MessageCircle, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import styles from './Footer.module.css';

const STORES = [
  { name: 'Banani, Dhaka', flag: '🇧🇩' },
  { name: 'Chandni Chawk-1 & 2', flag: '🇧🇩' },
  { name: 'Dhanmondi, Dhaka', flag: '🇧🇩' },
  { name: 'Jamuna Future Park', flag: '🇧🇩' },
  { name: 'Scarborough, Canada', flag: '🇨🇦' },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.goldLine} />
      <div className={`container ${styles.footerGrid}`}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <div className={styles.logoWrap}>
            <span className={styles.logoTop}>Purobi</span>
            <span className={styles.logoBottom}>Jewellers</span>
          </div>
          <p className={styles.tagline}>
            Heritage craftsmanship meets modern elegance. 
            Curating the finest gold, silver & diamond jewelry 
            since 1995 — across Bangladesh & Canada.
          </p>
          <div className={styles.newsletter}>
            <p className={styles.newsletterLabel}>Join our inner circle</p>
            <div className={styles.newsletterForm}>
              <input
                type="email"
                placeholder="Your email address"
                className={`input-field ${styles.emailInput}`}
                aria-label="Email for newsletter"
              />
              <button className={`btn btn-primary btn-sm`}>Join</button>
            </div>
          </div>
          <div className={styles.social}>
            <a href="https://www.facebook.com/purobijewellers/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={styles.socialLink}>
              <Facebook size={18} />
            </a>
            <a href="https://www.instagram.com/purobi.jewellers/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialLink}>
              <Instagram size={18} />
            </a>
            <a href="https://wa.me/8801970787624" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={styles.socialLink}>
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          {[
            { label: 'Home', href: '/' },
            { label: 'Collections', href: '/collections' },
            { label: 'Upcoming', href: '/upcoming' },
            { label: 'Book Appointment', href: '/appointment' },
            { label: 'Contact Us', href: '/contact' },
            { label: 'Admin', href: '/admin' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className={styles.footerLink}>
              <ChevronRight size={12} /> {l.label}
            </Link>
          ))}
        </div>

        {/* Categories */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Categories</h4>
          {[
            { label: 'Necklace', href: '/necklace' },
            { label: 'Bangles', href: '/bangles' },
            { label: 'Earrings', href: '/earrings' },
            { label: 'Rings', href: '/rings' },
            { label: 'Bridal Sets', href: '/collections/bridal' },
            { label: 'New Arrivals', href: '/collections/new-arrivals' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className={styles.footerLink}>
              <ChevronRight size={12} /> {l.label}
            </Link>
          ))}
        </div>

        {/* Stores */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Our Stores</h4>
          {STORES.map((s) => (
            <div key={s.name} className={styles.storeItem}>
              <MapPin size={12} className={styles.storeIcon} />
              <span>{s.flag} {s.name}</span>
            </div>
          ))}
          <div className={styles.contact}>
            <a href="tel:+8801970787624" className={styles.contactLink}>
              <Phone size={12} /> +880 19707 87624
            </a>
            <a href="mailto:info@purobijewellers.com" className={styles.contactLink}>
              <Mail size={12} /> info@purobijewellers.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copyright}>
              © 2025 Purobi Jewellers Inc. All rights reserved.
            </p>
            <div className={styles.legalLinks}>
              <Link href="/privacy" className={styles.legalLink}>Privacy Policy</Link>
              <span className={styles.divider}>·</span>
              <Link href="/terms" className={styles.legalLink}>Terms of Service</Link>
              <span className={styles.divider}>·</span>
              <Link href="/shipping" className={styles.legalLink}>Shipping Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

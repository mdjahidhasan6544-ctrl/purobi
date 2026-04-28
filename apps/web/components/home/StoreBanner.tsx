'use client';

import Link from 'next/link';
import { MapPin, Clock, Phone, ArrowRight } from 'lucide-react';
import styles from './StoreBanner.module.css';

const FEATURED_STORES = [
  { name: 'Canada Store', city: 'Scarborough, Ontario', flag: '🇨🇦', hours: '11AM – 7:30PM', phone: '436-580-6199' },
  { name: 'Banani Branch', city: 'Dhaka, Bangladesh', flag: '🇧🇩', hours: '10:30AM – 8:30PM', phone: '222289111' },
  { name: 'Dhanmondi Branch', city: 'Dhaka, Bangladesh', flag: '🇧🇩', hours: '10:30AM – 8:30PM', phone: '55000819' },
];

export function StoreBanner() {
  return (
    <section className={`section ${styles.section}`} aria-label="Store locations">
      <div className="container">
        <div className="section-header">
          <span className="section-label">✦ Find Us</span>
          <h2 className="section-title">Visit Our <em>Boutiques</em></h2>
          <p className="section-subtitle">Experience our collections in person at any of our 6 locations across Bangladesh & Canada.</p>
        </div>

        <div className={styles.storeGrid}>
          {FEATURED_STORES.map((store) => (
            <div key={store.name} className={styles.storeCard}>
              <div className={styles.flagWrap}>
                <span className={styles.flag}>{store.flag}</span>
              </div>
              <div className={styles.storeInfo}>
                <h3 className={styles.storeName}>{store.name}</h3>
                <p className={styles.storeCity}>
                  <MapPin size={12} /> {store.city}
                </p>
                <p className={styles.storeHours}>
                  <Clock size={12} /> {store.hours}
                </p>
                <p className={styles.storePhone}>
                  <Phone size={12} /> {store.phone}
                </p>
              </div>
            </div>
          ))}

          {/* All stores CTA */}
          <div className={`${styles.storeCard} ${styles.allStores}`}>
            <MapPin size={32} className={styles.allStoresIcon} />
            <h3 className={styles.allStoresTitle}>All Locations</h3>
            <p className={styles.allStoresText}>6 stores across Bangladesh & Canada</p>
            <Link href="/stores" className="btn btn-outline btn-sm">
              View All <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Appointment CTA */}
        <div className={styles.appointmentBanner}>
          <div className={styles.appointmentText}>
            <h3 className={styles.appointmentTitle}>
              Book a Personal Shopping Experience
            </h3>
            <p className={styles.appointmentDesc}>
              Get exclusive one-on-one attention from our jewelry consultants.
              Try pieces, get styled, and find your perfect match.
            </p>
          </div>
          <Link href="/appointment" className="btn btn-primary" id="book-appointment-cta">
            Book Appointment <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { X, MapPin, Phone, Clock, MessageCircle, Navigation, Globe } from 'lucide-react';
import { apiUrl } from '@/lib/api';
import type { Store } from '@/lib/types';
import styles from './StoreModal.module.css';

const STORES = [
  {
    id: 'store_canada',
    name: 'Purobi Jewellers Inc.',
    subtitle: 'Scarborough, Ontario',
    address: '115 Lebovic Ave, Unit B5, Scarborough, Ontario M1L 0J2',
    city: 'Scarborough, Ontario',
    country: 'Canada',
    flag: '🇨🇦',
    phones: ['436-580-6199'],
    whatsapp: null,
    hours: '11:00 AM – 7:30 PM',
    closedOn: null,
    mapsUrl: 'https://maps.google.com/?q=115+Lebovic+Ave+Scarborough+Ontario',
  },
  {
    id: 'store_banani',
    name: 'Banani Branch',
    subtitle: 'Dhaka',
    address: 'Rupsha Center (2nd Floor), House #72, Road #11, Block #D, Banani, Dhaka-1213',
    city: 'Dhaka',
    country: 'Bangladesh',
    flag: '🇧🇩',
    phones: ['222289111', '222261844', '9889963'],
    whatsapp: '+8801970787624',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Sunday',
  },
  {
    id: 'store_chandni1',
    name: 'Chandni Chawk-1 Branch',
    subtitle: 'Dhaka',
    address: 'Building #3, Shop #7, Ground Floor, Chandi Chawk Market, Dhaka-1205',
    city: 'Dhaka',
    country: 'Bangladesh',
    flag: '🇧🇩',
    phones: ['58614687', '58611584'],
    whatsapp: '+8801841787624',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Tuesday',
  },
  {
    id: 'store_chandni2',
    name: 'Chandni Chawk-2 Branch',
    subtitle: 'Dhaka',
    address: 'Building #2, Shop #13, Ground Floor, Chandi Chawk Market, Dhaka-1205',
    city: 'Dhaka',
    country: 'Bangladesh',
    flag: '🇧🇩',
    phones: ['9666178', '9671889'],
    whatsapp: '+8801711843707',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Tuesday',
  },
  {
    id: 'store_dhanmondi',
    name: 'Dhanmondi Branch',
    subtitle: 'Dhaka',
    address: 'Anam Rangs Plaza, Shop #21-22, Sat Mosjid Road, Dhanmondi, Dhaka-1205',
    city: 'Dhaka',
    country: 'Bangladesh',
    flag: '🇧🇩',
    phones: ['55000819', '55000820'],
    whatsapp: '+8801717204663',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Tuesday',
  },
  {
    id: 'store_jamuna',
    name: 'Jamuna Future Park Branch',
    subtitle: 'Dhaka',
    address: 'Shop No. 2-A, 002, Level #2, Jamuna Future Park, Dhaka-1229',
    city: 'Dhaka',
    country: 'Bangladesh',
    flag: '🇧🇩',
    phones: ['9823243', '9823244'],
    whatsapp: '+8801841334468',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Wednesday',
  },
];

interface StoreModalProps {
  onClose: () => void;
}

export function StoreModal({ onClose }: StoreModalProps) {
  const [filter, setFilter] = useState<'all' | 'BD' | 'CA'>('all');
  const [stores, setStores] = useState<Store[]>(STORES);

  const filtered = stores.filter((s) => {
    if (filter === 'BD') return s.country === 'Bangladesh';
    if (filter === 'CA') return s.country === 'Canada';
    return true;
  });

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    async function loadStores() {
      try {
        const res = await fetch(apiUrl('/api/stores'));
        if (!res.ok) return;
        const data = (await res.json()) as Store[];
        if (Array.isArray(data) && data.length > 0) {
          setStores(
            data.map((store) => ({
              ...store,
              subtitle: store.city,
              flag: store.country === 'Canada' ? '🇨🇦' : '🇧🇩',
              mapsUrl: store.googleMapsUrl,
            })),
          );
        }
      } catch (error) {
        console.error('Failed to fetch stores', error);
      }
    }

    loadStores();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Store locations">
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Our Stores</h2>
            <p className={styles.subtitle}>6 locations across Bangladesh & Canada</p>
          </div>
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className={styles.filters}>
          {[
            { key: 'all', label: 'All Stores', icon: Globe },
            { key: 'BD', label: '🇧🇩 Bangladesh', icon: null },
            { key: 'CA', label: '🇨🇦 Canada', icon: null },
          ].map((f) => (
            <button
              key={f.key}
              className={`chip ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key as 'all' | 'BD' | 'CA')}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className={styles.storeList}>
          {filtered.map((store) => (
            <div key={store.id} className={styles.storeCard}>
              <div className={styles.storeHeader}>
                <div className={styles.storeFlagName}>
                  <span className={styles.flag}>{store.flag}</span>
                  <div>
                    <h3 className={styles.storeName}>{store.name}</h3>
                    <p className={styles.storeCity}>{store.city}, {store.country}</p>
                  </div>
                </div>
                {store.closedOn && (
                  <span className={`badge badge-ruby`} style={{ fontSize: '10px', padding: '2px 8px' }}>
                    Closed {store.closedOn}
                  </span>
                )}
              </div>

              <div className={styles.storeInfo}>
                <div className={styles.infoRow}>
                  <MapPin size={13} />
                  <span>{store.address}</span>
                </div>
                <div className={styles.infoRow}>
                  <Clock size={13} />
                  <span>{store.hours}</span>
                </div>
                <div className={styles.infoRow}>
                  <Phone size={13} />
                  <span>{store.phones.join(' · ')}</span>
                </div>
              </div>

              <div className={styles.storeActions}>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <Navigation size={13} />
                  Directions
                </a>
                {store.whatsapp && (
                  <a
                    href={`https://wa.me/${store.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <MessageCircle size={13} />
                    WhatsApp
                  </a>
                )}
                {store.phones.length > 0 && (
                  <a href={`tel:${store.phones[0]}`} className="btn btn-ghost btn-sm">
                    <Phone size={13} />
                    Call
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

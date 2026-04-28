'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X, Instagram, Facebook, MessageCircle, Home, Gem, ShoppingBag, Star, MapPin, Calendar, Phone, User, Heart } from 'lucide-react';
import styles from './MobileMenu.module.css';

interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

interface MobileMenuProps {
  onClose: () => void;
  links: NavLink[];
}

const MENU_ITEMS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Necklace', href: '/necklace', icon: Gem },
  { label: 'Bangles', href: '/bangles', icon: Gem },
  { label: 'Earrings', href: '/earrings', icon: Gem },
  { label: 'Rings', href: '/rings', icon: Gem },
  { label: 'Upcoming', href: '/upcoming', icon: Star },
  { label: 'Store Locations', href: '/stores', icon: MapPin },
  { label: 'Book Appointment', href: '/appointment', icon: Calendar },
  { label: 'Contact Us', href: '/contact', icon: Phone },
  { label: 'My Account', href: '/account', icon: User },
  { label: 'My Orders', href: '/orders', icon: ShoppingBag },
  { label: 'Wishlist', href: '/wishlist', icon: Heart },
];

export function MobileMenu({ onClose }: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <>
      <div className="overlay" onClick={onClose} aria-hidden="true" />
      <div className={styles.drawer} role="dialog" aria-modal="true" aria-label="Navigation menu">
        <div className={styles.header}>
          <div className={styles.logoWrap}>
            <span className={styles.logoTop}>Purobi</span>
            <span className={styles.logoBottom}>Jewellers</span>
          </div>
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close menu">
            <X size={22} />
          </button>
        </div>

        <nav className={styles.nav}>
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={styles.menuItem}
                onClick={onClose}
              >
                <span className={styles.menuIcon}><Icon size={18} /></span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.footer}>
          <div className={styles.socialRow}>
            <a href="https://www.facebook.com/purobijewellers/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={styles.socialBtn}>
              <Facebook size={20} />
            </a>
            <a href="https://www.instagram.com/purobi.jewellers/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialBtn}>
              <Instagram size={20} />
            </a>
            <a href="https://wa.me/8801970787624" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={styles.socialBtn}>
              <MessageCircle size={20} />
            </a>
          </div>
          <p className={styles.version}>© 2025 Purobi Jewellers Inc.</p>
        </div>
      </div>
    </>
  );
}

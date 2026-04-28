'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { ShoppingBag, Search, User, Bell, Menu, X, MapPin, ChevronDown } from 'lucide-react';
import styles from './Navbar.module.css';
import { StoreModal } from '@/components/ui/StoreModal';
import { SearchPanel } from '@/components/ui/SearchPanel';
import { MobileMenu } from './MobileMenu';
import { apiUrl } from '@/lib/api';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Necklace', href: '/necklace' },
  { label: 'Bangles', href: '/bangles' },
  { label: 'Earrings', href: '/earrings' },
  { label: 'Rings', href: '/rings' },
  {
    label: 'Collections',
    href: '/collections',
    children: [
      { label: 'Bridal Set', href: '/collections/bridal' },
      { label: 'Festive Edit', href: '/collections/festive' },
      { label: 'Daily Wear', href: '/collections/daily-wear' },
      { label: 'New Arrivals', href: '/collections/new-arrivals' },
    ],
  },
];

type CustomerNotification = {
  id: string;
  title: string;
  message?: string;
  body?: string;
  type?: string;
  ctaUrl?: string;
  isRead: boolean;
  createdAt: string;
};

export function Navbar() {
  const { data: session, status } = useSession();
  const accessToken = session?.accessToken;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const [notifications, setNotifications] = useState<CustomerNotification[]>([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter((notification) => !notification.isRead).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (status !== 'authenticated' || !accessToken) {
      setNotifications([]);
      setNotificationsOpen(false);
      return;
    }

    const controller = new AbortController();

    async function loadNotifications() {
      setNotificationsLoading(true);
      try {
        const res = await fetch(apiUrl('/api/notifications/me'), {
          headers: { Authorization: `Bearer ${accessToken}` },
          signal: controller.signal,
        });

        if (!res.ok) {
          setNotifications([]);
          return;
        }

        const data = await res.json();
        setNotifications(Array.isArray(data) ? data : []);
      } catch {
        if (!controller.signal.aborted) {
          setNotifications([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setNotificationsLoading(false);
        }
      }
    }

    loadNotifications();

    return () => controller.abort();
  }, [accessToken, status]);

  async function markNotificationRead(id: string) {
    if (!accessToken) {
      return;
    }

    setNotifications((items) =>
      items.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
    );

    await fetch(apiUrl(`/api/notifications/${id}/read`), {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${accessToken}` },
    }).catch(() => undefined);
  }

  return (
    <>
      {/* Location Ticker */}
      <div className={styles.locationBar}>
        <div className={`container ${styles.locationInner}`}>
          <button
            id="store-locator-btn"
            className={styles.locationPill}
            onClick={() => setStoreOpen(true)}
            aria-label="View store locations"
          >
            <MapPin size={12} />
            <span>Banani · Chandni Chawk · Dhanmondi · Jamuna · 🇨🇦 Canada</span>
            <span className={styles.viewAll}>View All →</span>
          </button>
          <div className={styles.socialLinks}>
            <a href="https://www.facebook.com/purobijewellers/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://www.instagram.com/purobi.jewellers/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://wa.me/8801970787624" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={`container ${styles.navInner}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo} aria-label="Purobi Jewellers Home">
            <span className={styles.logoTop}>Purobi</span>
            <span className={styles.logoBottom}>Jewellers</span>
          </Link>

          {/* Desktop Links */}
          <div className={styles.navLinks} ref={dropdownRef}>
            {NAV_LINKS.map((link) => (
              <div key={link.href} className={styles.navItem}>
                {link.children ? (
                  <button
                    className={`${styles.navLink} ${activeDropdown === link.label ? styles.active : ''}`}
                    onClick={() => setActiveDropdown(activeDropdown === link.label ? null : link.label)}
                    aria-expanded={activeDropdown === link.label}
                    aria-haspopup="true"
                  >
                    {link.label} <ChevronDown size={14} className={activeDropdown === link.label ? styles.rotated : ''} />
                  </button>
                ) : (
                  <Link href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                )}
                {link.children && activeDropdown === link.label && (
                  <div className={styles.dropdown}>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={styles.dropdownItem}
                        onClick={() => setActiveDropdown(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className={styles.navActions}>
            <button
              id="search-btn"
              className={`btn btn-icon btn-ghost ${styles.iconBtn}`}
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
            >
              <Search size={18} />
            </button>
            <div className={styles.notifWrap}>
              <button
                className={`btn btn-icon btn-ghost ${styles.iconBtn}`}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className={styles.notifBadge}>{unreadCount > 9 ? '9+' : unreadCount}</span>
                )}
              </button>
              {notificationsOpen && (
                <div className={styles.notifPanel} role="dialog" aria-label="Notifications">
                  <div className={styles.notifHeader}>
                    <span>Notifications</span>
                    <small>{unreadCount} unread</small>
                  </div>
                  {status !== 'authenticated' ? (
                    <div className={styles.notifEmpty}>
                      <p>Sign in to see campaign alerts and offers.</p>
                      <Link href="/sign-in" className={styles.notifLink}>
                        Sign in
                      </Link>
                    </div>
                  ) : notificationsLoading ? (
                    <p className={styles.notifEmpty}>Loading alerts...</p>
                  ) : notifications.length === 0 ? (
                    <p className={styles.notifEmpty}>No notifications yet.</p>
                  ) : (
                    <div className={styles.notifList}>
                      {notifications.slice(0, 5).map((notification) => (
                        <article
                          key={notification.id}
                          className={`${styles.notifItem} ${notification.isRead ? '' : styles.unread}`}
                        >
                          <div>
                            <h3>{notification.title}</h3>
                            <p>{notification.message || notification.body}</p>
                          </div>
                          <div className={styles.notifMeta}>
                            <span>
                              {new Date(notification.createdAt).toLocaleDateString('en-BD', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                            {notification.ctaUrl && (
                              <Link
                                href={notification.ctaUrl}
                                onClick={() => markNotificationRead(notification.id)}
                              >
                                View offer
                              </Link>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            <Link
              href="/cart"
              id="cart-btn"
              className={`btn btn-icon btn-ghost ${styles.iconBtn} ${styles.cartBtn}`}
              aria-label="Shopping cart"
            >
              <ShoppingBag size={18} />
              <span className={styles.cartBadge}>0</span>
            </Link>
            {status === 'authenticated' && session?.user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Link
                  href={session.user.role === 'ADMIN' ? '/admin' : '/'}
                  className="btn btn-outline btn-sm"
                  id="account-btn"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  {session.user.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name || 'User avatar'}
                      width={24}
                      height={24}
                      style={{ borderRadius: '999px' }}
                    />
                  ) : (
                    <User size={15} />
                  )}
                  {session.user.name?.split(' ')[0] || 'Account'}
                </Link>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => signOut({ callbackUrl: '/' })}
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link href="/sign-in" className="btn btn-outline btn-sm" id="sign-in-btn">
                <User size={15} />
                Sign In
              </Link>
            )}
            <button
              id="mobile-menu-btn"
              className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className={styles.navSpacer} />

      {/* Modals */}
      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} links={NAV_LINKS} />}
      {storeOpen && <StoreModal onClose={() => setStoreOpen(false)} />}
      {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
    </>
  );
}

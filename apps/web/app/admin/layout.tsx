import { auth, signOut } from '@/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import styles from './admin.module.css';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/products', label: 'Products' },
  { href: '/admin/campaigns', label: 'Campaigns' },
  { href: '/admin/notifications', label: 'Notifications' },
  { href: '/admin/appointments', label: 'Appointments' },
  { href: '/admin/users', label: 'Users' },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // Basic protection: if not logged in, redirect to sign-in.
  // In a real app, you'd also check if session.user.role === 'ADMIN'.
  if (!session?.user) {
    redirect('/sign-in');
  }

  if (session.user.role !== 'ADMIN') {
    // Or render a 403 / Access Denied page
    redirect('/');
  }

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brandBlock}>
          <h2 className={styles.brandTitle}>Purobi Admin</h2>
          <p className={styles.brandSubtitle}>
            Luxury retail command center for catalog, clients, appointments and launches.
          </p>
        </div>
        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.headerTitle}>Admin Dashboard</h1>
            <p className={styles.subtleText}>Manage your storefront with premium controls and live operational insight.</p>
          </div>
          <div className={styles.headerActions}>
            <span className={styles.userBadge}>{session.user.name || session.user.email}</span>
            <form action={async () => {
              'use server';
              await signOut();
            }}>
              <button className={styles.signOutButton}>Sign Out</button>
            </form>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

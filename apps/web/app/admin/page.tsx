import { auth } from '@/auth';
import { apiUrl } from '@/lib/api';
import type { AnalyticsSummary } from '@/lib/types';
import Link from 'next/link';
import styles from './admin.module.css';

const EMPTY_ANALYTICS: AnalyticsSummary = {
  totalRevenue: 0,
  totalOrders: 0,
  upcomingAppointments: 0,
  totalUsers: 0,
  notifications: 0,
};

async function getAnalytics(accessToken?: string): Promise<AnalyticsSummary> {
  try {
    const res = await fetch(apiUrl('/api/admin/analytics'), {
      cache: 'no-store',
      headers: accessToken
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : undefined,
    });

    if (!res.ok) {
      return EMPTY_ANALYTICS;
    }

    const text = await res.text();
    if (!text) {
      return EMPTY_ANALYTICS;
    }

    return JSON.parse(text) as AnalyticsSummary;
  } catch {
    return EMPTY_ANALYTICS;
  }
}

export default async function AdminDashboardPage() {
  const session = await auth();
  const analytics = await getAnalytics(session?.accessToken);

  return (
    <div className={styles.pageSection}>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3 className={styles.statLabel}>Total Revenue</h3>
          <p className={styles.statValue}>৳ {Number(analytics.totalRevenue ?? 0).toLocaleString('en-BD')}</p>
        </div>
        <div className={styles.statCard}>
          <h3 className={styles.statLabel}>Active Orders</h3>
          <p className={styles.statValue}>{analytics.totalOrders ?? 0}</p>
        </div>
        <div className={styles.statCard}>
          <h3 className={styles.statLabel}>Upcoming Appointments</h3>
          <p className={styles.statValue}>{analytics.upcomingAppointments ?? 0}</p>
        </div>
        <div className={styles.statCard}>
          <h3 className={styles.statLabel}>Users</h3>
          <p className={styles.statValue}>{analytics.totalUsers ?? 0}</p>
        </div>
      </div>
      
      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.sectionTitle}>Operations Overview</h2>
          <p className={styles.sectionDescription}>A quick glance at what is active across the business right now.</p>
        </div>
        <div className={styles.panelBody}>
          <p className={styles.subtleText}>
            Notifications sent: {analytics.notifications ?? 0} · Live products: {analytics.liveProducts ?? 0}
          </p>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.sectionTitle}>Growth Controls</h2>
          <p className={styles.sectionDescription}>Create timed discounts and send customer-facing alerts from the admin dashboard.</p>
        </div>
        <div className={styles.actionGrid}>
          <Link href="/admin/campaigns" className={styles.optionCard}>
            <span className={styles.optionTitle}>Campaign Discounts</span>
            <span className={styles.optionCopy}>Set products, discount amount, start date, end date, and alert customers.</span>
          </Link>
          <Link href="/admin/notifications" className={styles.optionCard}>
            <span className={styles.optionTitle}>Notification Alerts</span>
            <span className={styles.optionCopy}>Send or schedule alert messages for all customers or a filtered segment.</span>
          </Link>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.sectionTitle}>Luxury Retail Focus</h2>
          <p className={styles.sectionDescription}>
            Monitor revenue, keep launches on schedule, and make sure concierge appointments are handled beautifully.
          </p>
        </div>
      </section>
    </div>
  );
}

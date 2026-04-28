import { auth } from '@/auth';
import { apiUrl } from '@/lib/api';
import type { Appointment } from '@/lib/types';
import styles from '../admin.module.css';

async function getAppointments(accessToken?: string): Promise<Appointment[]> {
  try {
    const res = await fetch(apiUrl('/api/appointments/admin'), {
      cache: 'no-store',
      headers: accessToken
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : undefined,
    });

    if (!res.ok) {
      return [];
    }

    const text = await res.text();
    if (!text) {
      return [];
    }

    return JSON.parse(text) as Appointment[];
  } catch {
    return [];
  }
}

export default async function AdminAppointmentsPage() {
  const session = await auth();
  const appointments = await getAppointments(session?.accessToken);

  return (
    <div className={styles.pageSection}>
      <div>
        <h2 className={styles.sectionTitle}>Appointments</h2>
        <p className={styles.sectionDescription}>Track concierge sessions and keep every client experience polished and on time.</p>
      </div>

      <div className={styles.panel}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {['Customer', 'Service', 'Date', 'Time', 'Store', 'Status'].map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan={6} className={styles.emptyState}>No appointments found.</td>
            </tr>
          ) : (
            appointments.map((appointment) => (
              <tr key={appointment.id}>
                <td>{appointment.user?.name ?? appointment.user?.email ?? 'Guest'}</td>
                <td>{appointment.service}</td>
                <td>{new Date(appointment.date).toLocaleDateString('en-BD')}</td>
                <td>{appointment.timeSlot}</td>
                <td>{appointment.store}</td>
                <td>
                  <span
                    className={`${styles.badge} ${
                      appointment.status === 'CONFIRMED'
                        ? styles.badgeConfirmed
                        : appointment.status === 'CANCELLED'
                          ? styles.badgeCancelled
                          : appointment.status === 'COMPLETED'
                            ? styles.badgeCompleted
                            : styles.badgePending
                    }`}
                  >
                    {appointment.status}
                  </span>
                </td>
              </tr>
            ))
          )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

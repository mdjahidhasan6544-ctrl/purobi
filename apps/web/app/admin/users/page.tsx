import { auth } from '@/auth';
import { apiUrl } from '@/lib/api';
import type { UserSummary } from '@/lib/types';
import styles from '../admin.module.css';

async function getUsers(accessToken?: string): Promise<UserSummary[]> {
  try {
    const res = await fetch(apiUrl('/api/users'), {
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

    return JSON.parse(text) as UserSummary[];
  } catch {
    return [];
  }
}

export default async function AdminUsersPage() {
  const session = await auth();
  const users = await getUsers(session?.accessToken);

  return (
    <div className={styles.pageSection}>
      <div>
        <h2 className={styles.sectionTitle}>Users</h2>
        <p className={styles.sectionDescription}>Review clientele, role assignments, and account creation history.</p>
      </div>

      <div className={styles.panel}>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {['Name', 'Email', 'Role', 'Joined'].map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={4} className={styles.emptyState}>No users found.</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`${styles.badge} ${user.role === 'ADMIN' ? styles.badgeAdmin : styles.badgeCustomer}`}>
                    {user.role}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString('en-BD')}</td>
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

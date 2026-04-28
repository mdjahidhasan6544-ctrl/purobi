'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { apiUrl } from '@/lib/api';
import { getErrorMessage } from '@/lib/types';
import styles from '../admin.module.css';

type NotificationRecord = {
  id: string;
  title: string;
  body: string;
  type: 'GENERAL' | 'DISCOUNT_CAMPAIGN';
  targetType: 'ALL' | 'USER' | 'SEGMENT';
  scheduledAt?: string | null;
  sentAt?: string | null;
  createdAt: string;
  recipients?: unknown[];
};

type AdminSession = {
  accessToken?: string;
};


export default function AdminNotificationsPage() {
  const { data: session } = useSession();
  const accessToken = (session as AdminSession | null)?.accessToken;
  const [history, setHistory] = useState<NotificationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    targetType: 'ALL' as 'ALL' | 'SEGMENT',
    segmentEmail: '',
    ctaUrl: '/collections',
    imageUrl: '',
    scheduledAt: '',
  });

  const loadHistory = useCallback(async () => {
    if (!accessToken) {
      return;
    }

    try {
      const res = await fetch(apiUrl('/api/admin/notifications/history'), {
        cache: 'no-store',
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (res.ok) {
        setHistory(await res.json());
      }
    } catch {
      setHistory([]);
    }
  }, [accessToken]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  async function sendNotification(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setNotice('');
    setError('');

    if (!accessToken) {
      setLoading(false);
      setError('Sign in again so the admin API token can be refreshed.');
      return;
    }

    try {
      const res = await fetch(apiUrl('/api/admin/notifications/send'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          title: formData.title,
          body: formData.body,
          targetType: formData.targetType,
          ctaUrl: formData.ctaUrl || undefined,
          imageUrl: formData.imageUrl || undefined,
          scheduledAt: formData.scheduledAt ? new Date(formData.scheduledAt).toISOString() : undefined,
          segmentFilter:
            formData.targetType === 'SEGMENT' && formData.segmentEmail
              ? { email: formData.segmentEmail }
              : undefined,
        }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.message || 'Failed to send notification.');
      }

      const payload = await res.json();
      setNotice(`Notification alert saved for ${payload.recipientCount ?? 0} recipient(s).`);
      setFormData({
        title: '',
        body: '',
        targetType: 'ALL',
        segmentEmail: '',
        ctaUrl: '/collections',
        imageUrl: '',
        scheduledAt: '',
      });
      await loadHistory();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Unable to send notification.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.pageSection}>
      <div>
        <h2 className={styles.sectionTitle}>Notification Alerts</h2>
        <p className={styles.sectionDescription}>Send customer alerts immediately or schedule them for launches and campaign windows.</p>
      </div>

      {notice && <div className={styles.successBox}>{notice}</div>}
      {error && <div className={styles.errorBox}>{error}</div>}

      <form onSubmit={sendNotification} className={styles.formCard}>
        <div className={styles.formGrid}>
          <div className={styles.formColumns}>
            <div className={styles.field}>
              <label className={styles.label}>Alert Title</label>
              <input
                className={styles.input}
                value={formData.title}
                onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Target</label>
              <select
                className={styles.select}
                value={formData.targetType}
                onChange={(event) => setFormData({ ...formData, targetType: event.target.value as 'ALL' | 'SEGMENT' })}
              >
                <option value="ALL">All active customers</option>
                <option value="SEGMENT">Email segment</option>
              </select>
            </div>
          </div>

          {formData.targetType === 'SEGMENT' && (
            <div className={styles.field}>
              <label className={styles.label}>Email Contains</label>
              <input
                className={styles.input}
                value={formData.segmentEmail}
                onChange={(event) => setFormData({ ...formData, segmentEmail: event.target.value })}
                placeholder="gmail.com"
                required
              />
            </div>
          )}

          <div className={styles.field}>
            <label className={styles.label}>Alert Message</label>
            <textarea
              className={styles.textarea}
              value={formData.body}
              onChange={(event) => setFormData({ ...formData, body: event.target.value })}
              required
            />
          </div>

          <div className={styles.formColumns}>
            <div className={styles.field}>
              <label className={styles.label}>CTA URL</label>
              <input
                className={styles.input}
                value={formData.ctaUrl}
                onChange={(event) => setFormData({ ...formData, ctaUrl: event.target.value })}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Schedule Alert</label>
              <input
                className={styles.input}
                type="datetime-local"
                value={formData.scheduledAt}
                onChange={(event) => setFormData({ ...formData, scheduledAt: event.target.value })}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Image URL</label>
            <input
              className={styles.input}
              value={formData.imageUrl}
              onChange={(event) => setFormData({ ...formData, imageUrl: event.target.value })}
              placeholder="Optional"
            />
          </div>

          <div className={styles.formActions}>
            <button type="submit" className={styles.primaryButton} disabled={loading}>
              {loading ? 'Sending...' : formData.scheduledAt ? 'Schedule Alert' : 'Send Alert'}
            </button>
          </div>
        </div>
      </form>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h3 className={styles.sectionTitle}>Alert History</h3>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Target</th>
                <th>Recipients</th>
                <th>Timing</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.emptyState}>No notification alerts found.</td>
                </tr>
              ) : (
                history.map((notification) => (
                  <tr key={notification.id}>
                    <td>{notification.title}</td>
                    <td>{notification.type}</td>
                    <td>{notification.targetType}</td>
                    <td>{notification.recipients?.length ?? 0}</td>
                    <td>
                      {notification.sentAt
                        ? `Sent ${new Date(notification.sentAt).toLocaleString('en-BD')}`
                        : notification.scheduledAt
                          ? `Scheduled ${new Date(notification.scheduledAt).toLocaleString('en-BD')}`
                          : `Created ${new Date(notification.createdAt).toLocaleString('en-BD')}`}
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

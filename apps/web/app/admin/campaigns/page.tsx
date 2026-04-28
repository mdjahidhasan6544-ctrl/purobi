'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSession } from 'next-auth/react';
import { apiUrl } from '@/lib/api';
import { getErrorMessage } from '@/lib/types';
import styles from '../admin.module.css';

type Product = {
  id: string;
  name: string;
  price: number;
  status: string;
};

type CampaignProduct = {
  product: Product;
  originalPrice: number;
  discountedPrice: number;
};

type Campaign = {
  id: string;
  title: string;
  description: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number | string;
  startDate: string;
  endDate: string;
  status: 'DRAFT' | 'ACTIVE' | 'EXPIRED' | 'CANCELLED';
  products: CampaignProduct[];
};

type AdminSession = {
  accessToken?: string;
};


const defaultStart = () => toDateTimeLocal(new Date());
const defaultEnd = () => {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return toDateTimeLocal(date);
};

function toDateTimeLocal(date: Date) {
  const offsetDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return offsetDate.toISOString().slice(0, 16);
}

function getDurationLabel(startDate: string, endDate: string) {
  if (!startDate || !endDate) {
    return 'Select start and end dates';
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const hours = Math.max(0, Math.round((end.getTime() - start.getTime()) / 36e5));

  if (hours < 24) {
    return `${hours} hour${hours === 1 ? '' : 's'}`;
  }

  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? '' : 's'}`;
}

function statusClass(status: Campaign['status']) {
  if (status === 'ACTIVE') {
    return styles.badgeLive;
  }
  if (status === 'DRAFT') {
    return styles.badgeDraft;
  }
  if (status === 'CANCELLED') {
    return styles.badgeCancelled;
  }
  return styles.badgeScheduled;
}

export default function AdminCampaignsPage() {
  const { data: session } = useSession();
  const accessToken = (session as AdminSession | null)?.accessToken;
  const [products, setProducts] = useState<Product[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discountType: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED',
    discountValue: '10',
    startDate: defaultStart(),
    endDate: defaultEnd(),
    productIds: [] as string[],
    activateImmediately: true,
    notifyCustomers: true,
  });

  const durationLabel = useMemo(
    () => getDurationLabel(formData.startDate, formData.endDate),
    [formData.startDate, formData.endDate],
  );

  const loadData = useCallback(async () => {
    setError('');

    try {
      const [productsRes, campaignsRes] = await Promise.all([
        fetch(apiUrl('/api/products?limit=100'), { cache: 'no-store' }),
        accessToken
          ? fetch(apiUrl('/api/admin/discount-campaigns?limit=20'), {
              cache: 'no-store',
              headers: { Authorization: `Bearer ${accessToken}` },
            })
          : Promise.resolve(null),
      ]);

      if (productsRes.ok) {
        const productsJson = await productsRes.json();
        setProducts(productsJson.data || []);
      }

      if (campaignsRes && campaignsRes.ok) {
        const campaignsJson = await campaignsRes.json();
        setCampaigns(campaignsJson.data || []);
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Unable to load campaign data.'));
    }
  }, [accessToken]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function toggleProduct(productId: string) {
    setFormData((current) => ({
      ...current,
      productIds: current.productIds.includes(productId)
        ? current.productIds.filter((id) => id !== productId)
        : [...current.productIds, productId],
    }));
  }

  async function submitCampaign(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setNotice('');
    setError('');

    if (!accessToken) {
      setLoading(false);
      setError('Sign in again so the admin API token can be refreshed.');
      return;
    }

    if (formData.productIds.length === 0) {
      setLoading(false);
      setError('Select at least one product for this discount campaign.');
      return;
    }

    try {
      const createRes = await fetch(apiUrl('/api/admin/discount-campaigns'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          discountType: formData.discountType,
          discountValue: Number(formData.discountValue),
          startDate: new Date(formData.startDate).toISOString(),
          endDate: new Date(formData.endDate).toISOString(),
          productIds: formData.productIds,
        }),
      });

      if (!createRes.ok) {
        const payload = await createRes.json().catch(() => null);
        throw new Error(payload?.message || 'Failed to create campaign.');
      }

      let campaign = await createRes.json();

      if (formData.activateImmediately) {
        const activateRes = await fetch(apiUrl(`/api/admin/discount-campaigns/${campaign.id}/activate`), {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (!activateRes.ok) {
          const payload = await activateRes.json().catch(() => null);
          throw new Error(payload?.message || 'Campaign created, but activation failed.');
        }

        campaign = await activateRes.json();
      }

      if (formData.notifyCustomers && campaign.status === 'ACTIVE') {
        const notifyRes = await fetch(apiUrl(`/api/admin/discount-campaigns/${campaign.id}/notify-users`), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({
            title: `${formData.title} is live`,
            message: `${formData.description} Offer ends ${new Date(formData.endDate).toLocaleString('en-BD')}.`,
          }),
        });

        if (!notifyRes.ok) {
          const payload = await notifyRes.json().catch(() => null);
          throw new Error(payload?.message || 'Campaign saved, but notification failed.');
        }
      }

      setNotice('Campaign saved. Product discounts and customer alert settings are ready.');
      setFormData({
        title: '',
        description: '',
        discountType: 'PERCENTAGE',
        discountValue: '10',
        startDate: defaultStart(),
        endDate: defaultEnd(),
        productIds: [],
        activateImmediately: true,
        notifyCustomers: true,
      });
      await loadData();
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Unable to save campaign.'));
    } finally {
      setLoading(false);
    }
  }

  async function runCampaignAction(id: string, action: 'activate' | 'notify') {
    if (!accessToken) {
      setError('Sign in again so the admin API token can be refreshed.');
      return;
    }

    setNotice('');
    setError('');

    try {
      const res = await fetch(
        apiUrl(
          action === 'activate'
            ? `/api/admin/discount-campaigns/${id}/activate`
            : `/api/admin/discount-campaigns/${id}/notify-users`,
        ),
        {
          method: action === 'activate' ? 'PATCH' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: action === 'notify' ? JSON.stringify({}) : undefined,
        },
      );

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.message || `Unable to ${action} campaign.`);
      }

      setNotice(action === 'activate' ? 'Campaign activated.' : 'Customer notification alert sent.');
      await loadData();
    } catch (err: unknown) {
      setError(getErrorMessage(err, `Unable to ${action} campaign.`));
    }
  }

  return (
    <div className={styles.pageSection}>
      <div>
        <h2 className={styles.sectionTitle}>Campaigns & Discounts</h2>
        <p className={styles.sectionDescription}>Set product discounts, define campaign duration, and alert customers when offers go live.</p>
      </div>

      {notice && <div className={styles.successBox}>{notice}</div>}
      {error && <div className={styles.errorBox}>{error}</div>}

      <form onSubmit={submitCampaign} className={styles.formCard}>
        <div className={styles.formGrid}>
          <div className={styles.formColumns}>
            <div className={styles.field}>
              <label className={styles.label}>Campaign Title</label>
              <input
                className={styles.input}
                value={formData.title}
                onChange={(event) => setFormData({ ...formData, title: event.target.value })}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Discount Type</label>
              <select
                className={styles.select}
                value={formData.discountType}
                onChange={(event) => setFormData({ ...formData, discountType: event.target.value as 'PERCENTAGE' | 'FIXED' })}
              >
                <option value="PERCENTAGE">Percentage</option>
                <option value="FIXED">Fixed BDT amount</option>
              </select>
            </div>
          </div>

          <div className={styles.formColumns}>
            <div className={styles.field}>
              <label className={styles.label}>Discount Value</label>
              <input
                className={styles.input}
                type="number"
                min="0"
                step="0.01"
                value={formData.discountValue}
                onChange={(event) => setFormData({ ...formData, discountValue: event.target.value })}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Duration</label>
              <div className={styles.readOnlyField}>{durationLabel}</div>
            </div>
          </div>

          <div className={styles.formColumns}>
            <div className={styles.field}>
              <label className={styles.label}>Starts</label>
              <input
                className={styles.input}
                type="datetime-local"
                value={formData.startDate}
                onChange={(event) => setFormData({ ...formData, startDate: event.target.value })}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Ends</label>
              <input
                className={styles.input}
                type="datetime-local"
                value={formData.endDate}
                onChange={(event) => setFormData({ ...formData, endDate: event.target.value })}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              value={formData.description}
              onChange={(event) => setFormData({ ...formData, description: event.target.value })}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Campaign Products</label>
            <div className={styles.optionGrid}>
              {products.map((product) => (
                <label key={product.id} className={styles.checkOption}>
                  <input
                    type="checkbox"
                    checked={formData.productIds.includes(product.id)}
                    onChange={() => toggleProduct(product.id)}
                  />
                  <span>
                    {product.name}
                    <small>BDT {Number(product.price).toLocaleString('en-BD')} · {product.status}</small>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.optionRow}>
            <label className={styles.checkOption}>
              <input
                type="checkbox"
                checked={formData.activateImmediately}
                onChange={(event) => setFormData({ ...formData, activateImmediately: event.target.checked })}
              />
              <span>Activate immediately</span>
            </label>
            <label className={styles.checkOption}>
              <input
                type="checkbox"
                checked={formData.notifyCustomers}
                onChange={(event) => setFormData({ ...formData, notifyCustomers: event.target.checked })}
              />
              <span>Send customer notification alert</span>
            </label>
          </div>

          <div className={styles.formActions}>
            <button type="submit" className={styles.primaryButton} disabled={loading}>
              {loading ? 'Saving...' : 'Save Campaign'}
            </button>
          </div>
        </div>
      </form>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h3 className={styles.sectionTitle}>Campaign History</h3>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Discount</th>
                <th>Products</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.length === 0 ? (
                <tr>
                  <td colSpan={6} className={styles.emptyState}>No campaigns found.</td>
                </tr>
              ) : (
                campaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td>{campaign.title}</td>
                    <td>
                      {campaign.discountType === 'PERCENTAGE'
                        ? `${Number(campaign.discountValue)}%`
                        : `BDT ${Number(campaign.discountValue).toLocaleString('en-BD')}`}
                    </td>
                    <td>{campaign.products.length}</td>
                    <td>{new Date(campaign.startDate).toLocaleDateString('en-BD')} - {new Date(campaign.endDate).toLocaleDateString('en-BD')}</td>
                    <td>
                      <span className={`${styles.badge} ${statusClass(campaign.status)}`}>{campaign.status}</span>
                    </td>
                    <td>
                      <div className={styles.inlineActions}>
                        {campaign.status === 'DRAFT' && (
                          <button type="button" className={styles.actionButton} onClick={() => runCampaignAction(campaign.id, 'activate')}>
                            Activate
                          </button>
                        )}
                        {campaign.status === 'ACTIVE' && (
                          <button type="button" className={styles.actionButton} onClick={() => runCampaignAction(campaign.id, 'notify')}>
                            Alert
                          </button>
                        )}
                      </div>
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

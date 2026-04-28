import { apiUrl } from '@/lib/api';
import type { Store } from '@/lib/types';

export const dynamic = 'force-dynamic';

async function getStores(): Promise<Store[]> {
  try {
    const res = await fetch(apiUrl('/api/stores'), {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch stores');
    }

    return res.json() as Promise<Store[]>;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function StoresPage() {
  const stores = await getStores();

  return (
    <div className="section">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'left' }}>
          <span className="section-label">✦ Locations</span>
          <h1 className="section-title">Visit Our Stores</h1>
          <p className="section-subtitle">Find the nearest Purobi Jewellers showroom across Bangladesh and Canada.</p>
        </div>

        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {stores.map((store) => (
            <div key={store.id} style={{ padding: '1.25rem', borderRadius: '18px', border: '1px solid #2a2a2a', background: '#141414' }}>
              <p style={{ color: '#c9a84c', marginBottom: '.35rem' }}>{store.country}</p>
              <h2 style={{ margin: 0 }}>{store.name}</h2>
              <p style={{ color: '#cfcfcf' }}>{store.address}</p>
              <p style={{ color: '#999' }}>Hours: {store.hours}</p>
              <p style={{ color: '#999' }}>Phone: {store.phones?.join(' · ')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { apiUrl } from '@/lib/api';
import type { Product } from '@/lib/types';

export const dynamic = 'force-dynamic';

async function getUpcomingProducts(): Promise<Product[]> {
  try {
    const res = await fetch(apiUrl('/api/products/upcoming'), {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch upcoming products');
    }

    return res.json() as Promise<Product[]>;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function UpcomingPage() {
  const products = await getUpcomingProducts();

  return (
    <div className="section">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'left' }}>
          <span className="section-label">✦ Coming Soon</span>
          <h1 className="section-title">Upcoming Collections</h1>
          <p className="section-subtitle">Explore scheduled launches and reserve your interest early.</p>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {products.length === 0 ? (
            <p style={{ color: '#999' }}>No upcoming launches scheduled right now.</p>
          ) : (
            products.map((product) => (
              <div key={product.id} style={{ padding: '1.25rem', border: '1px solid #2a2a2a', borderRadius: '18px', background: '#141414' }}>
                <p style={{ color: '#c9a84c', marginBottom: '.25rem' }}>{product.category}</p>
                <h2 style={{ margin: 0 }}>{product.name}</h2>
                <p style={{ color: '#cfcfcf' }}>{product.description}</p>
                <p style={{ color: '#999' }}>Launches: {new Date(product.scheduledAt ?? Date.now()).toLocaleString('en-BD')}</p>
                <Link href={`/products/${product.id}`} className="btn btn-outline btn-sm">Preview</Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

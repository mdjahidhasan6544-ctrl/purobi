import Image from 'next/image';
import Link from 'next/link';
import { apiUrl } from '@/lib/api';

async function getProduct(slug: string) {
  const res = await fetch(apiUrl(`/api/products/${slug}`), {
    cache: 'no-store',
  });

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return (
      <div className="section">
        <div className="container">
          <h1 className="section-title">Product not found</h1>
          <Link href="/collections" className="btn btn-primary">Browse collections</Link>
        </div>
      </div>
    );
  }

  const image =
    product.media?.[0]?.url ||
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=800&fit=crop&q=80';

  return (
    <div className="section">
      <div className="container" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 0.9fr)' }}>
        <div style={{ position: 'relative', minHeight: '520px', borderRadius: '24px', overflow: 'hidden', background: '#141414' }}>
          <Image src={image} alt={product.name} fill sizes="(max-width: 1024px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
        </div>
        <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
          <span className="section-label">✦ {product.category}</span>
          <h1 className="section-title" style={{ textAlign: 'left' }}>{product.name}</h1>
          <p style={{ color: '#c9a84c', fontWeight: 600 }}>{product.material}</p>
          <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            ৳ {Number(product.discountPrice ?? product.price ?? 0).toLocaleString('en-BD')}
          </p>
          {product.discountPrice ? (
            <p style={{ textDecoration: 'line-through', color: '#999' }}>
              ৳ {Number(product.price ?? 0).toLocaleString('en-BD')}
            </p>
          ) : null}
          <p style={{ lineHeight: 1.7, color: '#cfcfcf' }}>{product.description}</p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/appointment" className="btn btn-primary">Book Appointment</Link>
            <Link href="/collections" className="btn btn-outline">Back to Collection</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
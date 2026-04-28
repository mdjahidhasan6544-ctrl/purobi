import { apiUrl } from '@/lib/api';
import { mapApiProductToCard } from '@/lib/products';
import { ProductCard, type Product } from '@/components/ui/ProductCard';

async function searchProducts(query: string): Promise<Product[]> {
  if (!query) return [];

  try {
    const res = await fetch(apiUrl(`/api/products?search=${encodeURIComponent(query)}&limit=24`), {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to fetch search results');
    }

    const json = await res.json();
    return (json.data ?? []).map(mapApiProductToCard);
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const products = await searchProducts(q);

  return (
    <div className="section">
      <div className="container">
        <div className="section-header" style={{ textAlign: 'left' }}>
          <span className="section-label">✦ Search</span>
          <h1 className="section-title">Results for “{q || 'All'}”</h1>
          <p className="section-subtitle">{products.length} matching pieces found.</p>
        </div>

        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product: Product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--muted-foreground, #8a8a8a)' }}>No products found for your search.</p>
        )}
      </div>
    </div>
  );
}
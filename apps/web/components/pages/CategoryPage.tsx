'use client';

import { useEffect, useMemo, useState } from 'react';
import { ProductCard, type Product } from '@/components/ui/ProductCard';
import { apiUrl } from '@/lib/api';
import { mapApiProductToCard } from '@/lib/products';
import styles from './CategoryPage.module.css';


const SORT_OPTIONS = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest', 'Best Rated'];
const MATERIALS = ['All', 'Gold', 'Silver', 'Diamond', 'Mixed'];

interface Props {
  category: string;
  title: string;
  subtitle: string;
}


export function CategoryPage({ category, title, subtitle }: Props) {
  const [activeMaterial, setActiveMaterial] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);

      try {
        const params = new URLSearchParams({
          category: category.toUpperCase(),
          sortBy: sortBy === 'Price: Low to High' || sortBy === 'Price: High to Low' ? 'price' : sortBy === 'Best Rated' ? 'rating' : 'createdAt',
          order: sortBy === 'Price: Low to High' ? 'asc' : 'desc',
          limit: '24',
        });

        if (activeMaterial !== 'All') {
          params.set('material', activeMaterial.toUpperCase());
        }

        const res = await fetch(apiUrl(`/api/products?${params.toString()}`));
        if (!res.ok) {
          setProducts([]);
          return;
        }

        const json = await res.json();
        setProducts(Array.isArray(json?.data) ? json.data.map(mapApiProductToCard) : []);
      } catch (error) {
        console.error('Failed to load category products', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [activeMaterial, category, sortBy]);

  const visibleProducts = useMemo(() => [...products].sort((a, b) => {
    if (sortBy === 'Price: Low to High')  return (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price);
    if (sortBy === 'Price: High to Low')  return (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price);
    if (sortBy === 'Best Rated')          return (b.rating ?? 0) - (a.rating ?? 0);
    if (sortBy === 'Newest')              return (a.isNew ? -1 : 1);
    return 0;
  }), [products, sortBy]);


  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.header}>
        <div className="container">
          <span className="section-label">✦ {category}</span>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      <div className="container">
        {/* Toolbar */}
        <div className={styles.toolbar}>
          {/* Material Chips */}
          <div className="chip-row">
            {MATERIALS.map((mat) => (
              <button
                key={mat}
                className={`chip ${activeMaterial === mat ? 'active' : ''}`}
                onClick={() => setActiveMaterial(mat)}
                aria-pressed={activeMaterial === mat}
              >
                {mat}
              </button>
            ))}
          </div>

          {/* Sort + count */}
          <div className={styles.sortRow}>
            <span className={styles.count}>{loading ? 'Loading...' : `${visibleProducts.length} pieces`}</span>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        {visibleProducts.length > 0 ? (
          <div className="product-grid">
            {visibleProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>◇</span>
            <p>No {activeMaterial !== 'All' ? activeMaterial + ' ' : ''}{category.toLowerCase()} found.</p>
            <button className="chip active" onClick={() => setActiveMaterial('All')}>
              Clear filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

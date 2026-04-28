'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProductCard, type Product } from '@/components/ui/ProductCard';
import { apiUrl } from '@/lib/api';
import { mapApiProductToCard } from '@/lib/products';
import styles from './FeaturedProducts.module.css';

const MATERIALS = ['All', 'Gold', 'Silver', 'Diamond', 'Mixed'];
const CATEGORIES = ['New Arrivals', 'Necklace', 'Bangles', 'Earrings', 'Rings'];


export function FeaturedProducts() {
  const [activeMaterial, setActiveMaterial] = useState('All');
  const [activeCategory, setActiveCategory] = useState('New Arrivals');
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function loadFeaturedProducts() {
      try {
        const res = await fetch(apiUrl('/api/products/featured'));
        if (!res.ok) {
          setProducts([]);
          return;
        }

        const data = await res.json();
        setProducts(Array.isArray(data) ? data.map(mapApiProductToCard) : []);
      } catch (error) {
        console.error('Failed to load featured products', error);
        setProducts([]);
      }
    }

    loadFeaturedProducts();
  }, []);

  const filtered = useMemo(() => products.filter((p) => {
    const matchMaterial = activeMaterial === 'All' || p.material === activeMaterial;
    const matchCategory = activeCategory === 'New Arrivals' ? !!p.isNew : p.category === activeCategory;
    return matchMaterial && matchCategory;
  }), [activeCategory, activeMaterial, products]);

  return (
    <section className="section" aria-label="Featured products">
      <div className="container">
        <div className="section-header">
          <span className="section-label">✦ Our Collections</span>
          <h2 className="section-title">
            Timeless <em>Craftsmanship</em>
          </h2>
          <p className="section-subtitle">
            Each piece in our collection is handcrafted by master artisans — 
            a legacy of quality that spans three decades.
          </p>
        </div>

        {/* Category Tabs */}
        <div className={styles.tabs}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.tab} ${activeCategory === cat ? styles.tabActive : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Material Filter Chips */}
        <div className={`chip-row ${styles.chipRow}`}>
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

        {/* Grid */}
        <div className="product-grid">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>

        {/* CTA */}
        <div className={styles.ctaWrap}>
          <Link href="/collections" className="btn btn-primary">
            View Full Collection <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

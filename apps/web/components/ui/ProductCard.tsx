'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import styles from './ProductCard.module.css';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  material: string;
  price: number;
  discountPrice?: number;
  currency?: string;
  image: string;
  images?: string[];
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isSale?: boolean;
  inStock?: boolean;
  weight?: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);

  const currency = product.currency || '৳';
  const displayPrice = product.discountPrice || product.price;
  const originalPrice = product.discountPrice ? product.price : null;
  const discountPct = originalPrice
    ? Math.round((1 - product.discountPrice! / product.price) * 100)
    : null;

  const formatPrice = (p: number) =>
    currency === '৳'
      ? `৳ ${p.toLocaleString('en-BD')}`
      : `$ ${p.toLocaleString('en-CA', { minimumFractionDigits: 2 })}`;

  return (
    <div className={styles.card} data-testid={`product-${product.id}`}>
      {/* Image */}
      <div className={styles.imageWrap}>
        <Link href={`/products/${product.slug}`} className={styles.imageLink}>
          <Image
            src={imgSrc}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={styles.image}
            onError={() => setImgSrc('https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&q=80')}
          />
        </Link>

        {/* Badges */}
        <div className={styles.badges}>
          {product.isNew && <span className="badge badge-gold">New</span>}
          {discountPct && <span className="badge badge-ruby">-{discountPct}%</span>}
          {!product.inStock && <span className="badge" style={{ background: '#333', color: '#999' }}>Sold Out</span>}
        </div>

        {/* Hover Actions */}
        <div className={styles.actions}>
          <button
            className={`${styles.actionBtn} ${wishlisted ? styles.wishlisted : ''}`}
            onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          <Link href={`/products/${product.slug}`} className={styles.actionBtn} aria-label="Quick view">
            <Eye size={16} />
          </Link>
          <button className={styles.actionBtn} aria-label="Add to cart">
            <ShoppingBag size={16} />
          </button>
        </div>

        {/* Material Tag */}
        <div className={styles.materialTag}>
          <span>{product.material}</span>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <p className={styles.category}>{product.category}</p>
        <Link href={`/products/${product.slug}`} className={styles.name}>
          {product.name}
        </Link>

        {product.rating !== undefined && (
          <div className={styles.rating}>
            <Star size={11} fill="var(--gold-primary)" color="var(--gold-primary)" />
            <span className={styles.ratingValue}>{product.rating.toFixed(1)}</span>
            <span className={styles.ratingCount}>({product.reviewCount ?? 0})</span>
          </div>
        )}

        <div className={styles.priceRow}>
          <span className={`price ${styles.price}`}>{formatPrice(displayPrice)}</span>
          {originalPrice && (
            <span className="price-original">{formatPrice(originalPrice)}</span>
          )}
        </div>

        {product.weight && (
          <p className={styles.weight}>{product.weight}</p>
        )}

        <button
          className={`btn btn-outline btn-sm ${styles.addToCart}`}
          disabled={!product.inStock}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag size={13} />
          {product.inStock ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </div>
  );
}

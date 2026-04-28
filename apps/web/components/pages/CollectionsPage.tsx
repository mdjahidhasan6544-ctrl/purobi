'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import styles from './CollectionsPage.module.css';

const COLLECTIONS = [
  {
    slug: 'bridal',
    label: 'Bridal',
    title: 'Bridal Splendour',
    description: 'Complete your bridal look with our handcrafted sets — from the finest 22K gold to VS1 diamonds. Every piece tells a story of love.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop&q=85',
    count: 42,
    accent: 'gold',
  },
  {
    slug: 'festive',
    label: 'Festive',
    title: 'Festive Edit',
    description: 'Celebrate every occasion with our curated festive jewelry — vivid gemstones and intricate gold work to make every moment shine.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop&q=85',
    count: 28,
    accent: 'ruby',
  },
  {
    slug: 'daily-wear',
    label: 'Daily Wear',
    title: 'Daily Wear',
    description: 'Effortlessly elegant pieces designed for the modern woman — lightweight, durable, and always beautiful.',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=600&fit=crop&q=85',
    count: 35,
    accent: 'silver',
  },
  {
    slug: 'new-arrivals',
    label: 'New Arrivals',
    title: 'New Arrivals',
    description: 'The freshest pieces from our master craftsmen — discover what just arrived in our studio this season.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop&q=85',
    count: 18,
    accent: 'emerald',
  },
];

interface Props {
  activeSlug?: string;
  label?: string;
}

export function CollectionsPage({ activeSlug, label }: Props) {
  const heading = activeSlug
    ? COLLECTIONS.find((c) => c.slug === activeSlug)?.title ?? label ?? 'Collection'
    : 'Our Collections';
  const subtitle = activeSlug
    ? COLLECTIONS.find((c) => c.slug === activeSlug)?.description ?? ''
    : 'Four curated worlds of jewelry — each a distinct expression of heritage and craftsmanship.';

  const displayed = activeSlug
    ? COLLECTIONS.filter((c) => c.slug === activeSlug)
    : COLLECTIONS;

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className="container">
          <span className="section-label">✦ Collections</span>
          <h1 className={styles.title}>{heading}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      <div className="container">
        {/* Collection Nav Tabs */}
        <div className={styles.tabs}>
          <Link
            href="/collections"
            className={`${styles.tab} ${!activeSlug ? styles.tabActive : ''}`}
          >
            All Collections
          </Link>
          {COLLECTIONS.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className={`${styles.tab} ${activeSlug === c.slug ? styles.tabActive : ''}`}
            >
              {c.label}
            </Link>
          ))}
        </div>

        {/* Cards */}
        <div className={activeSlug ? styles.gridSingle : styles.grid}>
          {displayed.map((col) => (
            <Link key={col.slug} href={`/collections/${col.slug}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.image}
                />
                <div className={styles.overlay} />
                <div className={styles.cardContent}>
                  <span className={`badge badge-gold`}>{col.count} pieces</span>
                  <h2 className={styles.cardTitle}>{col.title}</h2>
                  <p className={styles.cardDesc}>{col.description}</p>
                  <span className={styles.cardCta}>
                    Shop Now <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

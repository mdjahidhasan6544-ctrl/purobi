'use client';

import { useEffect, useState, useRef } from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { apiUrl } from '@/lib/api';
import type { Product } from '@/lib/types';
import styles from './SearchPanel.module.css';


type SearchResult = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: string;
  image: string;
};

interface SearchPanelProps {
  onClose: () => void;
}

export function SearchPanel({ onClose }: SearchPanelProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length <= 1) {
        setResults([]);
        return;
      }

      try {
        const res = await fetch(apiUrl(`/api/products?search=${encodeURIComponent(query)}&limit=5`));
        if (!res.ok) {
          setResults([]);
          return;
        }

        const json = (await res.json()) as { data?: Product[] };
        setResults(
          (json?.data ?? []).flatMap((item) => {
            const image = item.media?.[0]?.url;
            if (!image) {
              return [];
            }

            return [{
              id: item.id,
              slug: item.slug ?? item.id,
              name: item.name,
              category: item.category,
              price: `\u09F3 ${Number(item.discountPrice ?? item.price ?? 0).toLocaleString('en-BD')}`,
              image,
            }];
          }),
        );
      } catch (error) {
        console.error('Failed to search products', error);
        setResults([]);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className={styles.panel} role="search" aria-label="Search panel">
        <div className={styles.searchBar}>
          <Search size={20} className={styles.searchIcon} />
          <input
            ref={inputRef}
            type="search"
            placeholder="Search jewelry, collections, materials..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
            id="search-input"
            aria-label="Search products"
          />
          {query && (
            <button onClick={() => setQuery('')} className={styles.clearBtn} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close search">
            <X size={20} />
          </button>
        </div>

        <div className={styles.body}>

          {query && results.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Results</h3>
              {results.map((r) => (
                <Link key={r.id} href={`/products/${r.slug}`} className={styles.resultItem} onClick={onClose}>
                  <Image src={r.image} alt={r.name} width={52} height={52} className={styles.resultImg} />
                  <div className={styles.resultInfo}>
                    <span className={styles.resultName}>{r.name}</span>
                    <span className={styles.resultCategory}>{r.category}</span>
                  </div>
                  <span className={styles.resultPrice}>{r.price}</span>
                  <ArrowRight size={14} className={styles.resultArrow} />
                </Link>
              ))}
              <Link href={`/search?q=${encodeURIComponent(query)}`} className={styles.viewAllResults} onClick={onClose}>
                View all results for &quot;{query}&quot; →
              </Link>
            </div>
          )}

          {query && results.length === 0 && (
            <div className={styles.empty}>
              <Search size={32} className={styles.emptyIcon} />
              <p>No results for &quot;<strong>{query}</strong>&quot;</p>
              <p className={styles.emptySub}>Try a different term or browse our collections</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

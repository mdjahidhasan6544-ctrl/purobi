'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Bell, ArrowRight } from 'lucide-react';
import { CountdownTimer } from '@/components/ui/CountdownTimer';
import { apiUrl } from '@/lib/api';
import type { Product } from '@/lib/types';
import styles from './UpcomingSection.module.css';

interface UpcomingProduct {
  id: string;
  name: string;
  category: string;
  material: string;
  teaser: string;
  scheduledAt: string;
  image: string;
  priceFrom: string;
}


export function UpcomingSection() {
  const [upcoming, setUpcoming] = useState<UpcomingProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUpcoming() {
      try {
        const res = await fetch(apiUrl('/api/products/upcoming'));
        if (res.ok) {
          const data = (await res.json()) as Product[];
          if (data && data.length > 0) {
            setUpcoming(data.flatMap((item) => {
              const image = item.media?.[0]?.url;
              if (!image || !item.scheduledAt || !item.material) {
                return [];
              }

              return [{
                id: item.id,
                name: item.name,
                category: item.category,
                material: item.material,
                teaser: item.description ?? '',
                scheduledAt: item.scheduledAt,
                image,
                priceFrom: `\u09F3 ${Number(item.discountPrice ?? item.price).toLocaleString('en-BD')}`,
              }];
            }));
          } else {
            setUpcoming([]);
          }
        } else {
          setUpcoming([]);
        }
      } catch (error) {
        console.error('Failed to load upcoming products', error);
        setUpcoming([]);
      } finally {
        setLoading(false);
      }
    }
    fetchUpcoming();
  }, []);

  if (loading) return null;
  if (upcoming.length === 0) return null;

  return (
    <section className={`section ${styles.section}`} aria-label="Upcoming collections">
      <div className="container">
        <div className="section-header">
          <span className="section-label">✦ Coming Soon</span>
          <h2 className="section-title">
            Unveiling <em>Soon</em>
          </h2>
          <p className="section-subtitle">
            Be the first to know when these exclusive pieces launch. 
            Set a reminder and never miss a moment.
          </p>
        </div>

        <div className={styles.carousel}>
          {upcoming.map((item) => (
            <div key={item.id} className={styles.card}>
              {/* Blurred image */}
              <div className={styles.imageWrap}>
                <Image
                  src={item.image}
                  alt={`${item.name} coming soon`}
                  fill
                  sizes="320px"
                  className={styles.image}
                />
                <div className={styles.imageOverlay} />
                <span className="badge badge-gold" style={{ position: 'absolute', top: 16, left: 16, zIndex: 2 }}>
                  Coming Soon
                </span>
                <span className={styles.material}>{item.material}</span>
              </div>

              {/* Info */}
              <div className={styles.info}>
                <p className={styles.category}>{item.category}</p>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.teaser}>{item.teaser}</p>
                <div className={styles.priceFrom}>
                  <span>Starting from</span>
                  <strong className="text-gold">{item.priceFrom}</strong>
                </div>

                {/* Countdown */}
                <div className={styles.countdownWrap}>
                  <p className={styles.countdownLabel}>Launches in:</p>
                  <CountdownTimer targetDate={item.scheduledAt} />
                </div>

                {/* Actions */}
                <div className={styles.actions}>
                  <button className="btn btn-primary btn-sm" id={`notify-${item.id}`}>
                    <Bell size={14} />
                    Notify Me
                  </button>
                  <Link href={`/products/${item.id}`} className="btn btn-ghost btn-sm">
                    Preview <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link href="/upcoming" className="btn btn-outline">
            View All Upcoming <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

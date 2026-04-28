'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import styles from './HeroSection.module.css';

const SLIDES = [
  {
    id: 1,
    headline: 'Crafted in Gold,',
    headlineEmphasis: 'Worn with Soul',
    subline: 'Discover our heritage collection — where each piece tells a story of elegance and tradition.',
    cta: 'Explore Collection',
    ctaHref: '/collections',
    secondary: 'Book Appointment',
    secondaryHref: '/appointment',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1400&h=900&fit=crop&q=90',
    tag: 'New Collection 2025',
    accent: 'Gold',
  },
  {
    id: 2,
    headline: 'Bridal Splendour,',
    headlineEmphasis: 'Eternal Grace',
    subline: 'Complete your bridal look with our handcrafted sets — from the finest gold to sparkling diamonds.',
    cta: 'Bridal Collection',
    ctaHref: '/collections/bridal',
    secondary: 'View All',
    secondaryHref: '/collections',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1400&h=900&fit=crop&q=90',
    tag: 'Bridal 2025',
    accent: 'Diamond',
  },
  {
    id: 3,
    headline: 'Diamonds that',
    headlineEmphasis: 'Defy Time',
    subline: 'Our signature diamond necklaces — precision cut, masterfully set, forever cherished.',
    cta: 'Shop Diamonds',
    ctaHref: '/necklace',
    secondary: 'Learn More',
    secondaryHref: '/about',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1400&h=900&fit=crop&q=90',
    tag: 'Diamond Collection',
    accent: 'Diamond',
  },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((idx + SLIDES.length) % SLIDES.length);
    setTimeout(() => setIsAnimating(false), 600);
  }, [isAnimating]);

  useEffect(() => {
    const id = setInterval(() => goTo(current + 1), 6000);
    return () => clearInterval(id);
  }, [current, goTo]);

  const slide = SLIDES[current]!;

  return (
    <section className={styles.hero} aria-label="Featured collection carousel">
      {/* Background Image */}
      <div className={styles.bgWrap}>
        <Image
          key={slide.id}
          src={slide.image}
          alt={`${slide.headline} ${slide.headlineEmphasis}`}
          fill
          priority
          sizes="100vw"
          className={styles.bgImage}
        />
        <div className={styles.overlay} />
      </div>

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={styles.textBlock}>
          <span className={`badge badge-gold ${styles.tag}`}>{slide.tag}</span>
          <h1 className={styles.headline}>
            {slide.headline}<br />
            <em className="gradient-gold">{slide.headlineEmphasis}</em>
          </h1>
          <p className={styles.subline}>{slide.subline}</p>
          <div className={styles.ctaRow}>
            <Link href={slide.ctaHref} className="btn btn-primary btn-lg" id="hero-cta-primary">
              {slide.cta} <ArrowRight size={16} />
            </Link>
            <Link href={slide.secondaryHref} className="btn btn-outline btn-lg" id="hero-cta-secondary">
              {slide.secondary}
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {[
            { label: 'Years of Heritage', value: '30+' },
            { label: 'Collections', value: '500+' },
            { label: 'Happy Clients', value: '50K+' },
            { label: 'Store Locations', value: '6' },
          ].map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className={styles.controls}>
        <button
          className={styles.controlBtn}
          onClick={() => goTo(current - 1)}
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <div className={styles.dots}>
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          className={styles.controlBtn}
          onClick={() => goTo(current + 1)}
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}

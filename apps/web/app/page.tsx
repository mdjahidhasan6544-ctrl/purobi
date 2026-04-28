import { HeroSection } from '@/components/home/HeroSection';
import { UpcomingSection } from '@/components/home/UpcomingSection';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { StoreBanner } from '@/components/home/StoreBanner';
import { BrandStory } from '@/components/home/BrandStory';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Purobi Jewellers — Luxury Gold, Diamond & Silver Jewelry',
  description:
    'Discover exquisite handcrafted jewelry at Purobi Jewellers. Gold necklaces, diamond rings, silver bangles, and bridal sets. Serving Canada & Bangladesh since 1995.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <UpcomingSection />
      <FeaturedProducts />
      <BrandStory />
      <StoreBanner />
    </>
  );
}

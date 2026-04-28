import { CollectionsPage } from '@/components/pages/CollectionsPage';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Collections — All Jewelry Collections',
  description: 'Browse all Purobi Jewellers curated collections — Bridal, Festive, Daily Wear, New Arrivals and more.',
};

export default function Collections() {
  return <CollectionsPage />;
}
